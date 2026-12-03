import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type { Camera, Vector3 } from "three";
import { animationSeconds } from "./animationSeconds";
import type { CameraView } from "./CameraView";
import { easeInOut, interpolateView } from "./glideProgress";

const GLIDE_SECONDS = 2.2;

/** The parts of the orbit controls that a glide moves. */
type OrbitControls = { target: Vector3; enabled: boolean; update(): void };

type Glide = { from: CameraView; to: CameraView; elapsed: number };

/**
 * A request to fly the camera to `view`, or back to the site's opening view when there is none.
 * Each new request object starts a new flight, even to the view the camera is already at.
 */
export type Flight = { view?: CameraView };

/**
 * Glides the camera and the orbit controls' target as each `flight` asks.
 * Orbiting is paused during a glide and resumes once it ends.
 * Mount only one, so that flights requested from different places do not compete.
 */
export function CameraFlight({ flight }: { flight: Flight }) {
  const requestedFlight = useRef<Flight>(undefined);
  const openingView = useRef<CameraView>(undefined);
  const glide = useRef<Glide>(undefined);

  useEffect(() => {
    requestedFlight.current = flight;
  }, [flight]);

  useFrame((state, delta) => {
    const controls = state.controls as unknown as OrbitControls | null;
    if (!controls) return;
    const { camera } = state;
    if (requestedFlight.current) {
      openingView.current ??= currentView(camera, controls);
      const to = requestedFlight.current.view ?? openingView.current;
      glide.current = { from: currentView(camera, controls), to, elapsed: 0 };
      requestedFlight.current = undefined;
      controls.enabled = false;
    }
    if (!glide.current) return;
    glide.current.elapsed += animationSeconds(delta);
    const progress = prefersReducedMotion()
      ? 1
      : glide.current.elapsed / GLIDE_SECONDS;
    const { from, to } = glide.current;
    applyView(interpolateView(from, to, easeInOut(progress)), camera, controls);
    if (progress < 1) return;
    glide.current = undefined;
    controls.enabled = true;
  });

  return null;
}

function currentView(camera: Camera, controls: OrbitControls) {
  return {
    position: camera.position.toArray(),
    target: controls.target.toArray(),
  } satisfies CameraView;
}

function applyView(view: CameraView, camera: Camera, controls: OrbitControls) {
  camera.position.set(...view.position);
  controls.target.set(...view.target);
  controls.update();
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
