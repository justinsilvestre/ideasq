import { SUN_POSITION } from "./sunPosition";

/** Lights the scene with a warm, fairly high tropical sun from the south-east and a cool fill from the sky. */
export function Lighting() {
  return (
    <>
      <hemisphereLight args={["#d6e6f5", "#8f9a6a", 1.15]} />
      <directionalLight
        position={SUN_POSITION}
        color="#ffe9c4"
        intensity={2.1}
        castShadow
      />
    </>
  );
}
