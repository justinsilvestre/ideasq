import { Canvas } from "@react-three/fiber";
import { SiteHeader } from "./SiteHeader";
import { LayoutScene } from "./scene/LayoutScene";
import { TourOverlay } from "./tour/TourOverlay";
import { TourScene } from "./tour/TourScene";
import { useStopFlight } from "./tour/useStopFlight";
import { useTour } from "./tour/useTour";

const NOTHING = [] as const;

export function App() {
  const tour = useTour();
  const { flight, resetView } = useStopFlight(tour.stop);
  return (
    <main className="relative h-full bg-sky-100">
      {/* Sits behind the canvas, which stays clear until the scene's first frame covers this notice. */}
      <p
        aria-hidden
        className="absolute inset-0 grid place-items-center text-lg text-stone-500"
      >
        Loading the settlement…
      </p>
      <Canvas
        aria-label="3D view of the settlement layout"
        // A view from above the lake, looking north over the town toward the terraced mountains.
        camera={{ position: [250, 720, 1400], fov: 45, near: 1, far: 50_000 }}
        shadows
        // The tour marks its featured buildings in the stencil buffer, to darken all else.
        gl={{ stencil: true }}
        // Keeps the scene's labels beneath the controls laid over it.
        className="isolate"
      >
        <LayoutScene />
        <TourScene
          featured={tour.isExploring ? NOTHING : tour.stop.models}
          flight={flight}
        />
      </Canvas>
      <SiteHeader />
      <TourOverlay tour={tour} onResetView={resetView} />
    </main>
  );
}
