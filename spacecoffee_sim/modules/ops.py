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
from collections import deque
from ..physics.astro import MU, RE                                   # phase 21: apogee
R_MEAN = 6371008.8          # m, Earth's mean radius (IUGG); phase 23: apogee reference

import numpy as np

from ..core.clock import j2000s_to_iso
from ..core.module import SimModule
from ..ops.beta import day_night, eclipse_fraction_now
from ..ops.images import save_frame
from ..physics import camera as cam                                  # phase 12
from ..physics.attmath import q_to_dcm
from ..ops.defs import (SIM_COMMANDS, MODE_IDS, MODE_NAME, Command, command_defs, parse_mode_table,
                        validate_args)

M = {m: i for i, m in enumerate(MODE_IDS)}
DEPLOY_ELEMENTS = ("wing.xp", "wing.xm", "antenna")
HISTORY = 200            # finished commands kept in the schedule list


CAM_PARAMS = ('focal_length', 'pixel_pitch', 'res_h', 'res_v', 'f_number', 'exposure_mode', 'iso', 'shutter', 'iso_min', 'iso_max', 'ae_shutter_max', 'shutter_min', 'shutter_max', 'scene_albedo', 'sun_illuminance', 'night_luminance', 'under_exposure', 'over_exposure', 'smear_max')


