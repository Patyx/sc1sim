// Phase 14: South Atlantic Anomaly, a smooth ellipse in latitude / longitude (approximate,
// for display: the region at ~500 km where the inner radiation belt dips lowest).
export const SAA = { lat0: -27, lon0: -45, sLat: 14, sLon: 38 };   // degrees

/** 0..1 "intensity" of the SAA at a geodetic lat / lon (degrees); >= 0.5 counts as inside. */
export function saaLevel(latDeg: number, lonDeg: number): number {
  let dl = lonDeg - SAA.lon0;
  dl = ((dl + 540) % 360) - 180;
  const a = (latDeg - SAA.lat0) / SAA.sLat, b = dl / SAA.sLon;
  return Math.exp(-(a * a + b * b));
}
