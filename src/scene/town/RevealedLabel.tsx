import { useThree } from "@react-three/fiber";
import { useEffect, useState } from "react";
import type { Camera } from "three";
import { Raycaster, Vector2 } from "three";
import { distanceToLabel, isWithinRange, LABEL_RANGES } from "./labelRanges";
import type { NamedPlaceBox } from "./placeBoxes";
import { PLACE_BOXES } from "./placeBoxes";
import { placeHitByRay } from "./placeHitByRay";
import type { Label } from "./placeLabels";
import { DETAIL_LABELS, PLACE_LABELS } from "./placeLabels";
import { PlaceLabel } from "./PlaceLabel";

/** How far a finger may move, in pixels, and still count as a tap rather than a drag. */
const TAP_SLOP_PX = 8;

/** How far, in metres, a place's own label may stand from the middle of its box. */
const OWN_LABEL_REACH_M = 60;

const RANGED_LABELS = [
  ...PLACE_LABELS.map((label) => ({ label, range: LABEL_RANGES.place })),
  ...DETAIL_LABELS.map((label) => ({ label, range: LABEL_RANGES.detail })),
];

/**
 * Names the building, ground, spaceship or tram stop under the mouse pointer, or the one the viewer taps on a touch screen,
 * when its own name is not already showing.
 * A tap on anything else hides the name again.
 */
export function RevealedLabel() {
  const [label, setLabel] = useState<Label>();
  const canvas = useThree((state) => state.gl.domElement);
  // The orbit controls capture the pointer on the canvas's container, so a press ends there rather than on the canvas.
  const surface = canvas.parentElement ?? canvas;
  const camera = useThree((state) => state.camera);

  useEffect(() => {
    const reveal = (event: PointerEvent) =>
      setLabel(hiddenLabelAt(event, camera, canvas));
    const revealOnHover = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.buttons === 0) reveal(event);
    };
    // A finger lifting also leaves the surface, so only the mouse leaving hides the name.
    const hide = (event: PointerEvent) => {
      if (event.pointerType === "mouse") setLabel(undefined);
    };
    const removeTapListeners = onTap(surface, reveal);
    surface.addEventListener("pointermove", revealOnHover);
    surface.addEventListener("pointerleave", hide);
    return () => {
      removeTapListeners();
      surface.removeEventListener("pointermove", revealOnHover);
      surface.removeEventListener("pointerleave", hide);
    };
  }, [camera, canvas, surface]);

  return label ? <PlaceLabel label={label} look="revealed" /> : null;
}

/**
 * Calls `handleTap` on each touch or pen press that lifts without moving, and without a second finger joining it.
 * Returns a function that stops listening.
 */
function onTap(element: HTMLElement, handleTap: (event: PointerEvent) => void) {
  let start: { x: number; y: number } | undefined;
  const recordStart = (event: PointerEvent) => {
    start = event.isPrimary
      ? { x: event.clientX, y: event.clientY }
      : undefined;
  };
  const tapIfStill = (event: PointerEvent) => {
    if (event.pointerType === "mouse" || !event.isPrimary || !start) return;
    const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y);
    if (moved <= TAP_SLOP_PX) handleTap(event);
  };
  element.addEventListener("pointerdown", recordStart);
  element.addEventListener("pointerup", tapIfStill);
  return () => {
    element.removeEventListener("pointerdown", recordStart);
    element.removeEventListener("pointerup", tapIfStill);
  };
}

const raycaster = new Raycaster();
const pointer = new Vector2();

/** Finds the place under the pointer and returns its label, unless that place's own label is already showing. */
function hiddenLabelAt(
  event: PointerEvent,
  camera: Camera,
  canvas: HTMLCanvasElement,
) {
  const bounds = canvas.getBoundingClientRect();
  pointer.set(
    ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
    -((event.clientY - bounds.top) / bounds.height) * 2 + 1,
  );
  raycaster.setFromCamera(pointer, camera);
  const { origin, direction } = raycaster.ray;
  const place = placeHitByRay(
    { origin: origin.toArray(), direction: direction.toArray() },
    PLACE_BOXES,
  );
  if (!place || isOwnLabelShown(place, camera)) return undefined;
  return place.label;
}

function isOwnLabelShown(place: NamedPlaceBox, camera: Camera) {
  return RANGED_LABELS.some(
    ({ label, range }) =>
      label.name === place.name &&
      Math.hypot(label.x - place.x, label.z - place.z) < OWN_LABEL_REACH_M &&
      isWithinRange(range, distanceToLabel(camera.position, label)),
  );
}
