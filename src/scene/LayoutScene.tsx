import { OrbitControls } from "@react-three/drei";
import { TOWN_RADIUS_M } from "../layout/townDimensions";
import { Landscape } from "./landscape/Landscape";
import { Lighting } from "./Lighting";
import { Town } from "./Town";

export function LayoutScene() {
  return (
    <>
      <color attach="background" args={["#dbeafe"]} />
      <fog attach="fog" args={["#dbeafe", 4000, 12000]} />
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
