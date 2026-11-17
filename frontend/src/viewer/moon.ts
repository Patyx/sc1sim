// Phase 7: the Moon. Low-precision analytic ephemeris (Astronomical Almanac,
// ~0.3 deg) in the J2000-like ECI frame, and a sphere with phase lighting from
// the Sun direction.
import * as THREE from "three";

const D = Math.PI / 180;
const sd = (x: number) => Math.sin(x * D), cd = (x: number) => Math.cos(x * D);

/** Moon position, ECI km, t = seconds since J2000. */
export function moonEci(t: number): THREE.Vector3 {
  const T = t / 86400 / 36525;
  const L = 218.32 + 481267.881 * T + 6.29 * sd(135.0 + 477198.87 * T) - 1.27 * sd(259.3 - 413335.36 * T)
    + 0.66 * sd(235.7 + 890534.22 * T) + 0.21 * sd(269.9 + 954397.74 * T) - 0.19 * sd(357.5 + 35999.05 * T)
    - 0.11 * sd(186.5 + 966404.03 * T);
  const B = 5.13 * sd(93.3 + 483202.02 * T) + 0.28 * sd(228.2 + 960400.89 * T) - 0.28 * sd(318.3 + 6003.15 * T)
    - 0.17 * sd(217.6 - 407332.21 * T);
  const P = 0.9508 + 0.0518 * cd(135.0 + 477198.87 * T) + 0.0095 * cd(259.3 - 413335.36 * T)
    + 0.0078 * cd(235.7 + 890534.22 * T) + 0.0028 * cd(269.9 + 954397.74 * T);
  const r = 6378.137 / sd(P);
  const l = cd(B) * cd(L), m = cd(B) * sd(L), n = sd(B);
  const e = 23.439 * D;
  return new THREE.Vector3(l, Math.cos(e) * m - Math.sin(e) * n, Math.sin(e) * m + Math.cos(e) * n).multiplyScalar(r);
}

export const MOON_R_KM = 1737.4;

export function makeMoon(radius: number): { mesh: THREE.Mesh; setSun(d: THREE.Vector3): void } {
  const sun = { value: new THREE.Vector3(1, 0, 0) };
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 24), new THREE.ShaderMaterial({
    uniforms: { sunDir: sun },
    vertexShader: `varying vec3 vN; void main(){ vN = normalize((modelMatrix*vec4(normal,0.0)).xyz); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);} `,
    fragmentShader: `uniform vec3 sunDir; varying vec3 vN; void main(){ float d = max(dot(normalize(vN), normalize(sunDir)), 0.0);
      vec3 c = vec3(0.78, 0.76, 0.72) * (0.03 + 1.1 * d); gl_FragColor = vec4(c, 1.0);} `,
  }));
  return { mesh, setSun: (d) => sun.value.copy(d).normalize() };
}
