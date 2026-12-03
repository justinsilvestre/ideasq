import type { Site } from "../layout/polarPlacement";

/** A featured building's footprint, centred on its site, and the height of its highest point. */
export type Footprint = Site & { width: number; depth: number; height: number };
