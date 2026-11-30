"""Module registry. To add a module: write a SimModule subclass and append it
here (order of this list does not matter; ``order`` attributes do)."""
from .adcs import AdcsModule
from .alarms import AlarmModule
from .attitude_dynamics import AttitudeDynamics
from .comms import CommsModule
from .environment import EnvironmentModule
from .eps import EpsModule
from .faults import FaultsModule
from .groundstation import GroundStationModule
from .illum import IllumModule
from .magfield import MagFieldModule
from .ops import OpsModule
from .orbit import OrbitModule
from .rotator import RotatorModule
from .thermal import ThermalModule

DEFAULT_MODULES = [
    OrbitModule,
    EnvironmentModule,
    GroundStationModule,
    MagFieldModule,
    AdcsModule,
    AttitudeDynamics,
    IllumModule,
    EpsModule,
    ThermalModule,
    RotatorModule,      # phase 20: ground rotator at 5 Hz
    CommsModule,
    OpsModule,          # phase 3 ops
    AlarmModule,
    FaultsModule,       # phase 11 fault injection (order 1)
]
