import type { Site } from "../layout/polarPlacement";

/** A rectangle on the ground, centred on its site and turned with it, `width` along its own x and `depth` along its own z. */
export type Footprint = Site & { width: number; depth: number };
