import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useState } from "react";
import { renderQuality } from "./renderQuality";

/**
 * Returns how finely to draw the scene on this device, and a function to call when the frame rate drops.
 * Applies the device-pixel-ratio cap to the canvas as the quality changes.
 */
export function useRenderQuality() {
  const [hasFrameRateDropped, setHasFrameRateDropped] = useState(false);
  const quality = renderQuality(currentDevice(), hasFrameRateDropped);
  const setDpr = useThree((state) => state.setDpr);
  useLayoutEffect(() => {
    setDpr(Math.min(window.devicePixelRatio, quality.maxDpr));
  }, [setDpr, quality.maxDpr]);
  return { quality, lowerQuality: () => setHasFrameRateDropped(true) };
}

function currentDevice() {
  return {
    isCoarsePointer: window.matchMedia("(pointer: coarse)").matches,
    shortSidePx: Math.min(window.screen.width, window.screen.height),
  };
}
