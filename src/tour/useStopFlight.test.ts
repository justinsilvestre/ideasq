import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { CameraView } from "./CameraView";
import type { Footprint } from "./Footprint";
import { useStopFlight } from "./useStopFlight";

const courtView = {
  position: [1, 2, 3],
  target: [0, 0, 0],
} satisfies CameraView;

const parliamentView = {
  position: [4, 5, 6],
  target: [0, 0, 0],
} satisfies CameraView;

const BUILDING = { x: 0, z: 0, width: 20, depth: 10, rotation: 0, height: 8 };

/** Two buildings far apart, so that each stands in a group of its own. */
const SPREAD_OUT = [
  { ...BUILDING, z: 300 },
  { ...BUILDING, z: -300 },
];

function renderFlight(stop: {
  view?: CameraView;
  footprints?: readonly Footprint[];
}) {
  return renderHook(({ stop }) => useStopFlight(stop), {
    initialProps: { stop: { footprints: [], ...stop } },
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
      rerender({ stop: { view: parliamentView, footprints: [] } });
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
      const { result, rerender } = renderFlight({ view: courtView });
      const stop = { view: courtView, footprints: [] };
      rerender({ stop });
      const flightBefore = result.current.flight;
      rerender({ stop });
      expect(result.current.flight).toBe(flightBefore);
    });
  });

  describe("when the stop's buildings stand in one group", () => {
    it("offers no groups to zoom in on", () => {
      const { result } = renderFlight({
        view: courtView,
        footprints: [BUILDING],
      });
      expect(result.current.groups).toEqual([]);
    });
  });

  describe("when the viewer zooms in on one of several groups", () => {
    it("flies to a view of that group", () => {
      const { result } = renderFlight({
        view: courtView,
        footprints: SPREAD_OUT,
      });
      act(() => result.current.zoomIn(1));
      expect(result.current.flight.view?.target[2]).toBeCloseTo(-300, -1);
    });

    it("remembers the group", () => {
      const { result } = renderFlight({
        view: courtView,
        footprints: SPREAD_OUT,
      });
      act(() => result.current.zoomIn(1));
      expect(result.current.zoomedGroup).toBe(1);
    });

    it("flies back to the whole stop on zooming out", () => {
      const { result } = renderFlight({
        view: courtView,
        footprints: SPREAD_OUT,
      });
      act(() => result.current.zoomIn(1));
      act(() => result.current.zoomOut());
      expect(result.current.flight.view).toBe(courtView);
    });

    it("returns to the group when the view is reset", () => {
      const { result } = renderFlight({
        view: courtView,
        footprints: SPREAD_OUT,
      });
      act(() => result.current.zoomIn(1));
      act(() => result.current.resetView());
      expect(result.current.zoomedGroup).toBe(1);
    });

    it("forgets the group on moving to another stop", () => {
      const { result, rerender } = renderFlight({
        view: courtView,
        footprints: SPREAD_OUT,
      });
      act(() => result.current.zoomIn(1));
      rerender({ stop: { view: parliamentView, footprints: [] } });
      expect(result.current.zoomedGroup).toBeUndefined();
    });
  });
});
