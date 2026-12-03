import { sectorBoundaryAngles } from "../layout/sectorBoundaryAngles";
import {
  CENTRAL_SQUARE_RADIUS_M,
  HOUSE_GROUP_INNER_LIMIT_M,
  NEIGHBOURHOOD_COUNT,
  SECTOR_START_ANGLE,
  TOWN_RADIUS_M,
} from "../layout/townDimensions";
import { GROUND } from "./layout/sitePlan";

const SECTOR_ANGLES = sectorBoundaryAngles(
  NEIGHBOURHOOD_COUNT,
  SECTOR_START_ANGLE,
);

/** The slice sits on the bisector of the first sector, in the middle of the ring where house groups stand. */
const SLICE_ANGLE_DEG =
  ((SECTOR_START_ANGLE + Math.PI / NEIGHBOURHOOD_COUNT) * 180) / Math.PI;
const SLICE_DISTANCE_M = (HOUSE_GROUP_INNER_LIMIT_M + TOWN_RADIUS_M) / 2;

const VIEW_EXTENT_M = TOWN_RADIUS_M + 10;

/** Shows, to scale, where a slice like this one might sit within the whole town. */
export function TownLocator() {
  return (
    <figure className="w-32 rounded-md bg-white/85 p-2 text-stone-700 shadow-sm">
      <svg
        viewBox={`${-VIEW_EXTENT_M} ${-VIEW_EXTENT_M} ${2 * VIEW_EXTENT_M} ${2 * VIEW_EXTENT_M}`}
        role="img"
        aria-label={`Map of the town with ${NEIGHBOURHOOD_COUNT} neighbourhood sectors around a central square, and a small rectangle marking this slice`}
        className="block w-full"
      >
        <circle
          r={TOWN_RADIUS_M}
          className="fill-[#f3e6cf] stroke-stone-400"
          strokeWidth={8}
        />
        {SECTOR_ANGLES.map((angle) => (
          <line
            key={angle}
            x1={CENTRAL_SQUARE_RADIUS_M * Math.cos(angle)}
            y1={CENTRAL_SQUARE_RADIUS_M * Math.sin(angle)}
            x2={TOWN_RADIUS_M * Math.cos(angle)}
            y2={TOWN_RADIUS_M * Math.sin(angle)}
            className="stroke-stone-400"
            strokeWidth={6}
          />
        ))}
        <circle
          r={CENTRAL_SQUARE_RADIUS_M}
          className="fill-white stroke-stone-400"
          strokeWidth={6}
        />
        <rect
          x={SLICE_DISTANCE_M - GROUND.width / 2}
          y={-GROUND.depth / 2}
          width={GROUND.width}
          height={GROUND.depth}
          transform={`rotate(${SLICE_ANGLE_DEG})`}
          className="fill-rose-400 stroke-rose-700"
          strokeWidth={10}
        />
      </svg>
      <figcaption className="mt-1 text-[10px] leading-tight">
        Where a slice like this could sit in the town. The position is
        illustrative; the plan doesn't place it anywhere specific.
      </figcaption>
    </figure>
  );
}
