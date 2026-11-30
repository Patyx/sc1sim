"""Fault injection (phase 11 C). See docs/contracts/ops.md ("Phase 11: faults").

One parameter per fault on the ``faults`` entity (Inspector, PARAMS, presets, the
``inject_fault`` / ``clear_fault`` commands). This module turns them into channels
(truth only, entity ``faults``) that the affected modules read with small marked
edits: adcs (torquers, magnetometer, gyro, sun sensors), eps (MPPT, panel), comms
(radio silent / reset, TX power), thermal (heater relay, thermistor), ops (deploy
burns, OBC reboot). It also keeps the timed auto-clears and logs inject / clear events
(kind ``fault``). Runs first in every tick (order 1), so the faults of a step apply to
the same step's physics.
"""
from __future__ import annotations

import math

from ..core.module import SimModule

MTQ_CODES = ["none", "stuck_zero", "stuck_on", "reversed"]
SENSOR_CODES = ["none", "dropout", "bias_jump"]
HEATER_CODES = ["none", "stuck_on", "stuck_off"]
MPPT_OPTS = ["none", "zm", "ym", "yp", "xp", "xm"]
PANEL_OPTS = ["none", "zm", "ym", "yp", "xp", "xm", "wing_xp", "wing_xm"]
SETTINGS_GROUP = "fault settings"
DEPLOY_KEYS = ("deploy_wing_xp", "deploy_wing_xm", "deploy_antenna")


def fault_keys(params) -> list[str]:
    """Fault parameter keys (entity ``faults``, not the settings group), YAML order."""
    return [p.id.split(".", 1)[1] for p in params.all() if p.entity == "faults" and p.group != SETTINGS_GROUP]


