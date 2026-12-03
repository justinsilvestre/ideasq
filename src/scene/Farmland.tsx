import { FARMLAND_RADIUS_M } from "../layout/townDimensions";

export function Farmland() {
  return (
    <mesh rotation-x={-Math.PI / 2} receiveShadow>
      <circleGeometry args={[FARMLAND_RADIUS_M, 128]} />
      <meshStandardMaterial color="#9bb37a" />
    </mesh>
  );
}
