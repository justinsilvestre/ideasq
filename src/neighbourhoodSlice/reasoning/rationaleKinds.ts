import type { RationaleKind } from "./rationales";

/**
 * How each kind of rationale is coloured and described wherever it appears.
 * A hollow badge is drawn as a white circle with a dashed outline, marking a figure that has no basis yet.
 */
export const RATIONALE_KINDS = {
  derived: {
    color: "#2b5c8a",
    label: "Calculated from sources",
    badge: "filled",
  },
  choice: {
    color: "#b0601a",
    label: "Our choice, within sourced limits",
    badge: "filled",
  },
  placeholder: { color: "#8a8178", label: "No basis yet", badge: "hollow" },
} satisfies Record<
  RationaleKind,
  { color: string; label: string; badge: "filled" | "hollow" }
>;

/** The kinds in order from the firmest basis to the weakest. */
export const RATIONALE_KIND_ORDER = [
  "derived",
  "choice",
  "placeholder",
] satisfies RationaleKind[];
