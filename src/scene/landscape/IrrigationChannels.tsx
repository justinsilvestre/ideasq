import { Line } from "@react-three/drei";
import { useMemo } from "react";
import { irrigationChannelPath } from "./irrigationChannelPath";
import { WATER_COLOUR } from "./waterColour";

/** Heights in metres of the terraces that the channels follow. */
const CHANNEL_HEIGHTS_M = [30, 80, 140];

/** Draws the channels that carry river water west across the terraced slopes. */
export function IrrigationChannels() {
  const paths = useMemo(() => CHANNEL_HEIGHTS_M.map(irrigationChannelPath), []);
  return paths.map((path, index) => (
    <Line
      key={CHANNEL_HEIGHTS_M[index]}
      points={path}
      color={WATER_COLOUR}
      lineWidth={2}
    />
  ));
}
