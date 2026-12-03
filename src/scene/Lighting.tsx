export function Lighting() {
  return (
    <>
      <hemisphereLight args={["#ffffff", "#7c9a5c", 1.2]} />
      <directionalLight
        position={[800, 1200, 600]}
        intensity={1.5}
        castShadow
      />
    </>
  );
}
