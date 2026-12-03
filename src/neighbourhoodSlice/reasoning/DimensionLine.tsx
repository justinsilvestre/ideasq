import { Vector3 } from "three";
import { DepthCuedLine } from "./DepthCuedLine";
import type { Dimension } from "./rationales";
import { ModelHtml } from "../../scene/ModelHtml";

const TICK_LENGTH_M = 1.4;
const LABEL_GAP_M = 1.8;
const DEFAULT_CAMERA = new Vector3(95, 120, 165);
const DEFAULT_TARGET = new Vector3(-6, 0, 4);

export type Emphasis = "active" | "normal" | "faded";

const LINE_WIDTHS = { active: 3.5, normal: 2, faded: 1.5 } satisfies Record<
  Emphasis,
  number
>;

/**
 * Draws a measurement in the model: a line with ticks at each end, labelled just beside its middle.
 * A faded measurement has no label.
 */
export function DimensionLine({
  dimension,
  color,
  emphasis,
}: {
  dimension: Dimension;
  color: string;
  emphasis: Emphasis;
}) {
  const from = new Vector3(...dimension.from);
  const to = new Vector3(...dimension.to);
  const tick = tickOffset(from, to);
  const lineProps = {
    color,
    lineWidth: LINE_WIDTHS[emphasis],
    opacity: emphasis === "faded" ? 0.3 : 1,
  };
  return (
    <group>
      <DepthCuedLine points={[from, to]} {...lineProps} />
      <DepthCuedLine
        points={[from.clone().add(tick), from.clone().sub(tick)]}
        {...lineProps}
      />
      <DepthCuedLine
        points={[to.clone().add(tick), to.clone().sub(tick)]}
        {...lineProps}
      />
      {emphasis !== "faded" && (
        <ModelHtml
          position={labelPosition(from, to)}
          center
          zIndexRange={[20, 10]}
        >
          <span
            className="pointer-events-none rounded-full border bg-white px-1.5 py-px text-[10px] font-semibold whitespace-nowrap shadow-sm"
            style={{ color, borderColor: color }}
          >
            {dimension.label}
          </span>
        </ModelHtml>
      )}
    </group>
  );
}

/** Returns half a tick, perpendicular to the line and lying flat unless the line is vertical. */
function tickOffset(from: Vector3, to: Vector3) {
  const direction = to.clone().sub(from).normalize();
  const isVertical = Math.abs(direction.y) > 0.9;
  const perpendicular = isVertical
    ? new Vector3(1, 0, 0)
    : new Vector3(-direction.z, 0, direction.x).normalize();
  return perpendicular.multiplyScalar(TICK_LENGTH_M / 2);
}

/**
 * Returns a point just beside the line's middle, on the side facing the default camera.
 * Labels of vertical lines go to the right of the line as seen from that camera.
 */
function labelPosition(from: Vector3, to: Vector3) {
  const middle = from.clone().lerp(to, 0.5);
  const direction = to.clone().sub(from).normalize();
  const isVertical = Math.abs(direction.y) > 0.9;
  const side = isVertical
    ? cameraRight()
    : sideFacingCamera(new Vector3(-direction.z, 0, direction.x), middle);
  return middle.add(side.normalize().multiplyScalar(LABEL_GAP_M));
}

function cameraRight() {
  const viewDirection = DEFAULT_TARGET.clone().sub(DEFAULT_CAMERA);
  return viewDirection.cross(new Vector3(0, 1, 0));
}

function sideFacingCamera(perpendicular: Vector3, point: Vector3) {
  const towardCamera = DEFAULT_CAMERA.clone().sub(point);
  return perpendicular.dot(towardCamera) < 0
    ? perpendicular.negate()
    : perpendicular;
}
