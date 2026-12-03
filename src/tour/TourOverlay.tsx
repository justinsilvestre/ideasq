import { TourCaption } from "./TourCaption";
import { TourNav } from "./TourNav";
import type { useTour } from "./useTour";

/** The tour's caption card and controls, laid over the 3D view. */
export function TourOverlay({ tour }: { tour: ReturnType<typeof useTour> }) {
  return (
    <>
      <TourCaption stop={tour.stop} />
      <TourNav
        index={tour.index}
        count={tour.count}
        onPrevious={tour.previous}
        onNext={tour.next}
      />
    </>
  );
}
