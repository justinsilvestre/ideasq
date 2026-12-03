import { Canvas } from "@react-three/fiber";
import { SiteHeader } from "./SiteHeader";
import { LayoutScene } from "./scene/LayoutScene";

export function App() {
  return (
    <main className="relative h-full bg-sky-100">
      <Canvas
        aria-label="3D view of the settlement layout"
        // A view from above the lake, looking north over the town toward the terraced mountains.
        camera={{ position: [250, 650, 1250], fov: 45, near: 1, far: 50_000 }}
        shadows
      >
        <LayoutScene />
      </Canvas>
      <SiteHeader />
    </main>
  );
}
