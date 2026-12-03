import type { Flight } from "./CameraFlight";
import { CameraFlight } from "./CameraFlight";
import { TourHighlight } from "./TourHighlight";
import type { TourStop } from "./tourStops";

/** Flies the camera as `flight` asks and makes the current stop's buildings stand out. Rendered inside the canvas. */
export function TourScene({
  stop,
  flight,
}: {
  stop: TourStop;
  flight: Flight;
}) {
  return (
    <>
      <CameraFlight flight={flight} />
      <TourHighlight footprints={stop.footprints} />
    </>
  );
}
