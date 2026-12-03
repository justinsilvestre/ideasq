import { useEffect, useMemo } from "react";
import { BackSide, BufferAttribute, Color, SphereGeometry } from "three";

const RADIUS_M = 40_000;
const ZENITH_COLOUR = "#5d93cf";
const HORIZON_COLOUR = "#c9dbea";

/** How quickly the sky deepens from the horizon's haze to the blue overhead; smaller values deepen it sooner. */
const DEEPENING = 0.45;

/** Draws the sky as a dome that shades from hazy pale blue at the horizon to a deeper blue overhead. */
export function SkyDome({ horizonColour = HORIZON_COLOUR }) {
  const geometry = useMemo(
    () => createSkyGeometry(horizonColour),
    [horizonColour],
  );
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <mesh geometry={geometry}>
      <meshBasicMaterial
        vertexColors
        side={BackSide}
        fog={false}
        toneMapped={false}
        depthWrite={false}
      />
    </mesh>
  );
}

function createSkyGeometry(horizonColour: string) {
  const geometry = new SphereGeometry(RADIUS_M, 32, 16);
  const positions = geometry.attributes.position!;
  const colours = new Float32Array(positions.count * 3);
  const [horizon, zenith] = [
    new Color(horizonColour),
    new Color(ZENITH_COLOUR),
  ];
  const colour = new Color();
  for (let index = 0; index < positions.count; index++) {
    const height = Math.max(positions.getY(index) / RADIUS_M, 0);
    colour.lerpColors(horizon, zenith, height ** DEEPENING);
    colour.toArray(colours, index * 3);
  }
  geometry.setAttribute("color", new BufferAttribute(colours, 3));
  return geometry;
}
