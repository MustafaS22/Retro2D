/** Global tunables for the city layout and camera. World units ~ metres. */
export const BLOCKS = 7;           // city is BLOCKS x BLOCKS blocks
export const P = 46;               // block pitch (road centre to road centre)
export const ROAD_W = 12;
export const HALF_ROAD = ROAD_W / 2;
export const SIDEWALK = 3;
export const LANE_OFF = 2.7;       // lane centre offset from road centre line
export const PARK_OFF = 4.95;      // parked-car offset
export const CURB_H = 0.4;
export const WORLD = BLOCKS * P;
export const NODES = BLOCKS + 1;   // intersections per axis
export const WALL_PAD = 20;        // invisible/visible wall beyond outer roads
export const CORNER = 8;           // pedestrian corner offset from intersection centre

/** World units per render pixel at default zoom (sprites are authored for 1:1 here). */
export const NOMINAL_PX = 0.1;
export const CAM_YAW = 0.42;
export const CAM_PITCH = 0.95;     // radians above horizon
/** phones / low-core devices get smaller entity budgets (traffic, parked cars, pedestrians) */
export const LOW_END = typeof matchMedia !== 'undefined' && (matchMedia('(pointer:coarse)').matches || (navigator.hardwareConcurrency || 8) <= 4);
export const ZOOM_LEVELS = [0.9, 1.15, 1.6];