class FaultsModule(SimModule):
    name = "faults"
    rate = 1.0
    order = 1
    params_used = ("faults.*",)

    def declare(self, tm):
        E, G = "faults", "faults"
        a = tm.add
        self.o_mtq = a("faults.mtq", unit="-", size=3, desc="Torquer fault per axis: 0 none, 1 stuck at zero, 2 stuck on, 3 reversed", group=G, entity=E, labels=["x", "y", "z"])
        self.o_mag = a("faults.mag", unit="-", desc="Magnetometer fault", group=G, entity=E, kind="enum", enum=SENSOR_CODES)
        self.o_magb = a("faults.mag_bias", unit="uT", size=3, desc="Magnetometer bias added by the fault, body", group=G, entity=E, labels=["x", "y", "z"])
        self.o_gyro = a("faults.gyro", unit="-", desc="Gyro fault", group=G, entity=E, kind="enum", enum=SENSOR_CODES)
        self.o_gyrob = a("faults.gyro_bias", unit="deg/s", size=3, desc="Gyro bias added by the fault, body", group=G, entity=E, labels=["x", "y", "z"])
        self.o_css = a("faults.css_dead", unit="-", desc="Coarse sun sensors dead", group=G, entity=E, kind="bool")
        self.o_dep = a("faults.deploy", unit="-", size=3, desc="Element never releases: wing X+, wing X-, antenna", group=G, entity=E, labels=["wing.xp", "wing.xm", "antenna"])
        self.o_mppt = a("faults.mppt_dead", unit="-", desc="Dead MPPT", group=G, entity=E, kind="enum", enum=MPPT_OPTS)
        self.o_panel = a("faults.panel", unit="-", desc="Degraded solar panel", group=G, entity=E, kind="enum", enum=PANEL_OPTS)
        self.o_pfac = a("faults.panel_factor", unit="%", desc="Output of the degraded panel", group=G, entity=E)
        self.o_sil = a("faults.radio_silent", unit="-", desc="Radio silent (fault or reset in progress)", group=G, entity=E, kind="bool")
        self.o_txd = a("faults.tx_degrade", unit="dB", desc="Transmit power lost to a PA fault", group=G, entity=E)
        self.o_heat = a("faults.heater", unit="-", desc="Battery heater relay fault", group=G, entity=E, kind="enum", enum=HEATER_CODES)
        self.o_toff = a("faults.therm_offset", unit="K", desc="Battery thermistor offset", group=G, entity=E)
        self.o_down = a("faults.obc_down", unit="-", desc="OBC rebooting: every system except the EPS is down (radio silent, ADCS off)", group=G, entity=E, kind="bool")
        self.o_reb = a("faults.obc_reboots", unit="-", desc="OBC watchdog reboots injected since mission start", group=G, entity=E)
        self.o_act = a("faults.active", unit="-", desc="Number of active faults", group=G, entity=E)
        self.values: dict[str, object] | None = None

    # ------------------------------------------------------------ parameters -> state
    def configure(self):
        P = self.ctx.params
        self.keys = fault_keys(P)
        self.mag_jump, self.gyro_jump = self.p("faults.mag_bias_jump"), self.p("faults.gyro_bias_jump")
        self.pfac, self.reset_time = self.p("faults.panel_factor"), self.p("faults.radio_reset_time")
        self.reboot_time = self.p("faults.obc_reboot_time")      # phase 12
        new = {k: self.p(f"faults.{k}") for k in self.keys}
        old = self.values
        self.values = new
        if old is None or not hasattr(self, "since"):
            return                          # first configure (mission start): reset() publishes
        met = self.ctx.clock.met
        for k in self.keys:
            if new[k] != old.get(k):
                self._changed(k, old.get(k), new[k], met)
        self._publish()

    def _default(self, k):
        return self.ctx.params.meta(f"faults.{k}").default

    def _changed(self, k, was, now, met):
        ev = self.ctx.events
        d = self._default(k)
        if k == "obc_reboot":
            if now:
                self.reboots += 1
                # phase 12: everything but the EPS reboots: down for obc_reboot_time, radio silent
                # meanwhile and back at the start SF afterwards (as a radio reset)
                self.down_until = met + self.reboot_time
                self.reset_until = max(self.reset_until, self.down_until)
                ev.log("fault", "Fault injected: OBC watchdog reboot", source=self.name, level="warn",
                       data={"fault": k, "reboots": self.reboots})
                self.ctx.params.set("faults.obc_reboot", False, notify=False)     # one-shot
                self.values[k] = False
            return
        if k == "radio_reset" and now:
            self.reset_until = met + self.reset_time
        if k in ("mag", "gyro"):
            self._draw_bias(k, now)
        if now != d:
            self.since[k] = met
            ev.log("fault", f"Fault injected: faults.{k} = {_txt(self.ctx.params.meta(f'faults.{k}'), now)}",
                   source=self.name, level="warn", data={"fault": k, "value": now})
        else:
            self.since.pop(k, None)
            self.auto_clear.pop(k, None)
            if k == "radio_reset":
                self.reset_until = -math.inf
            ev.log("fault", f"Fault cleared: faults.{k}", source=self.name, data={"fault": k})

    def _draw_bias(self, k, mode):
        if mode == "bias_jump":
            d = self.rng.normal(size=3)
            d = d / math.sqrt(float((d * d).sum()))
            mag = self.mag_jump if k == "mag" else self.gyro_jump
            b = (float(d[0]) * mag, float(d[1]) * mag, float(d[2]) * mag)
        else:
            b = (0.0, 0.0, 0.0)
        if k == "mag":
            self.mag_bias = b
        else:
            self.gyro_bias = b

    def reset(self):
        self.since: dict[str, float] = {}
        self.auto_clear: dict[str, float] = {}
        self.reset_until = -math.inf
        self.down_until = -math.inf      # phase 12
        self.reboots = 0
        self.mag_bias = self.gyro_bias = (0.0, 0.0, 0.0)
        for k in ("mag", "gyro"):
            self._draw_bias(k, self.values[k])
        if self.values.get("radio_reset"):
            self.reset_until = self.reset_time
        for k in self.keys:
            if self.values[k] != self._default(k) and k != "obc_reboot":
                self.since[k] = 0.0
                self.ctx.events.log("fault", f"Fault active at mission start: faults.{k} = "
                                    f"{_txt(self.ctx.params.meta(f'faults.{k}'), self.values[k])}",
                                    source=self.name, level="warn", data={"fault": k, "value": self.values[k]})
        self._publish()

    def step(self, t, dt):
        met = self.ctx.clock.met
        for k, until in list(self.auto_clear.items()):
            if met >= until - 1e-9:
                self.auto_clear.pop(k, None)
                self.ctx.events.log("fault", f"Fault duration over: faults.{k}", source=self.name)
                self.ctx.sim.set_param(f"faults.{k}", self._default(k))
        if self.values.get("radio_reset") and met >= self.reset_until - 1e-9:
            self.ctx.sim.set_param("faults.radio_reset", False)
        self._publish()

    def _publish(self):
        v = self.ctx.tm.v
        val = self.values
        for i, a in enumerate("xyz"):
            v[self.o_mtq + i] = MTQ_CODES.index(val[f"mtq_{a}"])
        v[self.o_mag] = SENSOR_CODES.index(val["mag"])
        v[self.o_gyro] = SENSOR_CODES.index(val["gyro"])
        v[self.o_magb:self.o_magb + 3] = self.mag_bias
        v[self.o_gyrob:self.o_gyrob + 3] = self.gyro_bias
        v[self.o_css] = 1.0 if val["css_dead"] else 0.0
        for i, k in enumerate(DEPLOY_KEYS):
            v[self.o_dep + i] = 1.0 if val[k] else 0.0
        v[self.o_mppt] = MPPT_OPTS.index(val["mppt_dead"])
        v[self.o_panel] = PANEL_OPTS.index(val["panel_degraded"])
        v[self.o_pfac] = self.pfac
        v[self.o_sil] = 1.0 if (val["radio_silent"] or self.ctx.clock.met < self.reset_until) else 0.0
        v[self.o_txd] = val["tx_degrade"]
        v[self.o_heat] = HEATER_CODES.index(val["heater"])
        v[self.o_toff] = val["thermistor_offset"]
        v[self.o_reb] = self.reboots
        v[self.o_down] = 1.0 if self.ctx.clock.met < self.down_until else 0.0
        v[self.o_act] = len(self.since)

    # ------------------------------------------------------------ commands (ops)
    def inject(self, key: str, value=None, duration: float = 0.0) -> dict:
        """Set fault ``key``. ``value`` in the parameter's display unit; empty = the usual
        active value (bool: on, enum: the first option after none). ``duration`` > 0 (s):
        cleared automatically after that time."""
        if key not in self.keys:
            raise ValueError(f"unknown fault {key!r}; known: {self.keys}")
        meta = self.ctx.params.meta(f"faults.{key}")
        if value in (None, ""):
            if meta.type == "bool":
                v = True
            elif meta.type == "enum":
                v = next(o for o in meta.options if o != meta.default)
            else:
                raise ValueError(f"inject_fault {key}: give a value ({meta.display_unit})")
        elif meta.type in ("float", "int"):
            v = (float(value) - meta.offset) / meta.scale
        else:
            v = value
        met = self.ctx.clock.met
        self.ctx.sim.set_param(f"faults.{key}", v)
        until = None
        if duration and duration > 0 and key != "obc_reboot":
            until = met + float(duration)
            if key == "radio_reset":
                self.reset_until = until
            else:
                self.auto_clear[key] = until
        return {"fault": key, "value": _txt(meta, self.values[key]), "until_met": until}

    def clear(self, key: str) -> dict:
        keys = [k for k in self.keys if k in self.since] if key == "all" else [key]
        for k in keys:
            if k not in self.keys:
                raise ValueError(f"unknown fault {k!r}")
            self.auto_clear.pop(k, None)
            self.ctx.sim.set_param(f"faults.{k}", self._default(k))
        return {"cleared": keys}

    def snapshot(self) -> list[dict]:
        """Active faults for the OPS tab: [{fault, value, since_met, until_met}]."""
        out = []
        for k in self.keys:
            if k in self.since:
                until = self.auto_clear.get(k, self.reset_until if k == "radio_reset" else None)
                out.append({"fault": k, "value": _txt(self.ctx.params.meta(f"faults.{k}"), self.values[k]),
                            "since_met": self.since[k], "until_met": until})
        return out


def _txt(meta, v) -> str:
    if meta.type in ("float", "int") and isinstance(v, (int, float)):
        return f"{v * meta.scale + meta.offset:.4g} {meta.display_unit}".strip()
    return str(v)
