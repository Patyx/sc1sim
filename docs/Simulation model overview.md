# SpaceCoffee-1 Mission Simulator: what the model includes

Nov 26, 2026 · Online version: https://claude.ai/artifact/8rSQ1cGjRRQfoNY8PZLx2B

## Overview

The SpaceCoffee-1 Mission Simulator models a 1P PocketQube (0.25 kg, 55 mm cube with two deployable solar wings) in a 525 km sun-synchronous orbit, operated from the ground station in Gliwice. It is a physics model first: the orbit, attitude, power, heat and radio link are computed from first principles every simulated second, and everything you see in the interface is read from that state.

What it offers at a glance:

- **A live mission** from launch to operations: pre-deploy wait, burn-wire deployment, detumbling, attitude modes, passes, imaging and thruster burns.
- **Time control** from paused to 10 000x real time, with skip-to-next-pass and saves you can resume.
- **Four 3D views** (Orbit, Satellite, Ground, Camera) plus pages for parameters, research runs, the ADCS bench, power and pass reports.
- **Every parameter editable live**, grouped per part of the satellite, with its description, limits and default; changes can be saved back into the configuration.
- **Truth versus ground knowledge**: the simulator knows the true state; the ground only sees telemetry, and the on-board estimator only sees its sensors.
- **Fault injection** (stuck magnetorquers, dead sensors, silent radio, degraded panels and more) to rehearse anomalies.

The model is split into modules (orbit, environment, magnetic field, illumination, attitude, ADCS, power, thermal, communications, ground station, operations, faults, alarms), each owning its own physics and parameters. They share one telemetry table, so every quantity can be charted, logged or used by another module.

