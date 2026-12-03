/** People in the settlement. */
export const POPULATION = 10_000;

/** Radius of the town's built area, in metres. See docs/layout-plan.md. */
export const TOWN_RADIUS_M = 470;

/** Number of neighbourhoods surrounding the central square. */
export const NEIGHBOURHOOD_COUNT = 10;

/** People in each house group, as fixed by the neighbourhood slice. */
export const HOUSE_GROUP_SIZE = 96;

/** House groups in the whole town, about 104. */
export const HOUSE_GROUP_COUNT = Math.round(POPULATION / HOUSE_GROUP_SIZE);

/**
 * Angle of the first boundary between neighbourhoods, measured from east toward south.
 * It turns the sectors so that a main path runs along every other boundary, and none heads straight into the lake.
 */
export const SECTOR_START_ANGLE = Math.PI / 10;

/** Width of the main paths from the centre, wide enough for emergency vehicles. */
export const MAIN_PATH_WIDTH_M = 10;

/** Width of the ring roads and lanes, as in the neighbourhood slice. */
export const RING_ROAD_WIDTH_M = 6;

/** How far the House of Spirits' largest room reaches from its centre. The plan leaves the rooms unsized. */
export const HOUSE_OF_SPIRITS_RADIUS_M = 30;

/** The parliament is a round building, after the round table of Liechtenstein's Landtag. Its size is our choice. */
export const PARLIAMENT_RADIUS_M = 16;
export const PARLIAMENT_WALL_HEIGHT_M = 14;

/** Room to walk between the House of Spirits, the parliament and the square's edge. */
const SQUARE_WALKWAY_M = 3;

/** Radius of the paved central square, holding the House of Spirits and, beside it, the parliament. */
export const CENTRAL_SQUARE_RADIUS_M =
  HOUSE_OF_SPIRITS_RADIUS_M + 2 * PARLIAMENT_RADIUS_M + 2 * SQUARE_WALKWAY_M;

/** The middle of the plan's 0.5–1 ha of open gathering ground. */
export const GATHERING_GROUND_M2 = 7_500;

/** House groups stand beyond this distance from the centre; the town-wide buildings stand within it. */
export const HOUSE_GROUP_INNER_LIMIT_M = 190;
