import { ARE_SOURCES_SHOWN } from "../sources/areSourcesShown";
import { SourceList } from "./SourceList";
import type { TourStop } from "./tourStops";

/**
 * Shows the current stop's title, amount in town, comment, measured figures and sources.
 * `label` names the card for screen readers.
 * Given `zoom`, it offers to zoom in on one of the stop's buildings and back out.
 */
export function TourCaption({
  stop,
  label,
  zoom,
}: {
  stop: TourStop;
  label: string;
  zoom?: { isZoomedIn: boolean; onZoomIn: () => void; onZoomOut: () => void };
}) {
  return (
    <section
      aria-label={label}
      aria-live="polite"
      className="pointer-events-auto absolute top-4 right-4 w-[30rem] max-w-[calc(100%-2rem)] rounded-xl bg-white/90 px-6 py-5 text-stone-900 shadow-lg backdrop-blur-sm max-sm:top-auto max-sm:right-3 max-sm:bottom-20 max-sm:left-3 max-sm:w-auto max-sm:px-4 max-sm:py-3"
    >
      <h2 className="text-4xl font-semibold max-sm:text-xl">{stop.title}</h2>
      {stop.amount && (
        <p className="mt-1 text-2xl text-amber-700 max-sm:text-base">
          In town: <span className="font-semibold">{stop.amount}</span>
        </p>
      )}
      {stop.comment && (
        <p className="mt-3 text-2xl leading-snug text-stone-700 max-sm:mt-1 max-sm:text-base">
          {stop.comment}
        </p>
      )}
      {stop.figures.length > 0 && (
        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-xl max-sm:mt-2 max-sm:text-sm">
          {stop.figures.map(({ label, value }) => (
            <div key={label} className="contents">
              <dt className="text-stone-500">{label}</dt>
              <dd className="font-medium tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {zoom && (
        <p className="mt-4 flex items-center gap-3 text-lg text-stone-500 max-sm:mt-2 max-sm:text-sm">
          <button
            type="button"
            onClick={zoom.isZoomedIn ? zoom.onZoomOut : zoom.onZoomIn}
            className="rounded-full bg-stone-800 px-5 py-2 text-xl font-medium text-white hover:bg-stone-700 max-sm:px-4 max-sm:py-1.5 max-sm:text-sm"
          >
            {zoom.isZoomedIn ? "Back to all" : "Zoom in on one"}
          </button>
          {zoom.isZoomedIn ? "or tap another" : "or tap one in the view"}
        </p>
      )}
      {ARE_SOURCES_SHOWN && stop.sources && (
        <SourceList key={stop.id} citations={stop.sources} />
      )}
    </section>
  );
}
