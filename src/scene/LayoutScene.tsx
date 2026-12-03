import { OrbitControls } from "@react-three/drei";
import { TOWN_RADIUS_M } from "../layout/townDimensions";
import { Farmland } from "./Farmland";
import { Lighting } from "./Lighting";
import { Town } from "./Town";

export function LayoutScene() {
  return (
    <>
      <color attach="background" args={["#dbeafe"]} />
      <fog attach="fog" args={["#dbeafe", 3000, 9000]} />
      <Lighting />
      <Farmland />
      <Town />
      <OrbitControls
        makeDefault
        maxPolarAngle={Math.PI / 2.1}
        minDistance={50}
        maxDistance={TOWN_RADIUS_M * 12}
      />
    </>
  );
}