class OpsModule(SimModule):
    name = "ops"
    rate = 1.0
    order = 5
    params_used = ("ops.*", "sc.deploy_timer", "sc.mass", "antenna.burn_retries",
                   "wing.xp.burn_time", "wing.xm.burn_time", "antenna.burn_time",
                   "vat.impulse_bit", "vat.pulse_rate", "vat.manual", "adcs.auto_thrust", "adcs.auto_thrust_cone",
                   "radio.q_thumb_kb", "radio.q_hq_kb", "camera.t_capture_*", "camera.t_compress_*",
                   *(f"camera.{k}" for k in CAM_PARAMS))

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
        self.o_vst = a("ops.vat_state", unit="-", desc="Thruster state: charging = a pulse cycle is in progress (each ops.vat_pulses increment is one firing); waiting = prograde only, thrust axis not aligned",
                       group=G, entity="vat", kind="enum", enum=["off", "charging", "waiting"], truth_only=False)
        # phase 21: prograde-only firing and the thruster's effect on the orbit
        self.o_pgcos = a("ops.vat_prograde_cos", unit="-", desc="cos(angle between the thrust axis +Z and the orbital velocity); 1 = exactly prograde",
                         group=G, entity=V, truth_only=False)
        self.o_vorb = a("ops.orbit_speed", unit="km/s", desc="Current orbital speed (inertial)", group=G, entity=V, truth_only=False)
        self.o_apo = a("ops.orbit_apogee", unit="km", desc="Apogee: highest distance from the Earth's centre reached over the last orbit, minus the Earth's mean radius (6371 km)", group=G, entity=V, truth_only=False)
        self.o_apog = a("ops.vat_apogee_gain", unit="m", desc="Total apogee change produced by the thruster pulses (sum of the jump at each pulse; drag not included)",
                        group=G, entity=V, truth_only=False)
        self.o_vate = a("ops.vat_energy", unit="J", desc="Total electrical energy the thruster has drawn from the battery", group=G, entity=V, truth_only=False)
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
        self.vat_manual = str(p("vat.manual"))   # phase 5: auto | on | off (phase 21: | prograde)
        self.pg_cos = p("vat.prograde_cos")
        self.auto_thrust = bool(p("adcs.auto_thrust")) if "adcs.auto_thrust" in self.ctx.params else False   # phase 25
        self.auto_cos = math.cos(p("adcs.auto_thrust_cone")) if "adcs.auto_thrust_cone" in self.ctx.params else 1.0
        if getattr(self, "i_pvat", None) is None:   # -1: no eps module
            self.i_pvat = self.tm.offset("eps.load_vat.p_batt") if "eps.load_vat.p_batt" in {c.id for c in self.tm.channels()} else -1
            self.i_per = self.tm.offset("orbit.period")
        # phase 8: per-kind timing on the camera entity
        self.t_img = {k: (p(f"camera.t_capture_{k}"), p(f"camera.t_compress_{k}")) for k in ("small", "large")}
        self.t_cap, self.t_zip = self.t_img["small"]
        self.storage_kb = p("ops.data.storage_kb")                      # phase 7
        self.delete_after = bool(p("ops.data.delete_after_downlink"))
        self.size_kb = {"small": p("radio.q_thumb_kb"), "large": p("radio.q_hq_kb")}
        # phase 12: camera check settings (physics/camera.py)
        f, pitch = p("camera.focal_length"), p("camera.pixel_pitch")
        w, h = p("camera.res_h") * pitch, p("camera.res_v") * pitch
        self.cam = {"focal": f, "pitch": pitch, "fov_diag": math.degrees(2.0 * math.atan(math.hypot(w, h) / (2.0 * f))),
                    "f_number": p("camera.f_number"), "mode": p("camera.exposure_mode"), "iso": p("camera.iso"),
                    "shutter": p("camera.shutter"), "iso_min": p("camera.iso_min"), "iso_max": p("camera.iso_max"),
                    "ae_shutter_max": p("camera.ae_shutter_max"), "shutter_min": p("camera.shutter_min"),
                    "shutter_max": p("camera.shutter_max"), "albedo": p("camera.scene_albedo"),
                    "e_sun": p("camera.sun_illuminance"), "l_night": p("camera.night_luminance"),
                    "under": p("camera.under_exposure"), "over": p("camera.over_exposure"), "smear_max": p("camera.smear_max")}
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
        self.i_r, self.i_v, self.i_w = o("orbit.r_eci"), o("orbit.v_eci"), o("att.w_b")    # phase 12: camera check
        self.i_sun = o("env.sun_eci")
        # phase 11 C: fault channels (None without the faults module)
        ids = {c.id for c in self.tm.channels()}
        self.i_fdep = o("faults.deploy") if "faults.deploy" in ids else None
        self.i_freb = o("faults.obc_reboots") if "faults.obc_reboots" in ids else None
        self.i_fdown = o("faults.obc_down") if "faults.obc_down" in ids else None   # phase 12
        self.obc_down = False
        self.reboots_seen = 0
        self.reboot_hold = False         # safe mode after a reboot stays until a set_mode command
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
        self.pg_cycle, self.pg_charged, self.pg_aligned = False, False, None    # phase 21: prograde only
        self.vat_energy, self.apo_gain = 0.0, 0.0
        self.apo_win = deque()      # phase 23: (met, |r|) over the last orbit, decreasing |r| (running maximum)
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
                if soc > self.rec_soc and not self.reboot_hold:
                    self._enter(M["nominal"], f"SOC {soc * 100:.0f} % > {self.rec_soc * 100:.0f} %")
            if self.safe_auto and self.mode not in (M["predeploy"], M["deploy"], M["safe"]) and soc < self.safe_soc:
                self._enter(M["safe"], f"SOC {soc * 100:.0f} % < {self.safe_soc * 100:.0f} %")
            if self.auto_comms:
                vis = v[self.i_vis] > 0.5
                if self.mode == M["nominal"] and vis:
                    self._enter(M["comms"], "ground station in view")
                elif self.mode == M["comms"] and not vis:
                    self._enter(M["nominal"], "ground station out of view")
        # ---- phase 11 C: OBC watchdog reboot (fault)
        if self.i_freb is not None and v[self.i_freb] > self.reboots_seen + 0.5:
            self.reboots_seen = int(v[self.i_freb])
            self._reboot(met)
        if self.obc_down and (self.i_fdown is None or v[self.i_fdown] < 0.5):    # phase 12: back up
            self.obc_down = False
            up = self.mode not in (M["predeploy"], M["deploy"])
            if up:
                self._set("adcs.mode", "detumble")
            self.ctx.events.log("ops", "OBC back up after the reboot" + (": safe mode, ADCS detumble, radio restarting"
                                                                         if up else ""), source=self.name)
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
        v_now = self.ctx.tm.v
        if self.i_pvat >= 0:
            self.vat_energy += max(0.0, float(v_now[self.i_pvat])) * dt     # phase 21 (previous step's draw)
        self.pg_charged = False
        # phase 25: ADCS auto mode with auto_thrust drives the thruster as 'prograde only' (gate =
        # auto_thrust_cone) while its thrust task is active and vat.manual is auto
        vm_saved, cos_saved = self.vat_manual, self.pg_cos
        if self.vat_manual == "auto" and self.auto_thrust and self._auto_task() == "thrust":
            self.vat_manual, self.pg_cos = "prograde", self.auto_cos
        if self.vat_manual == "on":
            self._manual_step(dt)
        elif self.vat_manual == "prograde":
            self._prograde_step(dt)
        elif self.vat_manual == "auto" and self.mode == M["thrusting"] and self.pulses_left > 0:
            self._thrust_step(dt)
        if self.vat_manual not in ("on", "prograde") and self.man_firing:
            self.man_firing = False
            self.ctx.sim.ephemeris.invalidate()
            self.ctx.events.log("ops", f"Manual thruster OFF: total {self.pulses} pulses, delta-V {self.dv * 1e3:.4g} mm/s",
                                source=self.name)
        # phase 8: thruster state (a pulse cycle in progress) with start / stop events
        chg = (self.vat_manual == "on" and self.budget - self.impulse >= self.ibit) or \
              (self.vat_manual == "auto" and self.mode == M["thrusting"] and self.pulses_left > 0) or \
              (self.vat_manual == "prograde" and self.pg_charged)
        if chg != self.vat_charging:
            self.vat_charging = chg
            self.ctx.events.log("ops", "Thruster charging: pulse cycles started" if chg else
                                f"Thruster off: {self.pulses} pulses fired in total", source=self.name,
                                data={"state": "charging" if chg else "off", "pulses": self.pulses})
        wait = self.vat_manual == "prograde" and not chg and self.budget - self.impulse >= self.ibit
        v[self.o_vst] = 1.0 if chg else 2.0 if wait else 0.0
        self.vat_manual, self.pg_cos = vm_saved, cos_saved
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
        self._track_apogee(met)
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
                    if self.rng.random() < self.p_dep and not self._burn_fault(e):   # phase 11 C: burn never releases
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

    def _burn_fault(self, e) -> bool:
        """Phase 11 C: faults.deploy_<element> set: the burn never releases this element."""
        if self.i_fdep is None:
            return False
        return self.ctx.tm.v[self.i_fdep + DEPLOY_ELEMENTS.index(e)] > 0.5

    def _reboot(self, met):
        """Phase 11 C: OBC watchdog reboot: the on-board schedule (RAM) is lost, the software
        restarts in safe mode with the ADCS in detumble, and stays in safe mode until commanded.
        During pre-deploy / deploy the deploy logic just carries on.
        Phase 12: every system except the EPS reboots: for faults.obc_reboot_time the ADCS is
        off (its filter restarts), the radio is silent (it comes back at the start SF), an
        image in capture / compression is lost and commands fail; stored images and the
        downlink queue (flash) survive. ADCS detumble when the OBC is back."""
        self.obc_down = self.i_fdown is not None
        lost = [c for c in self.cmds if c.state == "uplinked"]
        for c in lost:
            c.state, c.error, c.done_met = "failed", "lost in OBC reboot", met
        ev = self.ctx.events
        if self.mode in (M["predeploy"], M["deploy"]):
            ev.log("ops", f"OBC reboot (watchdog) during {MODE_NAME[MODE_IDS[self.mode]]}; {len(lost)} on-board commands lost",
                   source=self.name, level="warn")
            return
        ev.log("ops", f"OBC reboot (watchdog): all systems but the EPS down, {len(lost)} on-board commands lost; "
                      "restarting in safe mode", source=self.name, level="warn", data={"lost": [c.id for c in lost]})
        self.reboot_hold = True
        self._enter(M["safe"], "OBC reboot")
        self._set("adcs.mode", "off" if self.obc_down else "detumble")

    def _deploy_done(self, met):
        self._set("sc.deployed", True)
        self.ctx.events.log("ops", f"Deployment complete after {self.attempt} attempt(s): sc.deployed = true",
                            source=self.name, data={"attempts": self.attempt})
        self._enter(M["detumble"], "deployed")

    # ---- phase 18: the same camera check, live (for the camera view's status box)
    def camera_now(self) -> dict:
        v = self.ctx.tm.v
        vv = lambda i: (float(v[i]), float(v[i + 1]), float(v[i + 2]))   # noqa: E731
        q = [float(v[self.i_q + k]) for k in range(4)]
        c = self.cam
        out = cam.check(c, vv(self.i_r), vv(self.i_v), q_to_dcm(q), vv(self.i_w), vv(self.i_sun), self.ctx.clock.t)
        out["mode"] = c.get("mode")
        return out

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
        # phase 12: camera check (boresight on Earth, Sun at the target, exposure, smear)
        try:
            vv = lambda i: (float(v[i]), float(v[i + 1]), float(v[i + 2]))   # noqa: E731
            j["camera"] = cam.check(self.cam, vv(self.i_r), vv(self.i_v), q_to_dcm(q), vv(self.i_w),
                                    vv(self.i_sun), self.ctx.clock.t)
        except Exception as e:  # noqa: BLE001 - the check must never stop a capture
            j["camera"] = {"verdict": f"check failed: {e}", "ok": False}
        c = j["camera"]
        if "iso" in c:
            self.ctx.events.log("ops", f"Image {j['id']}: ISO {c['iso']}, {c['shutter_ms']:.3g} ms, smear {c['smear_px']:.2g} px"
                                + (f", Sun {c['sun_el_deg']:.0f} deg at target" if c.get("sun_el_deg") is not None else "")
                                + f" - {c['verdict']}", source=self.name, level="info" if c["ok"] else "warn")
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

    def _auto_task(self) -> str:
        """Phase 25: the ADCS auto mode's current task ('' when not in auto mode)."""
        tm = self.ctx.tm
        try:
            c = tm._ch["adcs.auto_task"]
        except KeyError:
            return ""
        return (c.enum or [""])[int(round(float(tm.v[c.offset])))]

    def _prograde_cos(self) -> float:
        """Phase 21: cos of the angle between the thrust axis (+Z body, ECI) and the orbital velocity."""
        v = self.ctx.tm.v
        qw, qx, qy, qz = (v[self.i_q + k] for k in range(4))
        zx, zy, zz = 2 * (qx * qz + qw * qy), 2 * (qy * qz - qw * qx), 1 - 2 * (qx * qx + qy * qy)
        vx, vy, vz = float(v[self.i_v]), float(v[self.i_v + 1]), float(v[self.i_v + 2])
        n = math.sqrt(vx * vx + vy * vy + vz * vz) * math.sqrt(zx * zx + zy * zy + zz * zz)
        return (zx * vx + zy * vy + zz * vz) / n if n > 0 else 0.0

    def _prograde_step(self, dt):
        """Phase 21: continuous pulses like ON, but each charge cycle starts only while the thrust
        axis is within vat.prograde_cos of the velocity (checked before charging; a cycle that has
        started finishes with its pulse)."""
        if not self.man_firing:
            self.man_firing = True
            self.man_t = 0.0
            self.ctx.events.log("ops", f"Thruster PROGRADE ONLY: fires while cos(+Z, velocity) >= {self.pg_cos:.2f}", source=self.name)
        if self.ibit > 0 and self.budget - self.impulse < self.ibit:
            self.pg_cycle = False
            return
        if not self.pg_cycle:
            ok = self._prograde_cos() >= self.pg_cos
            if ok != self.pg_aligned:
                self.pg_aligned = ok
                self.ctx.events.log("ops", "Thrust axis aligned with prograde: charging" if ok else
                                    "Thrust axis off prograde: thruster waiting", source=self.name)
            if not ok:
                return
            self.pg_cycle = True
        self.pg_charged = True
        self.man_acc += self.prate * dt
        n = int(self.man_acc + 1e-9)
        if self.ibit > 0:
            n = min(n, int((self.budget - self.impulse) / self.ibit + 1e-9))
        if n > 0:
            self.man_acc -= n
            self._fire(n)
            self.pg_cycle = False          # next cycle: check again before charging
        self.man_t += dt
        if self.man_t >= 60.0:
            self.man_t = 0.0
            self.ctx.sim.ephemeris.invalidate()

    def _radius(self) -> float:
        v = self.ctx.tm.v
        return math.sqrt(sum(float(v[self.i_r + k]) ** 2 for k in range(3)))

    def _track_apogee(self, met: float) -> None:
        """Phase 23: running maximum of the distance from the Earth's centre over the last orbital
        period (monotonic deque: O(1) per step). The actual track, not the osculating ellipse,
        whose apogee swings by ~14 km around each orbit from the J2 short-period terms."""
        r = self._radius()
        if r <= 0.0:
            return
        w = self.apo_win
        while w and w[-1][1] <= r:
            w.pop()
        w.append((met, r))
        per = float(self.ctx.tm.v[self.i_per])
        if per > 0.0:
            while w[0][0] < met - per:
                w.popleft()

    def _apogee(self) -> float:
        """Phase 21: apogee altitude (m) of the osculating orbit from the integrated state."""
        y = getattr(self.ctx.sim.module("orbit"), "y", None)
        if y is None:                      # before the orbit module's first reset: telemetry
            v = self.ctx.tm.v
            y = [v[self.i_r], v[self.i_r + 1], v[self.i_r + 2], v[self.i_v], v[self.i_v + 1], v[self.i_v + 2]]
        rx, ry, rz, vx, vy, vz = (float(y[k]) for k in range(6))
        if rx * rx + ry * ry + rz * rz <= 0.0:
            return 0.0
        r = math.sqrt(rx * rx + ry * ry + rz * rz)
        v2 = vx * vx + vy * vy + vz * vz
        en = v2 / 2.0 - MU / r
        if en >= 0.0:
            return math.inf
        a = -MU / (2.0 * en)
        hx, hy, hz = ry * vz - rz * vy, rz * vx - rx * vz, rx * vy - ry * vx
        ex = (vy * hz - vz * hy) / MU - rx / r
        ey = (vz * hx - vx * hz) / MU - ry / r
        ez = (vx * hy - vy * hx) / MU - rz / r
        return a * (1.0 + math.sqrt(ex * ex + ey * ey + ez * ez)) - RE

    def _fire(self, n):
        if n > 0:
            imp = n * self.ibit
            dv = imp / self.mass
            v = self.ctx.tm.v
            qw, qx, qy, qz = (v[self.i_q + k] for k in range(4))
            zx, zy, zz = 2 * (qx * qz + qw * qy), 2 * (qy * qz - qw * qx), 1 - 2 * (qx * qx + qy * qy)
            a0 = self._apogee()
            self.ctx.sim.module("orbit").add_dv((dv * zx, dv * zy, dv * zz))
            self.apo_gain += self._apogee() - a0          # phase 21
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
            a0 = self._apogee()
            self.ctx.sim.module("orbit").add_dv((dv * zx, dv * zy, dv * zz))
            self.apo_gain += self._apogee() - a0          # phase 21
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
        if command in SIM_COMMANDS:   # phase 11 C: sim-side faults never go through the uplink
            via = "direct"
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
            if self.obc_down and c.command not in SIM_COMMANDS:     # phase 12
                raise ValueError("OBC rebooting")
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
            self.reboot_hold = False         # phase 11 C: a commanded mode ends the post-reboot safe hold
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
                   "item": None, "camera": None}
            self.images.append(rec)
            self.img_jobs.append(rec)
            if len(self.img_jobs) == 1 and not self._start_capture(rec, self.ctx.clock.met):
                self.img_jobs.pop()
                raise ValueError("storage full")
            self._img_batch = True
            self._activity_enter(M["imaging"])
            return {"image_id": rec["id"]}
        elif cmd == "inject_fault":          # phase 11 C
            return sim.module("faults").inject(a["fault"], a["value"], a["duration"])
        elif cmd == "clear_fault":
            return sim.module("faults").clear(a["fault"])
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
        # phase 21: thruster effect on the orbit
        v[self.o_pgcos] = self._prograde_cos()
        vx, vy, vz = float(v[self.i_v]), float(v[self.i_v + 1]), float(v[self.i_v + 2])
        v[self.o_vorb] = math.sqrt(vx * vx + vy * vy + vz * vz)
        v[self.o_apo] = (self.apo_win[0][1] if self.apo_win else self._radius()) - R_MEAN   # phase 23
        v[self.o_apog], v[self.o_vate] = self.apo_gain, self.vat_energy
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
            "queue": [_queue_item(i) for i in items],
            "storage": {"capacity_kb": self.storage_kb, "used_kb": self.st_used,
                        "free_kb": max(0.0, self.storage_kb - self.st_used)},
            "orbit": {"beta_deg": math.degrees(float(self.ctx.tm.v[self.tm.offset("env.beta")])),
                      "eclipse_fraction": eclipse_fraction_now(self.ctx.sim)},
            "ground": {"last_contact_met": self.g_met,
                       "age_s": (met - self.g_met) if self.g_met is not None else None},
            "faults": self._faults_snapshot(),          # phase 11 C (truth, for the FAULTS panel)
        }

    def _faults_snapshot(self):
        try:
            return self.ctx.sim.module("faults").snapshot()
        except KeyError:
            return None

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


def _queue_item(i):
    """Queue item for the UI (phase 11: packets are real fragments of
    physics/lora.DATA_BYTES_PER_PACKET; ``cells`` = per-cell fragment state for the grid,
    '.' pending, 'o' received, 'x' lost and waiting, 'r' received after a re-send)."""
    size, sent = i["size_kB"], i["size_kB"] - i["remaining_kB"]
    return {"id": i["name"], "name": i["name"], "kind": QKIND.get(i["kind"], i["kind"]), "size_kb": size,
            "sent_kb": sent, "packets_total": i["packets_total"], "packets_done": i["packets_done"],
            "packets_lost": i["packets_lost"], "packets_resent": i["packets_resent"], "cells": i["cells"]}


def _fin(x):
    x = float(x)
    return x if math.isfinite(x) else None


def _fmt(p, v):
    if p.type == "float":
        return f"{v * p.scale + p.offset:.4g}{'' if p.display_unit == '-' else ' ' + p.display_unit}"
    return str(v)
