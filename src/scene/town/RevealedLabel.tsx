import { useThree } from "@react-three/fiber";
import { useEffect, useState } from "react";
import type { Camera } from "three";
import { Vector3 } from "three";
import type { LabelRange } from "./labelRanges";
import { distanceToLabel, isWithinRange, LABEL_RANGES } from "./labelRanges";
import { labelNearPointer } from "./labelNearPointer";
import type { Label } from "./placeLabels";
import { DETAIL_LABELS, PLACE_LABELS } from "./placeLabels";
import { PlaceLabel } from "./PlaceLabel";

/** How far from a place, in screen pixels, the pointer or a tap still reveals its name. */
const REACH_PX = 36;

/** How far a finger may move, in pixels, and still count as a tap rather than a drag. */
const TAP_SLOP_PX = 8;

const RANGED_LABELS = [
  ...PLACE_LABELS.map((label) => ({ label, range: LABEL_RANGES.place })),
  ...DETAIL_LABELS.map((label) => ({ label, range: LABEL_RANGES.detail })),
];

/**
 * Names a place that is too far away to be named, while the mouse pointer rests on it, or after the viewer taps it on a touch screen.
 * A tap away from any place hides the name again.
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
    const hide = () => setLabel(undefined);
    const removeTapListeners = onTap(surface, reveal);
    surface.addEventListener("pointermove", revealOnHover);
    surface.addEventListener("pointerleave", hide);
    return () => {
      removeTapListeners();
      surface.removeEventListener("pointermove", revealOnHover);
      surface.removeEventListener("pointerleave", hide);
    };
  }, [camera, canvas, surface]);

  return label ? <PlaceLabel label={label} /> : null;
}

/** Calls `handleTap` on each touch or pen press that lifts without moving. Returns a function that stops listening. */
function onTap(element: HTMLElement, handleTap: (event: PointerEvent) => void) {
  let start: { x: number; y: number } | undefined;
  const recordStart = (event: PointerEvent) => {
    start = event.isPrimary
      ? { x: event.clientX, y: event.clientY }
      : undefined;
  };
  const tapIfStill = (event: PointerEvent) => {
    if (event.pointerType === "mouse" || !start) return;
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

/** Finds the label, among those hidden at the camera's distance, that is drawn nearest the pointer. */
function hiddenLabelAt(
  event: PointerEvent,
  camera: Camera,
  canvas: HTMLCanvasElement,
) {
  const bounds = canvas.getBoundingClientRect();
  const pointer = {
    x: event.clientX - bounds.left,
    y: event.clientY - bounds.top,
  };
  const candidates = RANGED_LABELS.filter(
    ({ label, range }) => !isShown(label, range, camera),
  ).map(({ label }) => ({
    label,
    onScreen: screenPoint(label, camera, bounds),
  }));
  return labelNearPointer(candidates, pointer, REACH_PX);
}

function isShown(label: Label, range: LabelRange, camera: Camera) {
  return isWithinRange(range, distanceToLabel(camera.position, label));
}

const projected = new Vector3();

/** Returns where a label is drawn on the canvas, or undefined when it is behind the camera or beyond its far plane. */
function screenPoint(label: Label, camera: Camera, bounds: DOMRect) {
  projected.set(label.x, label.y ?? 12, label.z).project(camera);
  if (Math.abs(projected.z) > 1) return undefined;
  return {
    x: ((projected.x + 1) / 2) * bounds.width,
    y: ((1 - projected.y) / 2) * bounds.height,
  };
}
