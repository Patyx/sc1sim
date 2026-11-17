"""STUB modules: they register placeholder channels and hold them constant.

Later phases replace each class (keep ``name`` and channel ids, add more
channels freely). Each stub shows the pattern: declare channels in
``declare()``, read parameters in ``configure()``, initialise in ``reset()``,
integrate in ``step()``.
"""
from __future__ import annotations

from ..core.module import SimModule

PANELS = ("zm", "ym", "yp", "xp", "xm")   # MPPT channels (Z+ has no cells)


class EpsStub(SimModule):
    """Electrical power: per-panel solar, MPPTs, battery, loads (Phase 2)."""
    name = "eps"
    rate = 1.0
    order = 50
    params_used = ("battery.*", "eps.*")

    def declare(self, tm):
        G = "power"
        self.o_psol = tm.add("eps.p_solar", unit="mW", desc="Total solar power into MPPTs (STUB)", group=G, entity="eps", truth_only=False)
        self.o_pload = tm.add("eps.p_load", unit="mW", desc="Total load power from battery bus (STUB)", group=G, entity="eps", truth_only=False)
        self.o_pnet = tm.add("eps.p_net", unit="mW", desc="Net battery power, + charging (STUB)", group=G, entity="eps", truth_only=False)
        self.o_soc = tm.add("eps.soc", unit="%", desc="Battery state of charge (STUB)", group=G, entity="battery", truth_only=False)
        self.o_vb = tm.add("eps.v_batt", unit="V", desc="Battery voltage (STUB)", group=G, entity="battery", truth_only=False)
        self.o_mppt = {k: tm.add(f"eps.mppt_{k}.p_out", unit="mW", desc="MPPT output power (STUB)",
                                 group=G, entity=f"mppt.{k}", truth_only=False) for k in PANELS}

    def configure(self):
        self.soc0 = self.p("battery.soc_init")
        self.v_nom = self.p("battery.v_nom")

    def reset(self):
        v = self.ctx.tm.v
        v[self.o_soc] = self.soc0
        v[self.o_vb] = self.v_nom

    def step(self, t, dt):
        pass


class ThermalStub(SimModule):
    """~14-node lumped thermal network (Phase 3)."""
    name = "thermal"
    rate = 5.0
    order = 60
    params_used = ("sc.t_init",)

    def declare(self, tm):
        G = "thermal"
        self.o_tb = tm.add("thermal.t_batt", unit="degC", desc="Battery temperature (STUB)", group=G, entity="battery", truth_only=False)
        self.o_tbody = tm.add("thermal.t_body", unit="degC", desc="Body structure temperature (STUB)", group=G, entity="sc", truth_only=False)
        self.o_heat = tm.add("thermal.heater_on", unit="-", desc="Battery heater state (STUB)", group=G, entity="battery", kind="bool", truth_only=False)

    def configure(self):
        self.t0 = self.p("sc.t_init")

    def reset(self):
        v = self.ctx.tm.v
        v[self.o_tb] = self.t0
        v[self.o_tbody] = self.t0


class CommsStub(SimModule):
    """Link budget, pass-gated commands, downlink queue (Phase 4)."""
    name = "comms"
    rate = 1.0
    order = 70
    params_used = ("radio.*",)

    def declare(self, tm):
        G = "comms"
        self.o_snr = tm.add("comms.snr", unit="dB", desc="Downlink SNR at ground (STUB)", group=G, entity="radio")
        self.o_margin = tm.add("comms.margin", unit="dB", desc="Link margin (STUB)", group=G, entity="radio")
        self.o_sf = tm.add("comms.sf", unit="-", desc="Active LoRa spreading factor (STUB)", group=G, entity="radio", truth_only=False)

    def configure(self):
        self.sf = self.p("radio.sf")

    def reset(self):
        self.ctx.tm.v[self.o_sf] = self.sf


class AdcsStub(SimModule):
    """ADCS controller: sensors, B-dot / pointing, magnetorquers (Phase 2/3).
    The kinematic attitude module (modules/attitude.py) stands in for the
    dynamics until then."""
    name = "adcs"
    rate = 1.0
    order = 35
    params_used = ("adcs.*",)

    def declare(self, tm):
        G = "adcs"
        self.o_mode = tm.add("adcs.mode", unit="-", desc="ADCS mode (STUB)", group=G, entity="adcs",
                             kind="enum", enum=["off", "detumble", "pointing"], truth_only=False)
        self.o_m = tm.add("adcs.mtq_dipole", unit="A*m^2", size=3, desc="Commanded magnetorquer dipole (STUB)",
                          group=G, entity="adcs", labels=["x", "y", "z"], truth_only=False)
