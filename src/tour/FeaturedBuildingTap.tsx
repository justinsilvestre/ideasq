import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import type { Camera, Object3D } from "three";
import { Raycaster, Vector2 } from "three";
import type { Footprint } from "./Footprint";
import { groupNearest } from "./neighbourGroups";

/** How far a pointer may move, in pixels, and still count as a tap or click rather than a drag. */
const TAP_SLOP_PX = 8;

/**
 * Listens for taps and clicks on the featured models, and reports which of `groups` holds the building nearest the spot.
 * Rendered inside the canvas. It listens only while there are groups to choose between.
 */
export function FeaturedBuildingTap({
  models,
  groups,
  onTapGroup,
}: {
  models: readonly string[];
  groups: readonly (readonly Footprint[])[];
  onTapGroup: (group: number) => void;
}) {
  const { camera, gl, scene } = useThree();
  useEffect(() => {
    if (groups.length === 0) return;
    const canvas = gl.domElement;
    // The orbit controls capture the pointer on the canvas's container, so a press ends there rather than on the canvas.
    const surface = canvas.parentElement ?? canvas;
    const tapGroup = (event: PointerEvent) => {
      const meshes = models.flatMap((model) =>
        scene.getObjectsByProperty("name", model),
      );
      const hit = firstHit(meshes, pointerOn(canvas, event), camera);
      if (hit) onTapGroup(groupNearest(groups, hit.x, hit.z));
    };
    return onStillPress(surface, tapGroup);
  }, [camera, gl, scene, models, groups, onTapGroup]);
  return null;
}

/** Calls `handlePress` on each primary press that lifts without moving. Returns a function that stops listening. */
function onStillPress(
  element: HTMLElement,
  handlePress: (event: PointerEvent) => void,
) {
  let start: { x: number; y: number } | undefined;
  const recordStart = (event: PointerEvent) => {
    start = event.isPrimary
      ? { x: event.clientX, y: event.clientY }
      : undefined;
  };
  const pressIfStill = (event: PointerEvent) => {
    if (!event.isPrimary || !start) return;
    const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y);
    if (moved <= TAP_SLOP_PX) handlePress(event);
  };
  element.addEventListener("pointerdown", recordStart);
  element.addEventListener("pointerup", pressIfStill);
  return () => {
    element.removeEventListener("pointerdown", recordStart);
    element.removeEventListener("pointerup", pressIfStill);
  };
}

const raycaster = new Raycaster();

function pointerOn(canvas: HTMLCanvasElement, event: PointerEvent) {
  const bounds = canvas.getBoundingClientRect();
  return new Vector2(
    ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
    -((event.clientY - bounds.top) / bounds.height) * 2 + 1,
  );
}

function firstHit(meshes: Object3D[], pointer: Vector2, camera: Camera) {
  raycaster.setFromCamera(pointer, camera);
  return raycaster.intersectObjects(meshes, true)[0]?.point;
}
