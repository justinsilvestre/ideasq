import { Line } from "@react-three/drei";
import { useMemo } from "react";
import { isWoodedAt } from "./forestCover";
import { irrigationChannelPath } from "./irrigationChannelPath";

/** Heights in metres of the terraces that the channels follow. */
const CHANNEL_HEIGHTS_M = [30, 80, 140];

/** A muted water colour, so that the channels show as fine lines rather than bright strokes. */
const CHANNEL_COLOUR = "#7fa9ad";

/** Draws the channels that carry river water west across the terraced slopes, hidden where they pass under forest. */
export function IrrigationChannels() {
  const runs = useMemo(
    () =>
      CHANNEL_HEIGHTS_M.flatMap((height) =>
        openRuns(irrigationChannelPath(height)),
      ),
    [],
  );
  return runs.map((run) => (
    <Line
      key={run[0]!.join()}
      points={run}
      color={CHANNEL_COLOUR}
      lineWidth={1.2}
    />
  ));
}

/** Splits a channel into the runs that cross open terraces, leaving out the stretches under forest. */
function openRuns(path: [number, number, number][]) {
  const runs: [number, number, number][][] = [[]];
  for (const point of path) {
    if (isWoodedAt(point[0], point[2])) runs.push([]);
    else runs.at(-1)!.push(point);
  }
  return runs.filter((run) => run.length > 1);
}
