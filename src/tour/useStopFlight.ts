import { useCallback, useState } from "react";
import type { Flight } from "./CameraFlight";
import type { CameraView } from "./CameraView";

type Stop = { view?: CameraView };

/**
 * Requests a camera flight to each new stop's view, and lets the viewer fly back to it after wandering off.
 * A stop without a view flies to the site's opening view.
 */
export function useStopFlight(stop: Stop) {
  const [request, setRequest] = useState(() => flightTo(stop));
  if (request.stop !== stop) setRequest(flightTo(stop));
  const resetView = useCallback(
    () => setRequest((current) => flightTo(current.stop)),
    [],
  );
  return { flight: request.flight, resetView };
}

function flightTo(stop: Stop) {
  return { stop, flight: { view: stop.view } satisfies Flight };
}
