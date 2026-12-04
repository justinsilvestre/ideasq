import { useCallback, useMemo, useState } from "react";
import type { Flight } from "./CameraFlight";
import type { CameraView } from "./CameraView";
import type { Footprint } from "./Footprint";
import { framingView } from "./framingView";
import { neighbourGroups } from "./neighbourGroups";

type Stop = { view?: CameraView; footprints: readonly Footprint[] };

/**
 * Requests a camera flight to each new stop's view, and lets the viewer fly back to it after wandering off.
 * Where a stop's buildings stand in several groups across the town, the viewer can zoom in on one group and back out.
 * A stop without a view flies to the site's opening view.
 */
export function useStopFlight(stop: Stop) {
  const [request, setRequest] = useState(() => flightTo(stop));
  if (request.stop !== stop) setRequest(flightTo(stop));
  const groups = useMemo(() => neighbourGroups(stop.footprints), [stop]);
  const resetView = useCallback(
    () => setRequest((current) => flightTo(current.stop, current.zoomedGroup)),
    [],
  );
  const zoomIn = useCallback(
    (group: number) => setRequest((current) => flightTo(current.stop, group)),
    [],
  );
  const zoomOut = useCallback(
    () => setRequest((current) => flightTo(current.stop)),
    [],
  );
  return {
    flight: request.flight,
    groups: groups.length > 1 ? groups : [],
    zoomedGroup: request.zoomedGroup,
    resetView,
    zoomIn,
    zoomOut,
  };
}

function flightTo(stop: Stop, zoomedGroup?: number) {
  const group =
    zoomedGroup === undefined
      ? undefined
      : neighbourGroups(stop.footprints)[zoomedGroup];
  const view = group ? framingView(group) : stop.view;
  return {
    stop,
    zoomedGroup: group && zoomedGroup,
    flight: { view } satisfies Flight,
  };
}
