import { TourCamera } from "./TourCamera";
import { TourHighlight } from "./TourHighlight";
import type { TourStop } from "./tourStops";

/** Moves the camera to the current stop and makes its buildings stand out. Rendered inside the canvas. */
export function TourScene({ stop }: { stop: TourStop }) {
  return (
    <>
      <TourCamera view={stop.view} />
      <TourHighlight footprints={stop.footprints} />
    </>
  );
}
