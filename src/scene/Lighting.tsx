/** The sun's shadows cover the town and its spaceships, this far from the centre in every direction. */
const SHADOW_REACH_M = 700;

/**
 * Lights the scene with a warm, fairly high tropical sun from the south-east and a cool fill from the sky.
 * The sun's shadows are drawn on a square map `shadowMapSize` pixels across.
 */
export function Lighting({
  castsShadows,
  shadowMapSize,
}: {
  castsShadows: boolean;
  shadowMapSize: number;
}) {
  return (
    <>
      <hemisphereLight args={["#d6e6f5", "#8f9a6a", 1.15]} />
      <directionalLight
        position={[900, 1000, 700]}
        color="#ffe9c4"
        intensity={2.1}
        castShadow={castsShadows}
        shadow-mapSize={[shadowMapSize, shadowMapSize]}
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
