// phase 25: SpaceCoffee-1 pictogram shared by the Orbit view marker and the left-bar SatIcon.
/** 32 x 32 drawing (after the team's sketch): square body, two wings rising at 45 degrees from its top
 *  corners, the tape antenna as a long horizontal line through the middle, the camera lens below it */
export const SAT_ICON_PATHS: { d: string; fill?: boolean; w?: number }[] = [
  { d: "M11 12 H21 V22 H11 Z", w: 1.9 },                                         // body
  { d: "M11 12 L5 6", w: 1.9 },                                                   // wing, up-left at 45 deg
  { d: "M21 12 L27 6", w: 1.9 },                                                  // wing, up-right at 45 deg
  { d: "M2.5 17 H29.5", w: 1.4 },                                                 // tape antenna
  { d: "M18 19.8 A2 2 0 1 1 14 19.8 A2 2 0 1 1 18 19.8 Z", fill: true },               // lens
];
