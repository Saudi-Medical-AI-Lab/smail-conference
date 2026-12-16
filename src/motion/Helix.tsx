import type { CSSProperties } from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { CELL, pixelCells, rungsPath, smoothFrondPaths, strandPath, VIEW } from "./frond-geometry";

/**
 * The hero picture, built in code from the idea of the SMAIL mark: a palm on a DNA helix.
 * Left fronds are pixels, right fronds are smooth curves. The helix turns slowly and with the page scroll.
 */
export function Helix({ label }: { label: string }) {
  const reduce = useReducedMotion();
  const phase = useMotionValue(0);
  const { scrollY } = useScroll();
  const strandA = useTransform(phase, (value) => strandPath(value, 0));
  const strandB = useTransform(phase, (value) => strandPath(value, Math.PI));
  const rungs = useTransform(phase, (value) => rungsPath(value));
  const sway = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -5]);

  useAnimationFrame((time) => {
    if (reduce) return;
    phase.set(time * 0.0004 + scrollY.get() * 0.0035);
  });

  return (
    <svg viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} role="img" aria-label={label} className="h-auto w-full max-w-[26rem] overflow-visible">
      <motion.g style={{ rotate: sway, originX: "200px", originY: "260px" }}>
        <g className="fill-red-deep">
          {pixelCells.map((cell) => (
            <rect
              key={`${cell.x}-${cell.y}`}
              x={cell.x + 1}
              y={cell.y + 1}
              width={CELL - 2}
              height={CELL - 2}
              className={(cell.x / CELL + cell.y / CELL) % 5 === 0 ? "pixel-breathe" : "pixel-in"}
              style={{ "--d": `${Math.round(cell.order * 900 + (cell.y % 7) * 40)}ms`, "--b": `${(cell.y % 11) * 260}ms`, animationDelay: `${Math.round(cell.order * 900 + (cell.y % 7) * 40)}ms` } as CSSProperties}
            />
          ))}
        </g>
        <g className="fill-red">
          {smoothFrondPaths.map((d, index) => (
            <motion.path
              key={d.slice(0, 24)}
              d={d}
              initial={reduce ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.25 + index * 0.12, ease: [0.23, 1, 0.32, 1] }}
              style={{ originX: "200px", originY: "260px" }}
            />
          ))}
        </g>
      </motion.g>
      <motion.path d={rungs} fill="none" strokeWidth={3} strokeLinecap="round" className="stroke-red-deep/45" />
      <motion.path
        d={strandA}
        fill="none"
        strokeWidth={13}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-red"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, ease: [0.23, 1, 0.32, 1] }}
      />
      <motion.path
        d={strandB}
        fill="none"
        strokeWidth={13}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-red-deep"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
      />
    </svg>
  );
}
