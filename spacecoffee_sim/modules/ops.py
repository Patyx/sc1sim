"""Ops: OBC mission modes and sequencer, command schedule, thruster
bookkeeping and ground knowledge. See docs/contracts/ops.md.

Runs at 1 s, order 5 (before orbit), so parameters it sets and the thruster
velocity change apply to the same tick's physics. It reads other modules'
outputs (SOC, gyro rate, link state) from the previous step (<= 1 s old).

Mode changes write the mode table (``ops.mode_<id>``) onto existing parameters
(obc.mode, camera.capture_duty, vat.duty, radio.mode, ...). Only the detumble
table (and pre-deploy: off) touches adcs.mode; other modes never change attitude. Those
writes are quiet (no ``param`` event each): one ``ops`` event per transition
lists them.
"""
from __future__ import annotations

import math

import numpy as np

from ..core.clock import j2000s_to_iso
from ..core.module import SimModule
from ..ops.beta import day_night, eclipse_fraction_now
from ..ops.images import save_frame
from ..ops.defs import (MODE_IDS, MODE_NAME, Command, command_defs, parse_mode_table,
                        validate_args)

M = {m: i for i, m in enumerate(MODE_IDS)}
DEPLOY_ELEMENTS = ("wing.xp", "wing.xm", "antenna")
HISTORY = 200            # finished commands kept in the schedule list


