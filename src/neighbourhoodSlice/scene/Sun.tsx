/** Adds warm sunlight whose shadows cover the whole slice. */
export function Sun() {
  return (
    <directionalLight
      position={[110, 180, 120]}
      intensity={2.4}
      color="#fff1d6"
      castShadow
      shadow-mapSize={[2048, 2048]}
      shadow-camera-left={-130}
      shadow-camera-right={130}
      shadow-camera-top={130}
      shadow-camera-bottom={-130}
      shadow-camera-far={600}
      shadow-bias={-0.0005}
    />
  );
}
