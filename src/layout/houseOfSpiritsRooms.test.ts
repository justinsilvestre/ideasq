import { describe, expect, it } from "vitest";
import { houseOfSpiritsRooms } from "./houseOfSpiritsRooms";

describe("houseOfSpiritsRooms", () => {
  it("returns twelve rooms", () => {
    expect(houseOfSpiritsRooms(30)).toHaveLength(12);
  });

  it("gives each room 30° of the circle", () => {
    const [first, second] = houseOfSpiritsRooms(30);
    expect((second?.centreAngle ?? 0) - (first?.centreAngle ?? 0)).toBeCloseTo(
      Math.PI / 6,
    );
  });

  it("points the first room north", () => {
    expect(houseOfSpiritsRooms(30)[0]?.centreAngle).toBeCloseTo(
      (3 * Math.PI) / 2,
    );
  });

  it("makes the largest room reach the given radius", () => {
    const reaches = houseOfSpiritsRooms(30).map((room) => room.outerRadius);
    expect(Math.max(...reaches)).toBeCloseTo(30);
  });

  it("starts every room at the same distance from the centre", () => {
    const starts = new Set(houseOfSpiritsRooms(30).map((r) => r.innerRadius));
    expect(starts.size).toBe(1);
  });

  it("has five large halls", () => {
    const halls = houseOfSpiritsRooms(30).filter((r) => r.kind === "large");
    expect(halls).toHaveLength(5);
  });
});
