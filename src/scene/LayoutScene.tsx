import { OrbitControls, PerformanceMonitor } from "@react-three/drei";
import { TOWN_RADIUS_M } from "../layout/townDimensions";
import { FieldOfViewFit } from "./FieldOfViewFit";
import { Landscape } from "./landscape/Landscape";
import { Lighting } from "./Lighting";
import { SkyDome } from "./SkyDome";
import { Town } from "./Town";
import { useRenderQuality } from "./useRenderQuality";

/** Frame rates, per second, below which the drawing quality drops and above which it would rise. */
const FRAME_RATE_BOUNDS = [30, 60] satisfies [number, number];

/** The colour of the sky at the horizon, into which distant land fades. */
const HAZE_COLOUR = "#c9dbea";

export function LayoutScene() {
  const { quality, lowerQuality } = useRenderQuality();
  return (
    <>
      <PerformanceMonitor
        bounds={() => FRAME_RATE_BOUNDS}
        onDecline={lowerQuality}
      />
      <SkyDome horizonColour={HAZE_COLOUR} />
      <fog attach="fog" args={[HAZE_COLOUR, 2500, 10_000]} />
      <FieldOfViewFit />
      <Lighting
        castsShadows={quality.castsShadows}
        shadowMapSize={quality.shadowMapSize}
      />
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
