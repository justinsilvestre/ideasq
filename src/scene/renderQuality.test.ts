import { describe, expect, it } from "vitest";
import { renderQuality } from "./renderQuality";

const computer = { isCoarsePointer: false, shortSidePx: 1080 };
const phone = { isCoarsePointer: true, shortSidePx: 390 };
const tablet = { isCoarsePointer: true, shortSidePx: 820 };

describe("renderQuality", () => {
  describe("on a computer", () => {
    it("draws at up to two device pixels per CSS pixel", () => {
      expect(renderQuality(computer, false).maxDpr).toBe(2);
    });

    it("uses the sharpest shadows", () => {
      expect(renderQuality(computer, false).shadowMapSize).toBe(4096);
    });

    it("keeps its quality when the frame rate drops", () => {
      expect(renderQuality(computer, true)).toEqual(
        renderQuality(computer, false),
      );
    });
  });

  describe("on a tablet", () => {
    it("draws as a computer does", () => {
      expect(renderQuality(tablet, false)).toEqual(
        renderQuality(computer, false),
      );
    });
  });

  describe("on a phone", () => {
    it("draws at no more than one and a half device pixels per CSS pixel", () => {
      expect(renderQuality(phone, false).maxDpr).toBe(1.5);
    });

    it("casts shadows", () => {
      expect(renderQuality(phone, false).castsShadows).toBe(true);
    });

    it("uses coarser shadows", () => {
      expect(renderQuality(phone, false).shadowMapSize).toBe(2048);
    });
  });

  describe("on a phone whose frame rate has dropped", () => {
    it("draws at one device pixel per CSS pixel", () => {
      expect(renderQuality(phone, true).maxDpr).toBe(1);
    });

    it("casts no shadows", () => {
      expect(renderQuality(phone, true).castsShadows).toBe(false);
    });
  });
});
