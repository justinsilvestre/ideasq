import type { Flight } from "./CameraFlight";
import { CameraFlight } from "./CameraFlight";
import { FeaturedBuildingTap } from "./FeaturedBuildingTap";
import type { Footprint } from "./Footprint";
import { TourHighlight } from "./TourHighlight";

/**
 * Flies the camera as `flight` asks and darkens all but the `featured` models. Rendered inside the canvas.
 * `onFeature` hears which models are shown bright as the darkening switches between them.
 * `onTapGroup` hears which of `groups` the viewer tapped or clicked a featured building in.
 */
export function TourScene({
  featured,
  flight,
  onFeature,
  groups,
  onTapGroup,
}: {
  featured: readonly string[];
  flight: Flight;
  onFeature: (models: readonly string[]) => void;
  groups: readonly (readonly Footprint[])[];
  onTapGroup: (group: number) => void;
}) {
  return (
    <>
      <CameraFlight flight={flight} />
      <TourHighlight models={featured} onFeature={onFeature} />
      <FeaturedBuildingTap
        models={featured}
        groups={groups}
        onTapGroup={onTapGroup}
      />
    </>
  );
}
