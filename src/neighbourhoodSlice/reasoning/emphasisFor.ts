import type { Emphasis } from "./DimensionLine";

/** Returns how strongly to draw a decision, given which decision is active, if any. */
export function emphasisFor(id: string, activeId: string | null): Emphasis {
  if (activeId === null) return "normal";
  return id === activeId ? "active" : "faded";
}
