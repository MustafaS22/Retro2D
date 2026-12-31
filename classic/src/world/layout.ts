import { BLOCKS, NODES } from '../config';

/**
 * Island layout (row = block z, col = block x). A coastal state in miniature: farmland and a port in the
 * north, a swamp on the west coast, a downtown core, beaches on the east coast, a southern spit and a chain
 * of keys reached by long bridges.
 *   . sea   D downtown   C commercial   H houses   T trailer park   G gas   P park   S stunt yard
 *   L lot   M marina   B beach   W swamp   F farm   X port   K key (island houses)
 */
export const MAP = [
  '..FFFF..XX..',
  '.FFFFHM.XXX.',
  'WWFFHHCDDXB.',
  'WWWHHCDDDDB.',
  'WWHTHCDDDGB.',
  'WWHHHCPDDHB.',
  '.WWTHHCLHHB.',
  '..WHHHHSHHB.',
  '...HHHHHBMB.',
  '....KHH.....',
  '.K..K.K..K..',
  '............',
];

export const enum Blk {
  Buildings = 0,
  Park = 1,
  Stunt = 2,
  Lot = 3,
  Houses = 4,
  Trailer = 5,
  Commercial = 6,
  Gas = 7,
  Marina = 8,
  Beach = 9,
  Swamp = 10,
  Farm = 11,
  Port = 12,
  Key = 13,
  Sea = 14,
}

const CODE: Record<string, number> = { D: 0, P: 1, S: 2, L: 3, H: 4, T: 5, C: 6, G: 7, M: 8, B: 9, W: 10, F: 11, X: 12, K: 13, '.': 14 };

export const blockGrid: Blk[] = new Array(BLOCKS * BLOCKS);
for (let j = 0; j < BLOCKS; j++) for (let i = 0; i < BLOCKS; i++) blockGrid[j * BLOCKS + i] = CODE[MAP[j][i]] as Blk;

export function isLand(bi: number, bj: number): boolean {
  return bi >= 0 && bj >= 0 && bi < BLOCKS && bj < BLOCKS && blockGrid[bj * BLOCKS + bi] !== Blk.Sea;
}

/** causeways: horizontal edges (i,j)->(i+1,j) and vertical edges (i,j)->(i,j+1) that cross open water */
const BRIDGE_H: [number, number][] = [[7, 1]];
for (let i = 1; i <= 9; i++) BRIDGE_H.push([i, 10]);
const BRIDGE_V: [number, number][] = [];

const bridgeH = new Set(BRIDGE_H.map(([i, j]) => j * NODES + i));
const bridgeV = new Set(BRIDGE_V.map(([i, j]) => j * NODES + i));

/** road edge between node (i,j) and (i+1,j) */
export function edgeH(i: number, j: number): boolean {
  if (i < 0 || i >= BLOCKS || j < 0 || j >= NODES) return false;
  return isLand(i, j - 1) || isLand(i, j) || bridgeH.has(j * NODES + i);
}
/** road edge between node (i,j) and (i,j+1) */
export function edgeV(i: number, j: number): boolean {
  if (j < 0 || j >= BLOCKS || i < 0 || i >= NODES) return false;
  return isLand(i - 1, j) || isLand(i, j) || bridgeV.has(j * NODES + i);
}
export function isBridgeH(i: number, j: number): boolean {
  return bridgeH.has(j * NODES + i) && !isLand(i, j - 1) && !isLand(i, j);
}

/** is there a road from node (a,b) to the neighbouring node (c,d)? */
export function linked(a: number, b: number, c: number, d: number): boolean {
  if (a < 0 || b < 0 || c < 0 || d < 0 || a >= NODES || c >= NODES || b >= NODES || d >= NODES) return false;
  if (b === d) return Math.abs(a - c) === 1 && edgeH(Math.min(a, c), b);
  if (a === c) return Math.abs(b - d) === 1 && edgeV(a, Math.min(b, d));
  return false;
}

export function nodeDeg(i: number, j: number): number {
  return (linked(i, j, i - 1, j) ? 1 : 0) + (linked(i, j, i + 1, j) ? 1 : 0) + (linked(i, j, i, j - 1) ? 1 : 0) + (linked(i, j, i, j + 1) ? 1 : 0);
}
export function nodeOk(i: number, j: number): boolean {
  return nodeDeg(i, j) > 0;
}
