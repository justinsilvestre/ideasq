/** The sun's shadows cover the town and its spaceships, this far from the centre in every direction. */
const SHADOW_REACH_M = 700;
const SHADOW_MAP_SIZE = 4096;

/** Lights the scene with a warm, fairly high tropical sun from the south-east and a cool fill from the sky. */
export function Lighting() {
  return (
    <>
      <hemisphereLight args={["#d6e6f5", "#8f9a6a", 1.15]} />
      <directionalLight
        position={[900, 1000, 700]}
        color="#ffe9c4"
        intensity={2.1}
        castShadow
        shadow-mapSize={[SHADOW_MAP_SIZE, SHADOW_MAP_SIZE]}
        shadow-camera-left={-SHADOW_REACH_M}
        shadow-camera-right={SHADOW_REACH_M}
        shadow-camera-top={SHADOW_REACH_M}
        shadow-camera-bottom={-SHADOW_REACH_M}
        shadow-camera-far={4000}
        shadow-bias={-0.0004}
        shadow-normalBias={0.4}
      />
    </>
  );
}
