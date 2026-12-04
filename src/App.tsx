import { Canvas } from "@react-three/fiber";
import { memo, useState } from "react";
import { SiteHeader } from "./SiteHeader";
import { FeaturedModels } from "./scene/FeaturedModels";
import { LayoutScene } from "./scene/LayoutScene";
import { TourOverlay } from "./tour/TourOverlay";
import type { Footprint } from "./tour/Footprint";
import { TourScene } from "./tour/TourScene";
import { useStopFlight } from "./tour/useStopFlight";
import { useTour } from "./tour/useTour";

const NOTHING: readonly string[] = [];
const NO_GROUPS: readonly (readonly Footprint[])[] = [];

/** The scene re-renders only when it must, not each time the tour moves on, so that the camera's glide never stalls. */
const Scene = memo(LayoutScene);

export function App() {
  const tour = useTour();
  const stopFlight = useStopFlight(tour.stop);
  const featured = tour.isExploring ? NOTHING : tour.stop.models;
  const [shownFeatured, setShownFeatured] = useState(NOTHING);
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
        <FeaturedModels value={shownFeatured}>
          <Scene />
        </FeaturedModels>
        <TourScene
          featured={featured}
          flight={stopFlight.flight}
          onFeature={setShownFeatured}
          groups={featured.length > 0 ? stopFlight.groups : NO_GROUPS}
          onTapGroup={stopFlight.zoomIn}
        />
      </Canvas>
      <SiteHeader
        title="Settlement layout"
        description="One compact town of 10,000 people in ten neighbourhoods, between a lake and terraced mountains."
      />
      <TourOverlay tour={tour} stopFlight={stopFlight} />
    </main>
  );
}
