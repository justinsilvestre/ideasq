import { ModelHtml } from "../../scene/ModelHtml";
import { placeHitByRay } from "../../scene/town/placeHitByRay";
import type { PointerRay } from "../../scene/usePointedPlace";
import { usePointedPlace } from "../../scene/usePointedPlace";
import { SLICE_PLACES } from "../layout/slicePlaces";

/**
 * Names the building or open ground under the mouse pointer, or the one the viewer taps on a touch screen, with its size beneath.
 * A tap on anything else hides the name again.
 */
export function TappedPlaceLabel() {
  const place = usePointedPlace(placeAlong);
  if (!place) return null;
  return (
    <ModelHtml
      position={[place.x, place.labelY, place.z]}
      center
      zIndexRange={[20, 11]}
    >
      <p className="pointer-events-none rounded-lg bg-stone-800/90 px-2.5 py-1 text-center text-xs whitespace-nowrap text-white shadow-sm select-none">
        <span className="block font-semibold">{place.name}</span>
        <span className="block text-stone-200">{place.size}</span>
      </p>
    </ModelHtml>
  );
}

function placeAlong(ray: PointerRay) {
  return placeHitByRay(ray, SLICE_PLACES);
}
