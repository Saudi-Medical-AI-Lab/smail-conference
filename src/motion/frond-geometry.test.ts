import { describe, expect, it } from "vitest";
import { CELL, HELIX, pixelCells, rungsPath, smoothFrondPaths, strandPath, TRUNK_X, VIEW } from "./frond-geometry";

describe("frond geometry", () => {
  it("draws four smooth fronds on the right and fills pixels on the left only", () => {
    expect(smoothFrondPaths).toHaveLength(4);
    expect(pixelCells.length).toBeGreaterThan(40);
    expect(pixelCells.every((cell) => cell.x < TRUNK_X && cell.y >= 0 && cell.y < VIEW.height)).toBe(true);
    expect(pixelCells.every((cell) => cell.order >= 0 && cell.order <= 1)).toBe(true);
  });

  it("snaps pixels to the grid", () => {
    expect(pixelCells.every((cell) => cell.x % CELL === 0 && cell.y % CELL === 0)).toBe(true);
  });

  it("moves the helix with its phase and keeps both strands inside the amplitude", () => {
    expect(strandPath(0, 0)).not.toBe(strandPath(1, 0));
    const xs = strandPath(0.7, 0).match(/M?([\d.]+) /g)?.map((part) => parseFloat(part.replace("M", ""))) ?? [];
    expect(Math.max(...xs)).toBeLessThanOrEqual(TRUNK_X + HELIX.amplitude + 0.1);
    expect(Math.min(...xs)).toBeGreaterThanOrEqual(TRUNK_X - HELIX.amplitude - 0.1);
    expect(rungsPath(0).startsWith("M")).toBe(true);
  });
});
