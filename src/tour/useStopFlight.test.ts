import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { CameraView } from "./CameraView";
import { useStopFlight } from "./useStopFlight";

const courtView = {
  position: [1, 2, 3],
  target: [0, 0, 0],
} satisfies CameraView;

const parliamentView = {
  position: [4, 5, 6],
  target: [0, 0, 0],
} satisfies CameraView;

function renderFlight(stop: { view?: CameraView }) {
  return renderHook(({ stop }) => useStopFlight(stop), {
    initialProps: { stop },
  });
}

describe("useStopFlight", () => {
  it("flies to the stop's view", () => {
    const { result } = renderFlight({ view: courtView });
    expect(result.current.flight.view).toBe(courtView);
  });

  describe("when the stop changes", () => {
    it("flies to the new stop's view", () => {
      const { result, rerender } = renderFlight({ view: courtView });
      rerender({ stop: { view: parliamentView } });
      expect(result.current.flight.view).toBe(parliamentView);
    });
  });

  describe("when the view is reset", () => {
    it("starts a new flight", () => {
      const { result } = renderFlight({ view: courtView });
      const flightBefore = result.current.flight;
      act(() => result.current.resetView());
      expect(result.current.flight).not.toBe(flightBefore);
    });

    it("flies back to the stop's view", () => {
      const { result } = renderFlight({ view: courtView });
      act(() => result.current.resetView());
      expect(result.current.flight.view).toBe(courtView);
    });
  });

  describe("when the component re-renders with the same stop", () => {
    it("keeps the current flight", () => {
      const stop = { view: courtView };
      const { result, rerender } = renderFlight(stop);
      const flightBefore = result.current.flight;
      rerender({ stop });
      expect(result.current.flight).toBe(flightBefore);
    });
  });
});
