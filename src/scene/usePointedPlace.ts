import { useThree } from "@react-three/fiber";
import { useEffect, useState } from "react";
import type { Camera } from "three";
import { Raycaster, Vector2 } from "three";

/** How far a finger may move, in pixels, and still count as a tap rather than a drag. */
const TAP_SLOP_PX = 8;

type Vector = readonly [number, number, number];

/** A ray from the camera through the point on the screen that the viewer pointed at or tapped. */
export type PointerRay = { origin: Vector; direction: Vector };

/**
 * Returns what `findPlace` finds under the mouse pointer, or under the viewer's last tap on a touch screen.
 * A tap that finds nothing clears it, and so does the mouse leaving the view.
 * Dragging or pinching to move the view does not count as a tap.
 * `findPlace` should keep the same identity from one render to the next.
 */
export function usePointedPlace<Place>(
  findPlace: (ray: PointerRay, camera: Camera) => Place | undefined,
) {
  const [place, setPlace] = useState<Place>();
  const canvas = useThree((state) => state.gl.domElement);
  // The orbit controls capture the pointer on the canvas's container, so a press ends there rather than on the canvas.
  const surface = canvas.parentElement ?? canvas;
  const camera = useThree((state) => state.camera);

  useEffect(() => {
    const reveal = (event: PointerEvent) =>
      setPlace(findPlace(pointerRay(event, camera, canvas), camera));
    const revealOnHover = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.buttons === 0) reveal(event);
    };
    // A finger lifting also leaves the surface, so only the mouse leaving clears the place.
    const hide = (event: PointerEvent) => {
      if (event.pointerType === "mouse") setPlace(undefined);
    };
    const removeTapListeners = onTap(surface, reveal);
    surface.addEventListener("pointermove", revealOnHover);
    surface.addEventListener("pointerleave", hide);
    return () => {
      removeTapListeners();
      surface.removeEventListener("pointermove", revealOnHover);
      surface.removeEventListener("pointerleave", hide);
    };
  }, [camera, canvas, surface, findPlace]);

  return place;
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

function pointerRay(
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
  return {
    origin: origin.toArray(),
    direction: direction.toArray(),
  } satisfies PointerRay;
}
