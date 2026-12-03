import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import type { ComponentRef } from "react";
import { useCallback, useRef } from "react";
import { residentsHoused } from "./layout/residentsHoused";
import { SliceScene } from "./scene/SliceScene";
import { HOUSE_GROUP_PLAN } from "../layout/houseGroupPlan";
import { TownLocator } from "./TownLocator";
import { ViewControls } from "./ViewControls";
import { ViewMenu } from "../viewMenu/ViewMenu";
import { NEIGHBOURHOOD_VIEW_ID } from "../viewMenu/viewMenuSections";

/** An oblique three-quarter view from the south-east that fits the whole slab. */
const NARROW_SCREEN_DISTANCE_SCALE = 1.9;

const DEFAULT_CAMERA = {
  position: [122, 140, 215],
  target: [6, 0, 16],
  fov: 38,
} satisfies {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
};

/** The middle of the plan's 30–35 m² of floor space per person. */
const FLOOR_AREA_PER_PERSON_M2 = 32.5;

const HOUSE_GROUP_RESIDENTS = Math.round(
  residentsHoused(HOUSE_GROUP_PLAN, FLOOR_AREA_PER_PERSON_M2),
);

const CLUSTER_HOUSE_COUNT = HOUSE_GROUP_PLAN.filter(
  (building) => building.use === "home",
).length;

/** Shows a slice of one neighbourhood up close. */
export function NeighbourhoodSlicePage() {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  // The controls only learn their target after construction, so the default view is saved once they mount.
  const attachControls = useCallback(
    (controls: ComponentRef<typeof OrbitControls> | null) => {
      controlsRef.current = controls;
      controls?.saveState();
    },
    [],
  );
  return (
    <main className="flex h-full flex-col md:flex-row">
      <div className="relative min-h-0 flex-1">
        <Canvas
          shadows
          camera={{
            position: initialCameraPosition(),
            fov: DEFAULT_CAMERA.fov,
            near: 1,
            far: 2000,
          }}
        >
          <SliceScene />
          <OrbitControls
            ref={attachControls}
            target={DEFAULT_CAMERA.target}
            maxPolarAngle={Math.PI / 2.2}
          />
        </Canvas>
        <div className="absolute top-2 left-2 max-w-[calc(100%-1rem)] rounded-md bg-white/85 px-3 py-2 text-stone-800 shadow-sm md:top-3 md:left-3 md:max-w-sm">
          <div className="mb-1 flex items-center justify-between gap-2 border-b border-stone-200 pb-1">
            <a
              href="./"
              className="flex h-11 items-center text-sm font-medium text-amber-800 hover:underline"
            >
              ← The whole settlement
            </a>
            <ViewMenu
              currentViewId={NEIGHBOURHOOD_VIEW_ID}
              base="./"
              dock="topLeft"
            />
          </div>
          <h1 className="text-sm font-semibold">
            A slice of one neighbourhood
          </h1>
          <ul className="mt-1 hidden list-disc pl-4 text-xs md:block">
            <li>
              Two house groups of about {HOUSE_GROUP_RESIDENTS} people, each
              with {CLUSTER_HOUSE_COUNT} cluster houses of about 12 and a
              one-storey common house.
            </li>
            <li>
              Part of the neighbourhood centre: meeting hall, workshops, clinic
              and distribution centre.
            </li>
          </ul>
        </div>
        <div className="absolute top-3 right-3 hidden md:block">
          <TownLocator />
        </div>
        <div className="absolute right-2 bottom-2 left-2 md:right-3 md:bottom-3 md:left-3">
          <ViewControls onResetView={() => controlsRef.current?.reset()} />
        </div>
      </div>
    </main>
  );
}

/** Pulls the camera back on narrow screens so the whole slab stays in view. */
function initialCameraPosition(): [number, number, number] {
  const isNarrow = window.matchMedia("(max-width: 767px)").matches;
  const scale = isNarrow ? NARROW_SCREEN_DISTANCE_SCALE : 1;
  const [x, y, z] = DEFAULT_CAMERA.position;
  const [targetX, targetY, targetZ] = DEFAULT_CAMERA.target;
  return [
    targetX + (x - targetX) * scale,
    targetY + (y - targetY) * scale,
    targetZ + (z - targetZ) * scale,
  ];
}
