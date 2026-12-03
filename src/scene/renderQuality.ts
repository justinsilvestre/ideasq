/** Screens whose shorter side is narrower than this, in CSS pixels, belong to phones. */
const PHONE_SHORT_SIDE_PX = 600;

const FULL = { maxDpr: 2, castsShadows: true, shadowMapSize: 4096 };
const PHONE = { maxDpr: 1.5, castsShadows: true, shadowMapSize: 2048 };
const PHONE_STRUGGLING = {
  maxDpr: 1,
  castsShadows: false,
  shadowMapSize: 2048,
};

/**
 * Chooses how finely to draw the scene on a device.
 * Phones draw fewer pixels and coarser shadows, and give up shadows altogether once `hasFrameRateDropped`.
 * Computers keep full quality, so that a presentation never changes its look partway through.
 */
export function renderQuality(
  device: { isCoarsePointer: boolean; shortSidePx: number },
  hasFrameRateDropped: boolean,
) {
  const isPhone =
    device.isCoarsePointer && device.shortSidePx < PHONE_SHORT_SIDE_PX;
  if (!isPhone) return FULL;
  return hasFrameRateDropped ? PHONE_STRUGGLING : PHONE;
}
