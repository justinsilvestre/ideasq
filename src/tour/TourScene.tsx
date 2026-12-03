import type { Flight } from "./CameraFlight";
import { CameraFlight } from "./CameraFlight";
import { TourHighlight } from "./TourHighlight";

/**
 * Flies the camera as `flight` asks and darkens all but the `featured` models. Rendered inside the canvas.
 * `onFeature` hears which models are shown bright as the darkening switches between them.
 */
export function TourScene({
  featured,
  flight,
  onFeature,
}: {
  featured: readonly string[];
  flight: Flight;
  onFeature: (models: readonly string[]) => void;
}) {
  return (
    <>
      <CameraFlight flight={flight} />
      <TourHighlight models={featured} onFeature={onFeature} />
    </>
  );
}
