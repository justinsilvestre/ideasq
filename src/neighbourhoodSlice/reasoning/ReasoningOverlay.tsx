import { DimensionLine } from "./DimensionLine";
import { emphasisFor } from "./emphasisFor";
import { GroundOutline } from "./GroundOutline";
import { RATIONALE_KINDS } from "./rationaleKinds";
import { RATIONALES } from "./rationales";
import { RationaleMarker } from "./RationaleMarker";
import type { Selection, SelectionHandlers } from "./selection";
import { activeIdOf } from "./selection";

/**
 * Draws each design decision's measurements in the model, with a numbered marker that selects it.
 * The active decision also marks the ground areas it measures.
 */
export function ReasoningOverlay({
  selection,
  onPreview,
  onTogglePin,
}: { selection: Selection } & SelectionHandlers) {
  const activeId = activeIdOf(selection);
  return RATIONALES.map((rationale, index) => {
    const { color } = RATIONALE_KINDS[rationale.kind];
    const emphasis = emphasisFor(rationale.id, activeId);
    return (
      <group key={rationale.id}>
        {emphasis === "active" &&
          rationale.outlines.map((rect, outlineIndex) => (
            <GroundOutline key={outlineIndex} rect={rect} color={color} />
          ))}
        {rationale.dimensions.map((dimension, dimensionIndex) => (
          <DimensionLine
            key={dimensionIndex}
            dimension={dimension}
            color={color}
            emphasis={emphasis}
          />
        ))}
        <RationaleMarker
          rationale={rationale}
          number={index + 1}
          selection={selection}
          onPreview={onPreview}
          onTogglePin={onTogglePin}
        />
      </group>
    );
  });
}
