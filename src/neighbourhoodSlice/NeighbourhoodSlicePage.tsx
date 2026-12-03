import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useState } from "react";
import { HOUSE_GROUP_PLAN } from "../layout/houseGroupPlan";
import { FieldOfViewFit } from "../scene/FieldOfViewFit";
import { SiteHeader } from "../SiteHeader";
import type { Flight } from "../tour/CameraFlight";
import { CameraFlight } from "../tour/CameraFlight";
import { residentsHoused } from "./layout/residentsHoused";
import { SliceScene } from "./scene/SliceScene";
import { TappedPlaceLabel } from "./scene/TappedPlaceLabel";
import { SliceNav } from "./SliceNav";
import { TownLocator } from "./TownLocator";

/** An oblique three-quarter view from the south-east that fits the whole slab. */
const OPENING_VIEW = {
  position: [122, 140, 215],
  target: [6, 0, 16],
} satisfies {
  position: [number, number, number];
  target: [number, number, number];
};

/** The opening view's field of view on a wide screen, and how far across it must reach on a phone held upright to fit the slab. */
const FIELD_OF_VIEW = { minVerticalDeg: 38, minHorizontalDeg: 42 };

/** The middle of the plan's 30–35 m² of floor space per person. */
const FLOOR_AREA_PER_PERSON_M2 = 32.5;

const HOUSE_GROUP_RESIDENTS = Math.round(
  residentsHoused(HOUSE_GROUP_PLAN, FLOOR_AREA_PER_PERSON_M2),
);

const CLUSTER_HOUSE_COUNT = HOUSE_GROUP_PLAN.filter(
  (building) => building.use === "home",
).length;

const DESCRIPTION = `Two house groups of about ${HOUSE_GROUP_RESIDENTS} people, each with ${CLUSTER_HOUSE_COUNT} cluster houses of about 12 and a common house, beside part of the neighbourhood centre. Tap or point at a building to see its size.`;

/** Shows a slice of one neighbourhood up close. */
export function NeighbourhoodSlicePage() {
  const [flight, setFlight] = useState<Flight>({});
  return (
    <main className="relative h-full bg-[#f7ead7]">
      {/* Sits behind the canvas, which stays clear until the scene's first frame covers this notice. */}
      <p
        aria-hidden
        className="absolute inset-0 grid place-items-center text-lg text-stone-500"
      >
        Loading the neighbourhood…
      </p>
      <Canvas
        aria-label="3D view of a slice of one neighbourhood"
        shadows
        camera={{
          position: OPENING_VIEW.position,
          fov: FIELD_OF_VIEW.minVerticalDeg,
          near: 1,
          far: 2000,
        }}
        // Keeps the scene's labels beneath the controls laid over it.
        className="isolate"
      >
        <FieldOfViewFit {...FIELD_OF_VIEW} />
        <SliceScene />
        <TappedPlaceLabel />
        <OrbitControls
          makeDefault
          target={OPENING_VIEW.target}
          maxPolarAngle={Math.PI / 2.2}
          minDistance={20}
          maxDistance={600}
        />
        <CameraFlight flight={flight} />
      </Canvas>
      <SiteHeader
        title="A slice of one neighbourhood"
        description={DESCRIPTION}
      />
      <div className="absolute top-4 right-4 max-md:hidden">
        <TownLocator />
      </div>
      <SliceNav onResetView={() => setFlight({})} />
    </main>
  );
}
