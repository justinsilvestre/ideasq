/** People in the settlement. */
export const POPULATION = 10_000;

/** Radius of the town's built area, in metres. See docs/layout-plan.md. */
export const TOWN_RADIUS_M = 470;

/** The longest walk the plan allows: ten minutes at an older adult's 0.8 m/s, which is also the town's radius. */
export const LONGEST_WALK_M = TOWN_RADIUS_M;

/** Number of neighbourhoods surrounding the central square. */
export const NEIGHBOURHOOD_COUNT = 10;

/** People in each house group, as fixed by the neighbourhood slice. */
export const HOUSE_GROUP_SIZE = 96;

/** House groups in the whole town, about 104. */
export const HOUSE_GROUP_COUNT = Math.round(POPULATION / HOUSE_GROUP_SIZE);

/**
 * Angle of the first boundary between neighbourhoods, measured from east toward south.
 * It turns the sectors so that a greenway runs due south to the lake and an avenue runs due north to the terraces.
 */
export const SECTOR_START_ANGLE = Math.PI / 10;

/** Width of the avenues from the centre, wide enough for emergency vehicles. */
export const MAIN_PATH_WIDTH_M = 10;

/** Width of the lanes that delivery vans use, as in the neighbourhood slice. */
export const LANE_WIDTH_M = 6;

/** How far the House of Spirits' largest room reaches from its centre. The plan leaves the rooms unsized. */
export const HOUSE_OF_SPIRITS_RADIUS_M = 30;

/** Radius of the paved central square, which holds the House of Spirits and, on its north side, the parliament. */
export const CENTRAL_SQUARE_RADIUS_M = 82;

/** Width of the street around the square, which walkers and delivery vans share with the tram. */
export const SQUARE_RING_WIDTH_M = 8;

/** The town-wide buildings stand between these distances from the centre. */
export const CIVIC_RING = {
  innerRadius: CENTRAL_SQUARE_RADIUS_M + SQUARE_RING_WIDTH_M + 1,
  outerRadius: 182,
};

/** The middle of the plan's 0.5–1 ha of open gathering ground. */
export const GATHERING_GROUND_M2 = 7_500;

/** House groups stand beyond this distance from the centre, across a lane from the town-wide buildings. */
export const HOUSE_GROUP_INNER_LIMIT_M = CIVIC_RING.outerRadius + LANE_WIDTH_M;
