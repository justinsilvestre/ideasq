import { useMemo } from "react";
import { CameraFlight } from "./CameraFlight";
import { TourHighlight } from "./TourHighlight";
import type { TourStop } from "./tourStops";

/** Flies the camera to the current stop and makes its buildings stand out. Rendered inside the canvas. */
export function TourScene({ stop }: { stop: TourStop }) {
  const flight = useMemo(() => ({ view: stop.view }), [stop]);
  return (
    <>
      <CameraFlight flight={flight} />
      <TourHighlight footprints={stop.footprints} />
    </>
  );
}