**About the assumed values.** About 316 parameters are marked ASSUMED in the configuration: values taken from datasheets, similar missions or engineering judgement where the flight hardware has not been measured yet (for example thermal masses and contact conductances, cell efficiency, the thruster's impulse bit, radio losses). The team will replace them with measurements of the real hardware as it is built and tested, and each replacement makes the model more accurate. The structure of the model does not change when a value is refined.

## Time and the simulation engine

The simulation advances on a fixed tick of 0.1 s, and each module steps at its own whole-number period on that grid. A seeded random generator makes runs repeatable: the same seed and the same commands give the same mission.

| Module | Step | Why |
| --- | --- | --- |
| Attitude dynamics | 0.1 s | fast rotation, magnetorquer on/off windows |
| ADCS estimator | 0.2 s (5 Hz, adjustable) | sensor fusion rate of the flight software |
| ADCS controller | 1 s | control loop period |
| Orbit, environment, field, power, radio, operations | 1 s | slow compared with their physics |
| Thermal | 5 s | thermal time constants are minutes |

- **Time warp** runs the same physics faster, from paused up to 10 000x. Above a set warp, and while skipping ahead, the base tick becomes 1 s; the attitude is then integrated in 1 s steps, which a flag in the top bar shows.
- **Skip to AOS** jumps to a few minutes before the next pass, running the full model in between (nothing is fast-forwarded analytically).
- **Prediction**: an ephemeris table propagates the orbit 24 h ahead with the same force model at a 20 s step. Passes, the orbit path and the day/night bar come from it, and it is recomputed when the orbit changes (a thruster burn, a parameter edit).
- **Saves** store the complete state. A save carries a fingerprint of the model layout, so one written by a different version is refused instead of loading into a mismatched state.

**Not considered:** relativistic or leap-second effects beyond UTC bookkeeping; variable-step integration (accuracy is set by the fixed steps); the coarse step's attitude detail at high warp (approximate by design); real-time guarantees (at very high warp the achieved speed depends on the computer).

## Orbit and space environment

The orbit is integrated numerically (RK4, 1 s) from Newton's gravity plus Earth's oblateness (J2) and atmospheric drag, starting from a circular sun-synchronous orbit at 525 km with a local time of ascending node of 10:30. J2 makes the orbit plane precess about 1° per day, which is exactly what keeps a sun-synchronous orbit aligned with the Sun; the model reproduces this rather than assuming it.

- **Drag** uses a piecewise exponential atmosphere (Vallado's table, 0 to 1000 km) and a ballistic coefficient of 19 kg/m². At 525 km this gives roughly 110 m of altitude loss per day, faster as the orbit sinks. A density multiplier stands in for solar activity.
- **Thruster burns** add their velocity change to the integrated state, so they raise or lower the orbit depending on where the satellite points.
- **The Sun** comes from the Astronomical Almanac low-precision formula (about 0.01°), including the Earth–Sun distance, which sets the solar flux at the satellite.
- **Eclipses** use a conical shadow of a spherical Earth with the Sun's finite disc, so sunlit, penumbra and umbra are distinct and the sunlight fades over a few seconds at each crossing.
- **Beta angle** (Sun above the orbit plane) and the local solar time below the satellite are computed continuously; together they set how long the eclipses are.
- **Magnetic field**: IGRF-14 spherical harmonics up to degree 8, with secular variation between 2025 and 2030 (or a tilted dipole as a simpler option). This is the field the magnetometer measures and the magnetorquers push against.
- **Earth rotation** uses Greenwich sidereal time to move between the inertial and Earth-fixed frames (ground track, ground station, field model).
- **South Atlantic Anomaly** is drawn as an approximate outline at about 500 km, as a visual aid.

The equations of motion, with r the position, r its length, z its polar component, R⊕ the Earth's equatorial radius and μ its gravitational parameter:

$$
\ddot{\mathbf r} = -\frac{\mu}{r^3}\mathbf r + \mathbf a_{J_2} + \mathbf a_{\mathrm{drag}}
$$

$$
\mathbf a_{J_2} = \frac{3}{2}\frac{J_2 \mu R_\oplus^2}{r^5}\begin{pmatrix} x\,(5z^2/r^2 - 1) \\ y\,(5z^2/r^2 - 1) \\ z\,(5z^2/r^2 - 3)\end{pmatrix}
$$

Drag acts against the velocity relative to the co-rotating atmosphere, with B the ballistic coefficient m / (C_D A) and each table band defined by a base density ρ₀, base altitude h₀ and scale height H:

$$
\mathbf a_{\mathrm{drag}} = -\frac{1}{2}\,\frac{\rho(h)}{B}\,|\mathbf v_{\mathrm{rel}}|\,\mathbf v_{\mathrm{rel}}, \qquad \mathbf v_{\mathrm{rel}} = \mathbf v - \boldsymbol\omega_\oplus \times \mathbf r, \qquad \rho(h) = \rho_0\, e^{-(h-h_0)/H}
$$

For a near-circular orbit this gives the decay rate of the semi-major axis a, and J2 gives the drift of the orbit plane (n = mean motion, i = inclination), which a sun-synchronous orbit tunes to +0.9856° per day:

$$
\frac{da}{dt} \approx -\frac{\rho}{B}\sqrt{\mu a}, \qquad \dot\Omega = -\frac{3}{2}\, n\, J_2 \left(\frac{R_\oplus}{a}\right)^2 \cos i
$$

The visible part of the Sun follows from the overlap of two discs seen from the satellite: the Sun (apparent radius a_s) and the Earth (apparent radius b), separated by angle c. It is fully sunlit when c ≥ a_s + b, in umbra when c ≤ b − a_s, and in penumbra in between, where the visible fraction is one minus the overlap area divided by πa_s².

**Not considered:** higher-order gravity terms (J3 and beyond), Moon and Sun gravity, solar radiation pressure on the orbit; a time-varying atmosphere (day/night bulge, solar flux F10.7, geomagnetic storms, NRLMSISE-style models) and attitude-dependent drag area; precession, nutation and polar motion in the frame transformations; the field's external (magnetospheric) part and storm-time disturbances; radiation dose or single-event upsets in the SAA (it is not modelled as a hazard).

## Attitude dynamics and ADCS

The satellite rotates as a rigid body under Euler's equations with its full inertia tensor, integrated every 0.1 s; the inertia switches between stowed and deployed wings while conserving angular momentum. The only actuators are three magnetorquers, so the ADCS can only produce torque perpendicular to the Earth's magnetic field, and the model makes that limit visible.

$$
I \dot{\omega} = \tau - \omega \times (I \omega), \qquad \tau_{\mathrm{mtq}} = m \times B
$$

**Torques acting on the body**

- Magnetorquers: up to 0.05 A·m² per axis, on for 80 % of each 1 s control period so the magnetometer can read the field undisturbed in the remaining 20 %.
- Gravity gradient from the inertia tensor and the orbit radius.
- Residual magnetic dipole of the electronics, partly compensated by the controller.
- Aerodynamic torque from drag acting at an offset centre of pressure.
- An optional constant disturbance torque for what-if studies.

**Sensors** (sampled from the true state, then corrupted)

- Magnetometer: white noise, hard-iron bias (fixed and random), scale-factor error, misalignment and quantisation.
- Gyroscope: white noise and a bias drawn at mission start.
- Coarse sun sensors: photodiodes on configurable faces (cosine response, noise, a validity threshold); in eclipse they see nothing.

**Attitude knowledge**

A multiplicative extended Kalman filter (MEKF) estimates attitude and gyro bias at 5 Hz. Gyro propagation runs every step, the magnetometer always corrects, and each lit photodiode adds a scalar correction, so even one lit face helps. It starts from a TRIAD solution at the first sun fix. Its status (gyro-only, mag+gyro, sun-aided) and its error against the truth are shown live; a simpler option replaces it with the truth plus a random knowledge error.

**Control modes**

- Detumble: B-dot, which brakes rotation using only the changing magnetometer reading, until the rate stays below 0.5°/s.
- Level hold, prograde, retrograde: a PD controller on the attitude error against a target that turns with the orbit (camera tilted 60° from nadir; or +Z along or against the velocity, for thrusting).
- Manual: fixed per-axis dipoles, or a rate-hold (SAS) driven from the keyboard.
- The commanded torque is mapped onto the magnetorquers with m = B × τ / |B|² and scaled to the limit. The deadzone indicator shows how much of the needed rotation the field allows right now.

**The equations in more detail**

Attitude kinematics, with q the body-to-inertial quaternion and ⊗ the quaternion product:

$$
\dot q = \tfrac{1}{2}\, q \otimes \begin{pmatrix} 0 \\ \boldsymbol\omega \end{pmatrix}
$$

Disturbance torques: gravity gradient (û = unit vector to the Earth's centre in the body frame), aerodynamic drag acting at the centre-of-pressure offset r_cp, and the residual dipole m_res:

$$
\boldsymbol\tau_{gg} = \frac{3\mu}{r^3}\, \hat{\mathbf u} \times (I\, \hat{\mathbf u}), \qquad \boldsymbol\tau_{\mathrm{aero}} = \mathbf r_{cp} \times \mathbf F_{\mathrm{drag}}, \qquad \boldsymbol\tau_{\mathrm{res}} = \mathbf m_{\mathrm{res}} \times \mathbf B
$$

Magnetometer reading: the true field through a scale-factor matrix S and a misalignment rotation R_mis, plus bias b, noise n, then quantised:

$$
\mathbf B_{\mathrm{meas}} = (I_3 + S)\, R_{\mathrm{mis}}\, \mathbf B + \mathbf b + \mathbf n
$$

B-dot detumbling uses the rotation across the field (Ī = mean principal inertia, τ_b = damping time constant):

$$
\mathbf m = \frac{\bar I}{\tau_b}\, \frac{\boldsymbol\omega \times \mathbf B}{|\mathbf B|^2}
$$

The hold modes use a PD law on the attitude error e and the rate error ω_e, tuned by a natural period T and damping ratio ζ. The torque is then allocated to the magnetorquers, which removes any component along B:

$$
\boldsymbol\tau = -K_p\, \mathbf e - K_d\, \boldsymbol\omega_e, \quad K_p = \bar I \omega_n^2,\ K_d = 2\zeta \bar I \omega_n,\ \omega_n = \frac{2\pi}{T}, \qquad \mathbf m = \frac{\mathbf B \times \boldsymbol\tau}{|\mathbf B|^2}
$$

The MEKF propagates the attitude with the bias-corrected gyro and keeps a small-angle error state δθ with the gyro bias. Each measured direction (the field, or one photodiode) corrects both through the Kalman gain:

$$
\boldsymbol\omega = \boldsymbol\omega_{\mathrm{gyro}} - \hat{\mathbf b}_g, \qquad K = P H^{\mathsf T} (H P H^{\mathsf T} + R)^{-1}, \qquad \begin{pmatrix} \delta\boldsymbol\theta \\ \delta \mathbf b_g \end{pmatrix} = K\, (\mathbf z - \hat{\mathbf z})
$$

**Not considered:** reaction wheels or other actuators (none on board); flexible wings, fuel slosh and structural vibration; solar radiation pressure torque; magnetorquer hysteresis, saturation dynamics and coupling with the magnetometer beyond the on/off window; sensor temperature drift, Earth albedo on the sun sensors and gyro scale-factor errors; computation delays and flight-code timing beyond the fixed estimator and controller rates.

## Power

Power is an energy balance computed every second and closed exactly: everything the cells deliver ends up in the loads, in conversion losses, in battery losses or in the battery's stored energy, and every loss becomes heat in the thermal model. The test suite checks this closure.

**Illumination**

- Each external surface (six faces, both sides of both wings, and the radio plate) gets its own Sun incidence angle and lit fraction.
- Self-shadowing by the body, the wings and the plate comes from a lookup table built over all Sun directions for the current geometry, so deploying the wings changes which cells see the Sun.
- Earth albedo light uses each surface's view factor to the Earth and the Sun's elevation below the satellite.

**Solar cells and MPPTs**

- Cell power = (direct Sun + albedo) × cell area × efficiency, with 25 % efficiency at 25 °C falling 0.25 % per kelvin, using each panel's own temperature from the thermal model.
- Five MPPTs, each serving its own surfaces, each losing 10 % (the project's rule for every conversion point).
- A disabled panel, a dead MPPT or a degraded panel can be set to rehearse failures.

**Battery**

- 1600 mAh lithium-ion cell tracked as stored energy, with an open-circuit voltage curve for the displayed voltage.
- Charge accepted up to 3 W; none when full or below 0 °C. Power the battery cannot take is left in the cells, as heat in the panels.
- Charge and discharge losses and self-discharge (2 % per month) heat the battery.
- Below 5 % charge every load is disconnected until the charge recovers.

**Loads**

OBC, housekeeping, ADCS (proportional to the torquer dipole), radio (receive, transmit and beacon duty), camera, thruster charging, battery heater, OBC heater and the burn wires each draw their own power through their converters. The Systems list shows each one's power now and its energy over the last orbit, beside the orbit's energy budget and usage.

**The equations in more detail**

Power available from the cells of surface s: S is the solar flux, f_sun the visible fraction of the Sun, i_s the cosine of incidence times the lit fraction, a the albedo, cos z the Sun's elevation factor below the satellite and F_s the surface's view factor to the Earth:

$$
P_s = \left(S f_{\mathrm{sun}}\, i_s + a\, S \cos z\, F_s\right) A_{\mathrm{cell},s}\, \eta(T_s), \qquad \eta(T) = \eta_0 \left[1 + k_T (T - T_{\mathrm{ref}})\right]
$$

Each MPPT k sums its surfaces and passes on 90 %; each load draws its demand through n conversion stages:

$$
P_{\mathrm{out},k} = \eta_{\mathrm{mppt}} \sum_{s \in k} P_s, \qquad P_{\mathrm{batt\,side}} = \frac{P_{\mathrm{load}}}{\eta_{\mathrm{conv}}^{\,n}}
$$

The battery's stored energy E follows the surplus, capped at the maximum charge power, with charge and discharge efficiencies and self-discharge λ:

$$
\frac{dE}{dt} = \begin{cases} \eta_{c} \min(P_{\mathrm{in}} - P_{\mathrm{loads}},\ P_{c,\max}) - \lambda E & \text{surplus} \\ -\dfrac{P_{\mathrm{loads}} - P_{\mathrm{in}}}{\eta_{d}} - \lambda E & \text{deficit} \end{cases}
$$

The energy closure checked by the tests, over any interval:

$$
\int P_{\mathrm{solar}}\, dt = \int \left(P_{\mathrm{delivered}} + P_{\mathrm{conv\,loss}} + P_{\mathrm{batt\,loss}}\right) dt + \Delta E
$$

The orbit figures in the Systems list are running integrals over one period T: each row's energy, the budget (orbit-average available generation × T) and the usage (orbit-average consumption × T):

$$
E_{\mathrm{orbit}} = \int_{t-T}^{t} P(\tau)\, d\tau
$$

**Not considered:** a full electrical circuit (bus voltage, currents, I–V curves, MPPT tracking dynamics); battery ageing, capacity fade, internal resistance and rate-dependent capacity; cell degradation from radiation and UV over the mission; partial shading within one string beyond the lit fraction; spectral effects and the albedo's colour; transients such as inrush currents.

## Thermal

Temperatures come from a lumped-node network: 15 nodes, each with its own heat capacity, joined by conduction and radiation links and integrated implicitly every 5 s. The heat it receives is the exact energy the power model hands over, so electrical and thermal bookkeeping always agree.

**Nodes:** six faces, two wings, the antenna tape, and inside the cube the battery, OBC, radio, camera, thruster and frame.

**Heat in**

- Direct Sun, Earth albedo (30 %) and Earth infrared on every external surface, using each surface's absorptivity, its lit fraction and its view factor to the Earth.
- Sunlight turned into electricity leaves the panel; sunlight the battery could not use stays as heat.
- Every load dissipates where it sits (the radio's transmitted RF power leaves the satellite), plus conversion and battery losses.
- The battery heater (500 mW, thermostat) and the OBC heating resistor (500 mW; thermostat, or burning surplus power when the battery is full).

**Heat out and between nodes**

- Radiation to space from each external surface, with separate emissivities for the cells and the bare finish.
- Conduction through contact conductances: faces to the frame, wings through their hinges, internal parts to the frame, the antenna tape to its face.
- Internal radiation between each face's inner side and the internal parts, using the full σε(Tᵢ⁴ − Tⱼ⁴) law with conductances recomputed every step.

$$
C_i \frac{dT_i}{dt} = Q_i + \sum_j G_{ij} (T_j - T_i) + \sum_j \sigma \varepsilon_{ij} A_{ij} (T_j^4 - T_i^4) - \sigma \varepsilon_i A_i T_i^4
$$

Operating limits per node (and the battery's narrower charging range) drive the colours, WARN states and alarms.

**The equations in more detail**

Heat absorbed by an external surface s (absorptivity α_s, IR emissivity ε_s, area A_s, Earth infrared flux q_IR), using the same illumination terms as the power model; the electrical power taken from its cells is subtracted:

$$
q_s = \left(S f_{\mathrm{sun}} i_s + a S \cos z\, F_s\right) \alpha_s A_s + q_{IR}\, \varepsilon_s A_s F_s - P_s
$$

The internal radiation link between nodes i and j is written as a conductance recomputed from the current temperatures, which makes it exactly σεA(Tᵢ⁴ − Tⱼ⁴):

$$
g_{ij} = \sigma \varepsilon_{\mathrm{eff}} A \left(T_i^2 + T_j^2\right)(T_i + T_j), \qquad g_{ij}(T_i - T_j) = \sigma \varepsilon_{\mathrm{eff}} A \left(T_i^4 - T_j^4\right)
$$

Each 5 s step solves the whole network at once (implicit Euler), with C the heat capacities, L the conduction and radiation conductance matrix, k_i = σε_iA_i the radiation to space linearised about the current temperature, and Q the heat inputs over the step:

$$
\left(\frac{C}{\Delta t} + L + \mathrm{diag}(4 k_i T_i^3)\right) T^{n+1} = \frac{C}{\Delta t} T^n + Q + 3 k_i (T_i^n)^4 + k_i T_{\mathrm{space}}^4
$$

**Not considered:** temperature gradients inside a node (each part is one temperature); thermal properties that change with temperature; radiation between external surfaces of the satellite (wing to body); Earth IR and albedo that vary with latitude, clouds and season (fixed means are used); heat from the thruster's plasma; ageing of coatings.

## Communications and ground station

The 435 MHz LoRa link is computed term by term in both directions every second, from transmit power to the margin above the receiver's sensitivity, using the true geometry between the satellite and Gliwice. Whether a packet arrives depends on that margin, so attitude, range and the ionosphere decide how much data comes down in a pass.

**Link budget chain:** transmit power, feed loss, transmit antenna gain, pointing loss, polarisation loss, free-space path loss, atmospheric loss, ionospheric absorption, scintillation, receive gain, receive pointing and feed losses. The receiver's noise comes from a cascade of its stages (Friis) and the antenna noise temperature, and the margin is checked against the LoRa sensitivity for the active spreading factor.

- **Antennas:** the satellite's tape dipole has a live dipole pattern (its gain toward the ground changes as the satellite turns); the ground Yagi has a beam and pointing loss.
- **Elevation-dependent losses:** atmospheric loss and scintillation grow toward the horizon.
- **Ionosphere:** a diurnal vertical electron content model, mapped to the slant path, gives Faraday rotation of the wave's polarisation (from the IGRF field along the line of sight) and absorption. Faraday rotation is tracked from 3 minutes before each pass.
- **Polarisation:** the angle between the dipole and the ground antenna plus Faraday rotation sets the loss; the ground can use one linear antenna, two crossed ones (better branch) or circular.
- **Spreading factor:** SF7 to SF12, fixed or chosen automatically from the margin, trading data rate for sensitivity.
- **Packets:** data goes down in LoRa packets back to back while the link is up. Within each packet the attitude-dependent terms are re-evaluated, the packet is lost with the error rate of its worst moment (seeded, so repeatable), and lost fragments are resent. Logs, thumbnails and full images share a downlink queue.
- **Ground station:** pass prediction (minimum elevation 5°), azimuth, elevation, range and Doppler, and a rotator that pre-positions before AOS and tracks with limited slew speed, so fast overhead passes show pointing error.

**The equations in more detail**

Received power and margin (all in dB), with d the range, f = 435 MHz and SNR_req the LoRa demodulation threshold of the active spreading factor:

$$
P_{rx} = P_{tx} - L_{\mathrm{feed}} + G_{tx} - L_{\mathrm{point}} - L_{\mathrm{pol}} - L_{\mathrm{fs}} - L_{\mathrm{atm}} - L_{\mathrm{iono}} - L_{\mathrm{scint}} + G_{rx} - \dots, \qquad L_{\mathrm{fs}} = 20\log_{10}\frac{4\pi d f}{c}
$$

$$
N = k_B T_{\mathrm{sys}} B, \qquad T_{\mathrm{sys}} = \frac{T_{\mathrm{ant}}}{L} + \left(1 - \frac{1}{L}\right) T_0 + T_1 + \frac{T_2}{G_1} + \dots, \qquad M = P_{rx} - N - \mathrm{SNR_{req}}
$$

The satellite's half-wave dipole pattern (θ = angle from the dipole axis) and the ground Yagi's pointing loss (ε = pointing error, θ₃dB = beamwidth):

$$
G(\theta) = G_{\max}\left[\frac{\cos\left(\frac{\pi}{2}\cos\theta\right)}{\sin\theta}\right]^2, \qquad L_{\mathrm{point}} = 12\left(\frac{\varepsilon}{\theta_{3\mathrm{dB}}}\right)^2 \ \mathrm{dB}
$$

Faraday rotation Ω from the slant electron content (STEC) and the field component along the line of sight B∥; the polarisation loss follows from the total angle ψ between the arriving wave and the ground antenna, capped by the antenna's cross-polar isolation. Only the part of the electron column below the satellite (which flies near the ionosphere's peak) is counted:

$$
\Omega = K \frac{B_\parallel \,\mathrm{STEC}}{f^2}, \quad K = 2.36\times 10^4, \qquad \mathrm{STEC} = \frac{\mathrm{VTEC}}{\sqrt{1 - \left(\frac{R_\oplus \cos el}{R_\oplus + h}\right)^2}}, \qquad L_{\mathrm{pol}} = -20\log_{10}|\cos\psi|
$$

Packet loss from the margin (a steep logistic around 0 dB, w = margin range from 90 % to 10 % loss) and the LoRa raw bit rate (spreading factor SF, bandwidth B, coding rate CR):

$$
\mathrm{PER}(M) = \frac{1}{1 + e^{\,2\ln 9\, M / w}}, \qquad R_b = SF \cdot \frac{B}{2^{SF}} \cdot \frac{4}{4 + CR}
$$

**Not considered:** multipath and terrain or buildings at the ground site; interference from other users of the band; rain and cloud attenuation (negligible at 435 MHz); ionospheric storms and day-to-day variability beyond the diurnal model; Doppler effects on demodulation (negligible at 125 kHz bandwidth); LoRa protocol details such as collisions or full error-correction behaviour beyond the packet error curve; other ground stations.

## Camera and imaging

The camera (an IMX462 sensor, 1920 × 1080, behind a 6 mm f/1.8 lens on the +Z face) is modelled by what decides whether a picture is usable: what the boresight sees, how much light there is, and how far the scene moves during the exposure. The same check runs live in the camera status box and at the moment of every capture.

- **Target:** where the boresight meets the Earth, the Sun's elevation there, and whether the Sun is inside the field of view.
- **Exposure:** scene luminance from sunlight on a 30 % reflective ground (a dim floor at night). Auto exposure starts at ISO 100, lengthens the shutter up to 2 ms, then raises ISO up to 6400, then lengthens the shutter to 100 ms; manual mode uses fixed values. The result is shown as EV above or below a correct exposure.
- **Smear:** the angular rate of the scene across the sensor (orbital motion, Earth rotation and the satellite's own rotation) × shutter time ÷ pixel angle. Above 1 px the picture is flagged.
- **Operations:** a capture takes 1 s; processing takes 1 s (thumbnail) or 20 s (full image) at full OBC load and power. Images (15 kB or 300 kB) are stored in 125 MB of on-board memory, queued and downlinked packet by packet.
- **The picture itself** is rendered from the simulated 3D view along +Z, so what arrives on the ground matches where the satellite was pointing.

$$
\text{exposure ratio} = \frac{L \, S \, t}{N^2 K}, \qquad \text{smear} = \frac{\omega_\perp \, t}{p / f}
$$

In the formulas above, L is the scene luminance, S the ISO, t the shutter time, N the f-number, K = 12.5 the reflected-light meter constant (a ratio of 1 is a correct exposure, shown as 0 EV), ω⊥ the scene's angular rate across the boresight, p the pixel pitch and f the focal length. The luminance comes from the solar illuminance E☉ at the Sun's elevation el at the target and the ground reflectance ρ, with a dim floor at night:

$$
L = \max\left(\frac{E_\odot \sin(el)\, \rho}{\pi},\ L_{\mathrm{night}}\right), \qquad \mathrm{EV} = \log_2(\text{exposure ratio})
$$

Auto exposure first solves the shutter time at base ISO, then raises ISO once the shutter reaches its auto limit:

$$
t = \frac{N^2 K}{L\, S_{\min}} \le t_{AE}, \qquad S = \min\left(S_{\max},\ \frac{N^2 K}{L\, t_{AE}}\right)
$$

The scene rate is the line of sight's rotation (the ground point moving with the Earth, relative to the satellite) minus the satellite's own rotation, keeping the part across the boresight b̂ (û = unit vector to the target, ρ = range):

$$
\boldsymbol\omega_{\mathrm{los}} = \frac{\hat{\mathbf u} \times (\mathbf v_{\mathrm{ground}} - \mathbf v_{\mathrm{sat}})}{\rho}, \qquad \omega_\perp = \left| (\boldsymbol\omega_{\mathrm{los}} - \boldsymbol\omega_{\mathrm{body}}) - \left[(\boldsymbol\omega_{\mathrm{los}} - \boldsymbol\omega_{\mathrm{body}}) \cdot \hat{\mathbf b}\right] \hat{\mathbf b} \right|
$$

**Not considered:** optical quality (blur, distortion, vignetting, stray light); sensor noise, dynamic range and colour response; real cloud cover or terrain in the image beyond the 3D Earth texture; compression quality versus file size; the camera's own temperature effects.

## Propulsion

The vacuum arc thruster is modelled as discrete pulses, each adding a small velocity change along the satellite's +Z axis to the integrated orbit. Pointing therefore decides the effect: in prograde attitude each pulse raises the orbit by about 7 cm, in retrograde it lowers it, and in the default level-hold attitude it mostly reshapes the orbit without raising it.

- **Pulses:** 10 µN·s each at 1 Hz, giving 4·10⁻⁵ m/s per pulse for 0.25 kg. Total impulse, Δv and the remaining budget (1 N·s, about 4 m/s) are tracked.
- **Power:** the capacitor charges at 600 mW between pulses, drawn from the battery like any other load.
- **Control:** the thrusting mode runs commanded pulse counts; a manual override fires continuously or never. The attitude must be set separately (prograde or retrograde).
- **Effects:** pass predictions and the orbit path are recomputed every minute while firing. Against the modelled drag (about 110 m per day at 525 km), roughly 25 minutes of prograde firing per day holds altitude.

**The equations in more detail**

Each pulse kicks the velocity along the body +Z axis ẑ (impulse bit I_bit, mass m). For a near-circular orbit of radius a and speed v, the semi-major axis changes with the along-track component:

$$
\Delta \mathbf v = \frac{I_{\mathrm{bit}}}{m}\, \hat{\mathbf z}, \qquad \Delta a \approx \frac{2a}{v}\, \Delta v_{\mathrm{along}}
$$

With the default values (10 µN·s, 0.25 kg, a ≈ 6900 km, v ≈ 7.6 km/s) that is 4·10⁻⁵ m/s and about 7 cm per pulse when pointing prograde. The total budget gives the lifetime Δv:

$$
\Delta v_{\mathrm{total}} = \frac{I_{\mathrm{budget}}}{m} = \frac{1\ \mathrm{N\,s}}{0.25\ \mathrm{kg}} = 4\ \mathrm{m/s}
$$

**Not considered:** thrust torque from misalignment or an off-centre thrust axis; variation of the impulse bit (shot-to-shot scatter, ageing of the cathode, temperature); plume contamination of the cells or camera; the change of mass as propellant is consumed (mass stays constant); continuous-thrust orbit effects within a pulse (each pulse is an instant kick).

## Operations, on-board software and faults

The on-board software is modelled as a mode sequencer: each mode is a table of settings (OBC power state, radio mode, camera and thruster duty, ADCS mode), and transitions happen on events the satellite can see. The ground talks to it only through commands that must be uplinked during a pass.

**Mission sequence**

1. Pre-deploy wait: everything quiet for 15 minutes after ejection.
2. Deployment: burn wires heat for 2 s per attempt to release the wings and antenna, retrying until each releases (or a fault prevents it).
3. Detumble until the rate stays below 0.5°/s for 60 s.
4. Nominal operations, with automatic switches to the comms mode while Gliwice is in view and to safe mode below 20 % charge (back above 40 %).
5. Imaging and thrusting modes when commanded.

**Commands:** queued on the ground, sent when the uplink margin allows, then executed at once or at a set mission time. A pending, uplinked, executed or failed state is tracked for each. The OBC can run at full, reduced or sleep power; processing an image needs full power.

**Faults you can inject** (simulator side, invisible to the ground except through their effects):

- ADCS: magnetorquer stuck at zero, stuck on or reversed; magnetometer or gyro dropout or bias jump; sun sensors dead.
- Deployment: a wing or the antenna never releases.
- Power: a dead MPPT or a degraded panel.
- Radio: silent, reset, or transmit power degraded.
- Thermal: battery heater stuck on or off; battery thermistor offset.
- OBC: watchdog reboot, taking every system except the power system down for 20 s.

**Alarms:** each temperature, the charge and the link margin are checked against their limits (with a warning band) and logged as events; the satellite log and the simulator log are kept apart.

**Not considered:** the actual flight software, its scheduler, memory and bugs (the sequencer reproduces its intended behaviour); command authentication, telecommand framing and protocol overhead; on-board data corruption and single-event upsets; operator workload and pass planning beyond the prediction tools.

## Visualisation

The 3D views draw the simulated state; they do not feed back into the physics, except the camera view, which is also the picture an image capture stores.

- **Driven by the model:** satellite position and attitude, Sun direction, eclipse shadow and penumbra colour, ground track, next pass and camera footprint, magnetic field lines, link line coloured by margin, part temperatures and power as overlays, magnetorquer and rate arcs, the navball, the estimator's belief (ghost), thruster pulses.
- **Illustrative only:** stars, the Moon, auroras (driven by a Kp setting, not by data), cloud texture and drift, lens flare and plume particles, the South Atlantic Anomaly outline. They make the scene readable and do not influence any number.

**Not considered:** a photorealistic or physically correct rendering of the Earth and the satellite; the views are for understanding the state, not for measuring from.