class OpsModule(SimModule):
    name = "ops"
    rate = 1.0
    order = 5
    params_used = ("ops.*", "sc.deploy_timer", "sc.mass", "antenna.burn_retries",
                   "wing.xp.burn_time", "wing.xm.burn_time", "antenna.burn_time",
                   "vat.impulse_bit", "vat.pulse_rate", "vat.manual",
                   "radio.q_thumb_kb", "radio.q_hq_kb", "camera.t_capture_*", "camera.t_compress_*")

    # ------------------------------------------------------------ declare
    def declare(self, tm):
        G = "ops"
        a = tm.add
        self.o_mode = a("ops.mode", unit="-", desc="Mission mode", group=G, entity="ops",
                        kind="enum", enum=list(MODE_IDS), truth_only=False)
        self.o_tmode = a("ops.mode_time", unit="s", desc="Time in the current mode", group=G, entity="ops", truth_only=False)
        self.o_npend = a("ops.cmd_pending", unit="-", desc="Commands waiting for uplink", group=G, entity="ops")
        self.o_nonb = a("ops.cmd_onboard", unit="-", desc="Commands on board waiting for their execution time", group=G, entity="ops", truth_only=False)
        self.o_dep = a("ops.deployed", unit="-", size=3, desc="Released: wing X+, wing X-, antenna", group=G,
                       entity="ops", labels=["wing.xp", "wing.xm", "antenna"], truth_only=False)
        self.o_att = a("ops.deploy_attempt", unit="-", desc="Deploy burn attempts made", group=G, entity="ops", truth_only=False)
        self.o_lc = a("ops.last_contact", unit="s", desc="MET of the last downlink snapshot (-1 = none yet)", group=G, entity="ops")
        self.o_age = a("ops.contact_age", unit="s", desc="Age of the ground's last snapshot (-1 = none yet)", group=G, entity="ops")
        V = "vat"
        self.o_pul = a("ops.vat_pulses", unit="-", desc="Thruster pulses fired since mission start", group=G, entity=V, truth_only=False)
        self.o_pleft = a("ops.vat_pulses_left", unit="-", desc="Pulses still to fire in the current command", group=G, entity=V, truth_only=False)
        self.o_imp = a("ops.vat_impulse", unit="N*s", desc="Total impulse delivered", group=G, entity=V, truth_only=False)
        self.o_dv = a("ops.vat_dv", unit="m/s", desc="Accumulated delta-V (impulse / sc.mass)", group=G, entity=V, truth_only=False)
        self.o_prop = a("ops.vat_budget_left", unit="N*s", desc="Remaining impulse budget (ops.prop_budget - total)", group=G, entity=V, truth_only=False)
        self.o_cap = a("ops.capturing", unit="-", desc="Camera capturing an image", group=G, entity="camera", kind="bool", truth_only=False)
        self.o_zip = a("ops.compressing", unit="-", desc="OBC compressing an image (full CPU power)", group=G, entity="camera", kind="bool", truth_only=False)
        # phase 7: onboard storage
        self.o_sused = a("ops.storage_used", unit="kB", desc="Onboard storage used (queued items + kept after downlink)", group=G, entity="obc", truth_only=False)
        self.o_sfree = a("ops.storage_free", unit="kB", desc="Onboard storage free (ops.storage_kb - used)", group=G, entity="obc", truth_only=False)
        self.o_nimg = a("ops.images_onboard", unit="-", desc="Images stored on board, not yet fully downlinked", group=G, entity="camera", truth_only=False)
        # phase 8: coarse step flag, thruster state, day / night lengths
        self.o_coarse = a("ops.coarse_step", unit="-", desc="Coarse time step active (skip or high warp; attitude approximate)", group=G, entity="ops", kind="bool", truth_only=False)
        self.o_vst = a("ops.vat_state", unit="-", desc="Thruster state: charging = a pulse cycle is in progress (each ops.vat_pulses increment is one firing)",
                       group=G, entity="vat", kind="enum", enum=["off", "charging"], truth_only=False)
        self.o_day = a("ops.sunlit_time", unit="min", desc="Day length: time in sunlight over the next orbit", group=G, entity="orbit", truth_only=False)
        self.o_night = a("ops.eclipse_time", unit="min", desc="Night length: time in Earth's shadow over the next orbit", group=G, entity="orbit", truth_only=False)
        self.tm = tm

    # ------------------------------------------------------------ configure
    def configure(self):
        p = self.p
        P = self.ctx.params
        self.auto = bool(p("ops.auto"))
        self.p_dep = p("ops.deploy_p_success")
        self.gap = p("ops.deploy_retry_gap")
        self.det_rate, self.det_hold = p("ops.detumble_rate"), p("ops.detumble_hold")
        self.safe_auto = bool(p("ops.safe_auto"))
        self.safe_soc, self.rec_soc = p("ops.safe_soc"), p("ops.safe_recover_soc")
        self.auto_comms = bool(p("ops.auto_comms"))
        self.budget = p("ops.prop_budget")
        self.timer = p("sc.deploy_timer")
        self.mass = p("sc.mass")
        self.retries = int(p("antenna.burn_retries"))
        self.burn_time = {e: p(f"{e}.burn_time") for e in DEPLOY_ELEMENTS}
        self.ibit, self.prate = p("vat.impulse_bit"), p("vat.pulse_rate")
        self.vat_manual = str(p("vat.manual"))   # phase 5: auto | on | off
        # phase 8: per-kind timing on the camera entity
        self.t_img = {k: (p(f"camera.t_capture_{k}"), p(f"camera.t_compress_{k}")) for k in ("small", "large")}
        self.t_cap, self.t_zip = self.t_img["small"]
        self.storage_kb = p("ops.data.storage_kb")                      # phase 7
        self.delete_after = bool(p("ops.data.delete_after_downlink"))
        self.packet_b = max(1, int(p("ops.data.packet_bytes")))
        self.size_kb = {"small": p("radio.q_thumb_kb"), "large": p("radio.q_hq_kb")}
        old = getattr(self, "tables", None)
        self.tables = {}
        for m in MODE_IDS:
            mt = parse_mode_table(p(f"ops.mode_{m}"), P)
            self.tables[m] = mt
            if mt.errors and old is not None and old[m].entries != mt.entries:
                self.ctx.events.log("ops", f"Mode table {m}: ignored {'; '.join(mt.errors)}",
                                    source=self.name, level="warn")
        # live edit of the active mode's table: apply it now
        if old is not None and hasattr(self, "mode"):
            m = MODE_IDS[self.mode]
            if old[m].entries != self.tables[m].entries:
                self._apply_table(m, "mode table edited")

    # ------------------------------------------------------------ reset
    def reset(self):
        o = self.tm.offset      # other modules declare after us (order 5)
        self.i_soc, self.i_rate = o("eps.soc"), o("adcs.rate")
        self.i_vis, self.i_ul, self.i_dl = o("gs.in_view"), o("comms.ul_ok"), o("comms.dl_ok")
        self.i_q = o("att.q_bi")
        self.cmds: list[Command] = []
        self.next_id = 1
        self.t_mode = 0.0
        self.low_since = None
        self.ret_mode = M["nominal"]
        self.img_jobs: list[dict] = []      # phase 7: images waiting / in capture or compression (head first)
        self.img_t0 = 0.0
        self.images: list[dict] = []        # phase 7: image records (see docs/contracts/ops.md)
        self.st_completed = 0.0
        self.st_retained = 0.0
        self.st_used = 0.0
        self.cap_on = False
        self.vat_charging = False
        self.dn_next, self.dn_rev = 0.0, -1
        self._img_batch = False
        self.pulses_left = 0
        self.pulse_acc = 0.0
        self.man_acc, self.man_firing, self.man_t = 0.0, False, 0.0   # phase 5 manual thruster
        self.pulses = 0
        self.impulse = 0.0
        self.dv = 0.0
        self.attempt = 0
        self.dep_state = None          # None | "burn" | "wait"
        self.dep_t = 0.0
        self.burn_end: dict[str, float] = {}
        self.g_met = None
        self.g_v = None
        self.ground_mask = [c for c in self.tm.channels() if not c.truth_only]
        start_dep = bool(self.p("ops.start_deployed"))
        self.released = {e: start_dep for e in DEPLOY_ELEMENTS}
        for e in DEPLOY_ELEMENTS:
            self._set(f"{e}.burn_on", False)
        self._set("sc.deployed", start_dep)
        self.mode = M["nominal"] if start_dep else M["predeploy"]
        self._apply_table(MODE_IDS[self.mode], "mission start")
        self._publish(self.ctx.clock.met)

    # ------------------------------------------------------------ helpers
    def _set(self, pid, value) -> bool:
        """Quiet parameter write: no ``param`` event, but the modules that use
        the parameter are reconfigured (same as a live edit)."""
        P = self.ctx.params
        v = P.validate(pid, value)
        if P.get(pid) == v:
            return False
        P.set(pid, v, notify=False)
        meta = P.meta(pid)
        if not meta.restart_required:
            for m in self.ctx.sim.modules:
                if m is not self and m.uses(pid):
                    m.configure()
            if meta.entity in ("orbit", "env"):
                self.ctx.sim.ephemeris.invalidate()
            elif meta.entity == "gs":
                self.ctx.sim.ephemeris.invalidate(passes_only=True)
        return True

    def _apply_table(self, m, why) -> dict:
        changed = {}
        for pid, v in self.tables[m].entries:
            if self._set(pid, v):
                changed[pid] = v
        return changed

    def _enter(self, mode: int, why: str):
        met = self.ctx.clock.met
        old = self.mode
        if mode == old:
            return
        # leaving an activity mode aborts it
        if old == M["deploy"]:
            for e in DEPLOY_ELEMENTS:
                self._set(f"{e}.burn_on", False)
            self.dep_state = None
        if old == M["imaging"] and self.img_jobs:
            self.ctx.events.log("ops", f"Imaging aborted ({len(self.img_jobs)} images not taken)", source=self.name, level="warn")
            for j in self.img_jobs:
                j["state"] = "failed"
            self.img_jobs = []
        if old == M["thrusting"] and self.pulses_left > 0:
            self.ctx.events.log("ops", f"Thrusting aborted ({self.pulses_left} pulses not fired)", source=self.name, level="warn")
            self.pulses_left = 0
            self.ctx.sim.ephemeris.invalidate()
        self.mode = mode
        self.t_mode = met
        self.low_since = None
        ch = self._apply_table(MODE_IDS[mode], why)
        if mode == M["deploy"]:
            self.dep_state = "wait"
            self.dep_t = met
        sets = ", ".join(f"{k}={_fmt(self.ctx.params.meta(k), v)}" for k, v in ch.items())
        self.ctx.events.log("ops", f"Mode {MODE_NAME[MODE_IDS[old]]} -> {MODE_NAME[MODE_IDS[mode]]} ({why})"
                            + (f"; set {sets}" if sets else ""), source=self.name,
                            data={"mode": MODE_IDS[mode], "from": MODE_IDS[old], "why": why, "set": ch})

    def _activity_enter(self, mode):
        if self.mode != mode:
            if self.mode not in (M["imaging"], M["thrusting"]):
                self.ret_mode = self.mode
            self._enter(mode, "command")

    # ------------------------------------------------------------ step
    def step(self, t, dt):
        met = self.ctx.clock.met
        v = self.ctx.tm.v
        mode = self.mode
        # ---- automatic transitions
        if self.auto:
            soc = v[self.i_soc]
            if mode == M["predeploy"] and met >= self.timer:
                self._enter(M["deploy"], f"deploy timer {self.timer / 60:.0f} min")
            elif mode == M["detumble"]:
                if v[self.i_rate] < self.det_rate:
                    if self.low_since is None:
                        self.low_since = met
                    if met - self.low_since >= self.det_hold:
                        self._enter(M["nominal"], "detumble complete")
                else:
                    self.low_since = None
            elif mode == M["safe"]:
                if soc > self.rec_soc:
                    self._enter(M["nominal"], f"SOC {soc * 100:.0f} % > {self.rec_soc * 100:.0f} %")
            if self.safe_auto and self.mode not in (M["predeploy"], M["deploy"], M["safe"]) and soc < self.safe_soc:
                self._enter(M["safe"], f"SOC {soc * 100:.0f} % < {self.safe_soc * 100:.0f} %")
            if self.auto_comms:
                vis = v[self.i_vis] > 0.5
                if self.mode == M["nominal"] and vis:
                    self._enter(M["comms"], "ground station in view")
                elif self.mode == M["comms"] and not vis:
                    self._enter(M["nominal"], "ground station out of view")
        # ---- activities
        if self.mode == M["deploy"]:
            self._deploy_step(met)
        # phase 7: imaging jobs, one after the other: capture t_cap (camera on), compress t_zip
        # (OBC full via the imaging table), then stored on board and queued for downlink
        self._storage_step()
        cap = zipping = False
        if self.mode == M["imaging"]:
            while self.img_jobs:
                j = self.img_jobs[0]
                if j["state"] in ("waiting", "queued"):
                    if not self._start_capture(j, met):
                        self.img_jobs.pop(0)
                        continue
                if met >= self.img_t0 + self.t_cap + self.t_zip - 1e-9:
                    self._store_image(self.img_jobs.pop(0), met)
                    continue
                break
            if self.img_jobs:
                el = met - self.img_t0 - 1e-9          # step covers (met - 1 s, met]
                cap = 0.0 <= el < self.t_cap
                zipping = el >= self.t_cap
                if zipping:
                    self.img_jobs[0]["state"] = "compressing"
            elif self._img_batch:
                self._img_batch = False
                self._enter(self.ret_mode, "imaging done")
        if cap != self.cap_on:
            self._set("camera.capture_duty", 1.0 if cap else 0.0)
            self.cap_on = cap
        v[self.o_cap], v[self.o_zip] = float(cap), float(zipping)
        # phase 5: manual override. on = fire continuously at vat.pulse_rate whatever the mode;
        # off = never fire (sequencer bursts wait); auto = sequencer only
        if self.vat_manual == "on":
            self._manual_step(dt)
        elif self.vat_manual == "auto" and self.mode == M["thrusting"] and self.pulses_left > 0:
            self._thrust_step(dt)
        if self.vat_manual != "on" and self.man_firing:
            self.man_firing = False
            self.ctx.sim.ephemeris.invalidate()
            self.ctx.events.log("ops", f"Manual thruster OFF: total {self.pulses} pulses, delta-V {self.dv * 1e3:.4g} mm/s",
                                source=self.name)
        # phase 8: thruster state (a pulse cycle in progress) with start / stop events
        chg = (self.vat_manual == "on" and self.budget - self.impulse >= self.ibit) or \
              (self.vat_manual == "auto" and self.mode == M["thrusting"] and self.pulses_left > 0)
        if chg != self.vat_charging:
            self.vat_charging = chg
            self.ctx.events.log("ops", "Thruster charging: pulse cycles started" if chg else
                                f"Thruster off: {self.pulses} pulses fired in total", source=self.name,
                                data={"state": "charging" if chg else "off", "pulses": self.pulses})
        v[self.o_vst] = float(chg)
        # phase 8: day / night lengths, refreshed every 60 s or when the ephemeris changes
        eph = self.ctx.sim.ephemeris
        if met >= self.dn_next or eph.rev != self.dn_rev:
            try:
                v[self.o_day], v[self.o_night] = day_night(self.ctx.sim)
            except Exception:  # noqa: BLE001 - keep the last values
                pass
            self.dn_next, self.dn_rev = met + 60.0, eph.rev
        # ---- commands
        self._commands_step(met, v[self.i_ul] > 0.5)
        # ---- ground knowledge
        if v[self.i_dl] > 0.5:
            if self.g_v is None:
                self.g_v = np.empty_like(v)
            self.g_v[:] = v
            self.g_met = met
        self._publish(met)

    def _deploy_step(self, met):
        ev = self.ctx.events
        pend = [e for e in DEPLOY_ELEMENTS if not self.released[e]]
        if self.dep_state == "wait" and met >= self.dep_t - 1e-9:
            if not pend:
                self._deploy_done(met)
                return
            self.attempt += 1
            for e in pend:
                self._set(f"{e}.burn_on", True)
                self.burn_end[e] = met + self.burn_time[e]
            self.dep_t = met + max(self.burn_time[e] for e in pend)
            self.dep_state = "burn"
            ev.log("ops", f"Deploy attempt {self.attempt}: burning {', '.join(pend)}", source=self.name,
                   data={"attempt": self.attempt, "elements": pend})
        if self.dep_state == "burn":
            for e in pend:
                if self.ctx.params.get(f"{e}.burn_on") and met >= self.burn_end[e] - 1e-9:
                    self._set(f"{e}.burn_on", False)
            if met >= self.dep_t - 1e-9:
                for e in pend:
                    self._set(f"{e}.burn_on", False)
                    if self.rng.random() < self.p_dep:
                        self.released[e] = True
                        ev.log("ops", f"{e} released (attempt {self.attempt})", source=self.name,
                               data={"element": e, "attempt": self.attempt})
                    else:
                        ev.log("ops", f"{e} not released (attempt {self.attempt})", source=self.name,
                               level="warn", data={"element": e, "attempt": self.attempt})
                pend = [e for e in DEPLOY_ELEMENTS if not self.released[e]]
                if not pend:
                    self._deploy_done(met)
                elif self.attempt >= 1 + self.retries:
                    ev.log("ops", f"Deploy failed after {self.attempt} attempts: {', '.join(pend)} stowed; "
                                  f"sc.deployed stays false", source=self.name, level="error",
                           data={"stowed": pend})
                    self._enter(M["detumble"], "deploy attempts exhausted")
                else:
                    self.dep_state, self.dep_t = "wait", met + self.gap

    def _deploy_done(self, met):
        self._set("sc.deployed", True)
        self.ctx.events.log("ops", f"Deployment complete after {self.attempt} attempt(s): sc.deployed = true",
                            source=self.name, data={"attempts": self.attempt})
        self._enter(M["detumble"], "deployed")

    # ---- phase 7: images and onboard storage
    def _start_capture(self, j, met) -> bool:
        if self.st_used + j["size_kb"] > self.storage_kb + 1e-9:
            j["state"] = "failed"
            self.ctx.events.log("ops", f"Capture of image {j['id']} failed: storage full "
                                       f"({self.st_used:.0f} of {self.storage_kb:.0f} kB)", source=self.name, level="warn")
            return False
        v = self.ctx.tm.v
        g = self.tm.offset
        q = [float(v[self.i_q + k]) for k in range(4)]
        nb = g("att.nadir_b")
        nz = max(-1.0, min(1.0, float(v[nb + 2])))
        try:
            am = self.tm._ch["adcs.mode"]
            adcs_mode = am.enum[int(v[am.offset])]
        except (KeyError, IndexError, TypeError):
            adcs_mode = None
        j.update(state="capturing", met=met, utc=j2000s_to_iso(self.ctx.clock.t),
                 lat=math.degrees(v[g("orbit.lat")]), lon=math.degrees(v[g("orbit.lon")]),
                 alt=float(v[g("orbit.alt")]) / 1e3,
                 attitude={"q_bi": q, "adcs_mode": adcs_mode,
                           "boresight_off_nadir_deg": math.degrees(math.acos(nz))})
        self.img_t0 = met
        self.t_cap, self.t_zip = self.t_img[j["kind"]]
        return True

    def _store_image(self, j, met):
        comms = self.ctx.sim.module("comms")
        j["item"] = comms.add_item("thumb" if j["kind"] == "small" else "hq", j["size_kb"], f"img-{j['id']:04d}")
        j["state"] = "stored"
        self.st_used += j["size_kb"]
        self.ctx.events.log("ops", f"Image {j['id']} ({j['kind']}, {j['size_kb']:.4g} kB) stored on board, "
                                   f"queued for downlink as {j['item']}", source=self.name, data=dict(j))

    def _storage_step(self):
        """Storage used = full size of every queued item + items kept after downlink
        (when ops.delete_after_downlink is off). Updates image states from the queue."""
        try:
            comms = self.ctx.sim.module("comms")
            items = comms.queue.items
        except (KeyError, AttributeError):
            return
        inq = partial = 0.0
        for it in items:
            inq += it[2]
            partial += it[2] - it[3]
        completed = comms.down_kb - partial
        d = completed - self.st_completed
        self.st_completed = completed
        if not self.delete_after and d > 0:
            self.st_retained += d
        self.st_used = inq + self.st_retained
        if any(r["state"] in ("stored", "downlinking") for r in self.images):
            byname = {it[0]: it for it in items}
            for r in self.images:
                if r["state"] in ("stored", "downlinking"):
                    it = byname.get(r["item"])
                    if it is None:
                        r["state"] = "on_ground"
                    elif it[3] < it[2]:
                        r["state"] = "downlinking"

    def image_list(self) -> list[dict]:
        sent = {i["name"]: i for i in self.ctx.sim.module("comms").list_items()}
        out = []
        for r in self.images:
            d = {k: v for k, v in r.items() if k != "frame_file"}
            if r["state"] == "on_ground":
                frac = 1.0
            elif r["item"] in sent:
                it = sent[r["item"]]
                frac = (it["size_kB"] - it["remaining_kB"]) / it["size_kB"] if it["size_kB"] > 0 else 0.0
            else:
                frac = 0.0
            d["on_ground"] = r["state"] == "on_ground"
            d["received_fraction"] = frac
            d["url"] = f"/api/images/{r['id']}/frame" if r.get("frame_file") else None
            out.append(d)
        return out

    def _manual_step(self, dt):
        """Phase 5: manual thruster ON, continuous pulses at vat.pulse_rate (impulse budget limited)."""
        if not self.man_firing:
            self.man_firing = True
            self.man_t = 0.0
            self.ctx.events.log("ops", "Manual thruster ON", source=self.name)
        self.man_acc += self.prate * dt
        n = int(self.man_acc + 1e-9)
        if self.ibit > 0:
            n = min(n, int((self.budget - self.impulse) / self.ibit + 1e-9))
        self.man_acc -= int(self.man_acc + 1e-9)
        self._fire(n)
        self.man_t += dt
        if self.man_t >= 60.0:          # keep passes / orbit path current while firing
            self.man_t = 0.0
            self.ctx.sim.ephemeris.invalidate()

    def _fire(self, n):
        if n > 0:
            imp = n * self.ibit
            dv = imp / self.mass
            v = self.ctx.tm.v
            qw, qx, qy, qz = (v[self.i_q + k] for k in range(4))
            zx, zy, zz = 2 * (qx * qz + qw * qy), 2 * (qy * qz - qw * qx), 1 - 2 * (qx * qx + qy * qy)
            self.ctx.sim.module("orbit").add_dv((dv * zx, dv * zy, dv * zz))
            self.pulses += n
            self.impulse += imp
            self.dv += dv

    def _thrust_step(self, dt):
        self.pulse_acc += self.prate * dt
        n = min(int(self.pulse_acc + 1e-9), self.pulses_left)
        left = self.budget - self.impulse
        if self.ibit > 0:
            n = min(n, int(left / self.ibit + 1e-9))
        self.pulse_acc -= n
        if n > 0:
            imp = n * self.ibit
            dv = imp / self.mass
            v = self.ctx.tm.v
            qw, qx, qy, qz = (v[self.i_q + k] for k in range(4))
            # body +Z in ECI: third column of M(q_bi)
            zx, zy, zz = 2 * (qx * qz + qw * qy), 2 * (qy * qz - qw * qx), 1 - 2 * (qx * qx + qy * qy)
            self.ctx.sim.module("orbit").add_dv((dv * zx, dv * zy, dv * zz))
            self.pulses += n
            self.pulses_left -= n
            self.impulse += imp
            self.dv += dv
        if self.pulses_left > 0 and self.budget - self.impulse < self.ibit:
            self.ctx.events.log("ops", f"Impulse budget exhausted; {self.pulses_left} pulses not fired",
                                source=self.name, level="warn")
            self.pulses_left = 0
        if self.pulses_left == 0:
            self.pulse_acc = 0.0
            self.ctx.sim.ephemeris.invalidate()
            self.ctx.events.log("ops", f"Thrusting done: total {self.pulses} pulses, {self.impulse * 1e3:.4g} mN*s, "
                                       f"delta-V {self.dv * 1e3:.4g} mm/s", source=self.name,
                                data={"pulses": self.pulses, "impulse": self.impulse, "dv": self.dv})
            self._enter(self.ret_mode, "thrusting done")

    # ------------------------------------------------------------ commands
    def submit(self, command: str, args: dict | None, exec_met: float | None, via: str = "uplink") -> int:
        met = self.ctx.clock.met
        if via not in ("uplink", "direct"):
            raise ValueError("via must be 'uplink' or 'direct'")
        args = dict(args or {})
        frame = args.pop("frame", None) if command == "take_image" else None
        if command == "take_image" and "kind" not in args and "product" in args:   # phase 3 form
            args["kind"] = "large" if args["product"] == "hq" else "small"
        a = validate_args(command_defs(self.ctx.params), command, args)
        a.pop("frame", None)
        if frame:
            a["frame_file"] = save_frame(frame)          # phase 7: UI camera grab, kept as a file
        if exec_met is not None:
            exec_met = float(exec_met)
            if not math.isfinite(exec_met) or exec_met < 0:
                raise ValueError("exec_met must be a MET >= 0 s or null")
        c = Command(self.next_id, command, a, exec_met, via,
                    "uplinked" if via == "direct" else "pending_uplink", met)
        if via == "direct":
            c.uplinked_met = met
        self.next_id += 1
        self.cmds.append(c)
        self.ctx.events.log("ops", f"Command #{c.id} {command} {a} queued via {via}"
                            + (f", exec at MET {exec_met:.0f} s" if exec_met is not None else ""),
                            source="api", data=c.to_json())
        if via == "direct" and (exec_met is None or exec_met <= met):
            self._execute(c, met)
        self._trim()
        self._publish(met)
        return c.id

    def cancel(self, cid: int) -> dict:
        for c in self.cmds:
            if c.id == cid:
                if c.state not in ("pending_uplink", "uplinked"):
                    raise ValueError(f"command {cid} is {c.state}; cannot cancel")
                c.state, c.done_met = "cancelled", self.ctx.clock.met
                self.ctx.events.log("ops", f"Command #{cid} {c.command} cancelled", source="api")
                return c.to_json()
        raise KeyError(f"no command {cid}")

    def _commands_step(self, met, ul_up):
        for c in self.cmds:
            if c.state == "pending_uplink" and ul_up:
                c.state, c.uplinked_met = "uplinked", met
                self.ctx.events.log("ops", f"Command #{c.id} {c.command} uplinked", source=self.name)
            if c.state == "uplinked" and (c.exec_met is None or met >= c.exec_met - 1e-9):
                self._execute(c, met)
        self._trim()

    def _trim(self):
        done = [c for c in self.cmds if c.state in ("executed", "failed", "cancelled")]
        if len(done) > HISTORY:
            drop = {id(c) for c in done[:len(done) - HISTORY]}
            self.cmds = [c for c in self.cmds if id(c) not in drop]

    def _execute(self, c: Command, met):
        try:
            c.result = self._run(c.command, c.args)
            c.state = "executed"
            self.ctx.events.log("ops", f"Command #{c.id} {c.command} executed", source=self.name,
                                data={"id": c.id, "result": c.result})
        except Exception as e:  # noqa: BLE001 - report as failed command
            c.state, c.error = "failed", str(e).strip("'\"")
            self.ctx.events.log("ops", f"Command #{c.id} {c.command} failed: {c.error}", source=self.name,
                                level="warn", data={"id": c.id, "error": c.error})
        c.done_met = met

    def _run(self, cmd, a):
        sim = self.ctx.sim
        if cmd == "set_mode":
            self._enter(M[a["mode"]], "command")
        elif cmd == "set_param":
            sim.set_param(a["id"], a["value"])
        elif cmd == "radio_mode":
            sim.set_param("radio.mode", a["mode"])
        elif cmd == "tx_power":
            sim.set_param("radio.tx_power", a["power"])
        elif cmd == "sf_select":
            sim.set_param("radio.sf_mode", a["sf_mode"])
        elif cmd == "add_log":
            name = sim.module("comms").add_item("log")
            if a["text"]:
                self.ctx.events.log("ops", f"Log {name}: {a['text']}", source=self.name)
            return {"item": name}
        elif cmd == "take_image":
            kind = a["kind"]
            if self.st_used + self.size_kb[kind] > self.storage_kb + 1e-9:
                self.ctx.events.log("ops", f"Capture failed: storage full ({self.st_used:.0f} of {self.storage_kb:.0f} kB)",
                                    source=self.name, level="warn")
                raise ValueError("storage full")
            rec = {"id": len(self.images) + 1, "kind": kind, "size_kb": self.size_kb[kind],
                   "state": "waiting" if not self.img_jobs else "queued", "frame_file": a.get("frame_file") or None,
                   "met": None, "utc": None, "lat": None, "lon": None, "alt": None, "attitude": None,
                   "item": None}
            self.images.append(rec)
            self.img_jobs.append(rec)
            if len(self.img_jobs) == 1 and not self._start_capture(rec, self.ctx.clock.met):
                self.img_jobs.pop()
                raise ValueError("storage full")
            self._img_batch = True
            self._activity_enter(M["imaging"])
            return {"image_id": rec["id"]}
        elif cmd == "fire_thruster":
            self.pulses_left += a["pulses"]
            self._activity_enter(M["thrusting"])
        return None

    # ------------------------------------------------------------ output
    def _publish(self, met):
        v = self.ctx.tm.v
        v[self.o_mode] = self.mode
        v[self.o_tmode] = met - self.t_mode
        v[self.o_npend] = sum(1 for c in self.cmds if c.state == "pending_uplink")
        v[self.o_nonb] = sum(1 for c in self.cmds if c.state == "uplinked")
        for k, e in enumerate(DEPLOY_ELEMENTS):
            v[self.o_dep + k] = float(self.released[e])
        v[self.o_att] = self.attempt
        v[self.o_lc] = self.g_met if self.g_met is not None else -1.0
        v[self.o_age] = met - self.g_met if self.g_met is not None else -1.0
        v[self.o_pul], v[self.o_pleft] = self.pulses, self.pulses_left
        v[self.o_imp], v[self.o_dv] = self.impulse, self.dv
        v[self.o_prop] = max(0.0, self.budget - self.impulse)
        v[self.o_sused], v[self.o_sfree] = self.st_used, max(0.0, self.storage_kb - self.st_used)
        v[self.o_nimg] = sum(1 for r in self.images if r["state"] in ("stored", "downlinking"))

    def snapshot(self) -> dict:
        """The object served by GET /api/ops and the slow WS message (key ``ops``)."""
        met = self.ctx.clock.met
        try:
            items = self.ctx.sim.module("comms").list_items()
        except KeyError:
            items = []
        return {
            "mode": MODE_IDS[self.mode],
            "mode_time": met - self.t_mode,
            "modes": [{"id": m, "name": MODE_NAME[m]} for m in MODE_IDS],
            "commands": command_defs(self.ctx.params),
            "schedule": [c.to_json() for c in self.cmds],
            "queue": [_queue_item(i, self.packet_b) for i in items],
            "storage": {"capacity_kb": self.storage_kb, "used_kb": self.st_used,
                        "free_kb": max(0.0, self.storage_kb - self.st_used)},
            "orbit": {"beta_deg": math.degrees(float(self.ctx.tm.v[self.tm.offset("env.beta")])),
                      "eclipse_fraction": eclipse_fraction_now(self.ctx.sim)},
            "ground": {"last_contact_met": self.g_met,
                       "age_s": (met - self.g_met) if self.g_met is not None else None},
        }

    def ground(self) -> dict:
        if self.g_v is None:
            return {"met": None, "values": {}}
        g = self.g_v
        vals = {}
        for c in self.ground_mask:
            x = g[c.offset:c.offset + c.size]
            vals[c.id] = [_fin(y) for y in x] if c.size > 1 else _fin(x[0])
        return {"met": self.g_met, "values": vals}


QKIND = {"log": "log", "thumb": "image_small", "hq": "image_large"}


def _queue_item(i, packet_b):
    """Queue item for the UI; packets are presentation only (bytes sent / payload)."""
    size, sent = i["size_kB"], i["size_kB"] - i["remaining_kB"]
    tot = max(1, math.ceil(size * 1000.0 / packet_b - 1e-9))
    done = min(tot, int(sent * 1000.0 / packet_b + 1e-9))
    return {"id": i["name"], "name": i["name"], "kind": QKIND.get(i["kind"], i["kind"]), "size_kb": size,
            "sent_kb": sent, "packets_total": tot, "packets_done": done}


def _fin(x):
    x = float(x)
    return x if math.isfinite(x) else None


def _fmt(p, v):
    if p.type == "float":
        return f"{v * p.scale + p.offset:.4g}{'' if p.display_unit == '-' else ' ' + p.display_unit}"
    return str(v)
