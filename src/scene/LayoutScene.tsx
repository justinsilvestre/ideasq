import { OrbitControls } from "@react-three/drei";
import { TOWN_RADIUS_M } from "../layout/townDimensions";
import { FieldOfViewFit } from "./FieldOfViewFit";
import { Landscape } from "./landscape/Landscape";
import { Lighting } from "./Lighting";
import { SkyDome } from "./SkyDome";
import { Town } from "./Town";

/** The colour of the sky at the horizon, into which distant land fades. */
const HAZE_COLOUR = "#c9dbea";

export function LayoutScene() {
  return (
    <>
      <SkyDome horizonColour={HAZE_COLOUR} />
      <fog attach="fog" args={[HAZE_COLOUR, 2500, 10_000]} />
      <FieldOfViewFit />
      <Lighting />
      <Landscape />
      <Town />
      <OrbitControls
        makeDefault
        maxPolarAngle={Math.PI / 2.1}
        minDistance={50}
        maxDistance={TOWN_RADIUS_M * 16}
      />
    </>
  );
}
