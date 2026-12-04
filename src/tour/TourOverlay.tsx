import { TourCaption } from "./TourCaption";
import { TourNav } from "./TourNav";
import { ROUTES } from "./tourRoutes";
import type { useStopFlight } from "./useStopFlight";
import type { useTour } from "./useTour";

/** The tour's caption card and controls, laid over the 3D view. The caption steps aside while the viewer explores freely. */
export function TourOverlay({
  tour,
  stopFlight,
}: {
  tour: ReturnType<typeof useTour>;
  stopFlight: ReturnType<typeof useStopFlight>;
}) {
  const { stopNoun, captionLabel } = ROUTES[tour.route];
  return (
    <>
      {!tour.isExploring && (
        <TourCaption
          stop={tour.stop}
          label={captionLabel}
          zoom={
            stopFlight.groups.length > 0
              ? {
                  isZoomedIn: stopFlight.zoomedGroup !== undefined,
                  onZoomIn: () => stopFlight.zoomIn(0),
                  onZoomOut: stopFlight.zoomOut,
                }
              : undefined
          }
        />
      )}
      <TourNav
        stopNoun={stopNoun}
        index={tour.index}
        count={tour.count}
        viewId={tour.viewId}
        isExploring={tour.isExploring}
        onPrevious={tour.previous}
        onNext={tour.next}
        onResetView={stopFlight.resetView}
      />
    </>
  );
}
