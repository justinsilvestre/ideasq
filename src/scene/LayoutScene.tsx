import { OrbitControls, Sky } from "@react-three/drei";
import { TOWN_RADIUS_M } from "../layout/townDimensions";
import { Landscape } from "./landscape/Landscape";
import { Lighting } from "./Lighting";
import { SUN_POSITION } from "./sunPosition";
import { Town } from "./Town";

/** The colour of the sky at the horizon, into which distant land fades. */
const HAZE_COLOUR = "#d3e1ea";

export function LayoutScene() {
  return (
    <>
      <Sky
        distance={40_000}
        sunPosition={SUN_POSITION}
        turbidity={4}
        rayleigh={0.6}
        mieCoefficient={0.004}
        mieDirectionalG={0.8}
      />
      <fog attach="fog" args={[HAZE_COLOUR, 2500, 10_000]} />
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
