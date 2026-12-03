import clsx from "clsx";
import type { ReactNode } from "react";
import { RATIONALE_KINDS } from "./rationaleKinds";
import type { RationaleKind } from "./rationales";

/** Shows a round badge in a kind's colour: filled for sourced kinds, hollow and dashed for a placeholder. */
export function KindBadge({
  kind,
  size,
  children,
}: {
  kind: RationaleKind;
  size: "number" | "swatch";
  children?: ReactNode;
}) {
  const { color, badge } = RATIONALE_KINDS[kind];
  const isHollow = badge === "hollow";
  return (
    <span
      className={clsx(
        "flex shrink-0 items-center justify-center rounded-full font-bold",
        size === "number" ? "size-6 text-[11px]" : "size-3.5",
        isHollow ? "border-2 border-dashed bg-white" : "text-white",
      )}
      style={
        isHollow ? { borderColor: color, color } : { backgroundColor: color }
      }
    >
      {children}
    </span>
  );
}
