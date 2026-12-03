import { ModelHtml } from "../../scene/ModelHtml";

/**
 * Shows small, quiet text at a point in the model, such as a place name.
 * It sits beneath the reasoning layer's markers and labels and never catches the pointer.
 */
export function GroundNote({
  position,
  children,
}: {
  position: [number, number, number];
  children: string;
}) {
  return (
    <ModelHtml position={position} center zIndexRange={[5, 0]}>
      <span className="pointer-events-none rounded-full bg-white/70 px-1.5 py-px text-[10px] font-medium tracking-wide whitespace-nowrap text-stone-600">
        {children}
      </span>
    </ModelHtml>
  );
}
