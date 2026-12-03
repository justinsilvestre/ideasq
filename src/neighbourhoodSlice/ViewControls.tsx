const IS_TOUCH_SCREEN = window.matchMedia("(pointer: coarse)").matches;

const CONTROLS_HINT = IS_TOUCH_SCREEN
  ? "Drag to rotate · pinch to zoom · two-finger drag to pan"
  : "Drag to rotate · scroll to zoom · right-drag to pan";

/** Tells the reader how to move the camera, and offers to restore the default view. */
export function ViewControls({ onResetView }: { onResetView: () => void }) {
  return (
    <div className="pointer-events-none flex items-center gap-2 text-[11px] text-stone-600">
      <button
        type="button"
        onClick={onResetView}
        className="pointer-events-auto rounded-full bg-white/85 px-3 py-1 font-medium text-stone-800 shadow-sm hover:bg-white"
      >
        Reset view
      </button>
      <p className="rounded-full bg-white/60 px-2 py-0.5">{CONTROLS_HINT}</p>
    </div>
  );
}
