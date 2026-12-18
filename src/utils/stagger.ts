import type { CSSProperties } from "react";

/** Inline style giving an element its place in a staggered animation (see `.enter` in globals.css). */
export function stagger(index: number, baseMs?: number): CSSProperties {
  return { "--i": index, ...(baseMs !== undefined && { "--base": `${baseMs}ms` }) } as CSSProperties;
}
