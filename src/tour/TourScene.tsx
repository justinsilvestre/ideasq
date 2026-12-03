import type { Flight } from "./CameraFlight";
import { CameraFlight } from "./CameraFlight";
import { TourHighlight } from "./TourHighlight";

/** Flies the camera as `flight` asks and darkens all but the `featured` models. Rendered inside the canvas. */
export function TourScene({
  featured,
  flight,
}: {
  featured: readonly string[];
  flight: Flight;
}) {
  return (
    <>
      <CameraFlight flight={flight} />
      <TourHighlight models={featured} />
    </>
  );
}
