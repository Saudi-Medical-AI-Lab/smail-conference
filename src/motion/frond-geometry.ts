/**
 * Geometry for the hero art. The SMAIL mark is a palm on a DNA helix: the left fronds are pixels, the right fronds
 * are smooth. Here the same frond shapes are drawn twice, as smooth outlines on the right and as the grid cells
 * that fall inside the mirrored outline on the left, so pixels visibly turn into curves.
 */
export type Point = readonly [number, number];

export const VIEW = { width: 400, height: 560 } as const;
export const TRUNK_X = VIEW.width / 2;
export const CELL = 12;

interface FrondShape {
  start: Point;
  control: Point;
  end: Point;
  width: number;
}

const SPREAD = 178;
const FRONDS: FrondShape[] = [
  { start: [TRUNK_X, 232], control: [TRUNK_X + SPREAD * 0.5, 60], end: [TRUNK_X + SPREAD, 30], width: 44 },
  { start: [TRUNK_X, 246], control: [TRUNK_X + SPREAD * 0.62, 120], end: [TRUNK_X + SPREAD * 1.02, 128], width: 46 },
  { start: [TRUNK_X, 262], control: [TRUNK_X + SPREAD * 0.7, 190], end: [TRUNK_X + SPREAD * 1.0, 230], width: 46 },
  { start: [TRUNK_X, 278], control: [TRUNK_X + SPREAD * 0.6, 262], end: [TRUNK_X + SPREAD * 0.86, 330], width: 40 },
];

function bezier(shape: FrondShape, t: number): Point {
  const u = 1 - t;
  return [
    u * u * shape.start[0] + 2 * u * t * shape.control[0] + t * t * shape.end[0],
    u * u * shape.start[1] + 2 * u * t * shape.control[1] + t * t * shape.end[1],
  ];
}

/** Outline of one tapered frond as a closed polygon, mirrored around the trunk when `mirror` is true. */
function outline(shape: FrondShape, mirror: boolean): Point[] {
  const steps = 28;
  const left: Point[] = [];
  const right: Point[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const [x, y] = bezier(shape, t);
    const [nx, ny] = bezier(shape, Math.min(1, t + 0.01));
    const [px, py] = bezier(shape, Math.max(0, t - 0.01));
    const length = Math.hypot(nx - px, ny - py) || 1;
    const normal: Point = [-(ny - py) / length, (nx - px) / length];
    const radius = (shape.width / 2) * Math.sin(Math.PI * Math.min(1, 0.18 + t * 0.82)) ** 0.7 * (1 - t * 0.55);
    left.push([x + normal[0] * radius, y + normal[1] * radius]);
    right.push([x - normal[0] * radius, y - normal[1] * radius]);
  }
  const polygon = [...left, ...right.reverse()];
  return mirror ? polygon.map(([x, y]) => [VIEW.width - x, y] as Point) : polygon;
}

const round = (n: number) => Math.round(n * 10) / 10;

export const smoothFrondPaths: string[] = FRONDS.map((shape) => {
  const points = outline(shape, false);
  return `M${points.map(([x, y]) => `${round(x)} ${round(y)}`).join("L")}Z`;
});

function inside(point: Point, polygon: Point[]): boolean {
  let result = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i, i += 1) {
    const [xi, yi] = polygon[i] as Point;
    const [xj, yj] = polygon[j] as Point;
    if (yi > point[1] !== yj > point[1] && point[0] < ((xj - xi) * (point[1] - yi)) / (yj - yi) + xi) result = !result;
  }
  return result;
}

export interface Cell {
  x: number;
  y: number;
  /** 0 at the trunk and 1 at the tip, used to stagger the fade-in. */
  order: number;
}

export const pixelCells: Cell[] = (() => {
  const cells: Cell[] = [];
  const polygons = FRONDS.map((shape) => outline(shape, true));
  for (let x = 0; x < TRUNK_X; x += CELL) {
    for (let y = 0; y < VIEW.height; y += CELL) {
      const center: Point = [x + CELL / 2, y + CELL / 2];
      if (polygons.some((polygon) => inside(center, polygon))) {
        cells.push({ x, y, order: (TRUNK_X - x) / TRUNK_X });
      }
    }
  }
  return cells;
})();

export interface HelixOptions {
  top: number;
  bottom: number;
  amplitude: number;
  turns: number;
}

export const HELIX: HelixOptions = { top: 214, bottom: 548, amplitude: 38, turns: 2.6 };

function strandX(y: number, phase: number, offset: number, options: HelixOptions): number {
  const angle = ((y - options.top) / (options.bottom - options.top)) * options.turns * Math.PI * 2 + phase + offset;
  return TRUNK_X + options.amplitude * Math.sin(angle);
}

/** Path of one strand of the helix at a given phase. */
export function strandPath(phase: number, offset: number, options: HelixOptions = HELIX): string {
  const points: string[] = [];
  for (let y = options.top; y <= options.bottom; y += 6) {
    points.push(`${round(strandX(y, phase, offset, options))} ${y}`);
  }
  return `M${points.join("L")}`;
}

/** The rungs between the two strands, as one path. */
export function rungsPath(phase: number, options: HelixOptions = HELIX): string {
  const segments: string[] = [];
  for (let y = options.top + 14; y <= options.bottom - 8; y += 26) {
    const a = strandX(y, phase, 0, options);
    const b = strandX(y, phase, Math.PI, options);
    segments.push(`M${round(a)} ${y}L${round(b)} ${y}`);
  }
  return segments.join("");
}
