type Point = readonly [x: number, y: number, z: number];

/** Where the camera stands and the point it looks at, in metres, with x running east, y up and z south. */
export type CameraView = { position: Point; target: Point };
