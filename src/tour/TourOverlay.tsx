import { TourCaption } from "./TourCaption";
import { TourNav } from "./TourNav";
import { ROUTES } from "./tourRoutes";
import type { useTour } from "./useTour";

/** The tour's caption card and controls, laid over the 3D view. The caption steps aside while the viewer explores freely. */
export function TourOverlay({
  tour,
  onResetView,
}: {
  tour: ReturnType<typeof useTour>;
  onResetView: () => void;
}) {
  const { stopNoun, captionLabel } = ROUTES[tour.route];
  return (
    <>
      {!tour.isExploring && (
        <TourCaption stop={tour.stop} label={captionLabel} />
      )}
      <TourNav
        stopNoun={stopNoun}
        index={tour.index}
        count={tour.count}
        viewId={tour.viewId}
        isExploring={tour.isExploring}
        onPrevious={tour.previous}
        onNext={tour.next}
        onResetView={onResetView}
      />
    </>
  );
}
