import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Group, LineSegments, Mesh } from "three";
import {
  BoxGeometry,
  Color,
  EdgesGeometry,
  LineBasicMaterial,
  MeshBasicMaterial,
  NotEqualStencilFunc,
  PlaneGeometry,
  ReplaceStencilOp,
  ShaderMaterial,
} from "three";
import type { Footprint } from "./Footprint";

const VEIL_COLOUR = "#dbe4ec";
const VEIL_OPACITY = 0.45;
const OUTLINE_COLOUR = "#f59e0b";
const FADE_SECONDS = 0.4;

/** The stencil value marking pixels where a featured building shows through the veil. */
const FEATURED = 1;

/** Draw order after the opaque and ordinary transparent scene: mask, then veil, then outline. */
const MASK_ORDER = 1000;
const VEIL_ORDER = 1001;
const OUTLINE_ORDER = 1002;

/** How far the mask boxes sink below the ground, so that their bases do not flicker against it. */
const SINK_M = 1;

/**
 * Highlights the buildings standing on the given footprints, outlining them and veiling the rest of the scene.
 * The renderer must have a stencil buffer.
 */
export function TourHighlight({
  footprints,
}: {
  footprints: readonly Footprint[];
}) {
  const [shown, setShown] = useState(footprints);
  if (footprints.length > 0 && footprints !== shown) setShown(footprints);

  const resources = useMemo(() => createResources(), []);
  useEffect(() => () => disposeResources(resources), [resources]);

  const groupRef = useRef<Group>(null);
  const veilRef = useRef<Mesh<PlaneGeometry, ShaderMaterial>>(null);
  // The outlines share one material, so setting the first one's opacity fades them all.
  const outlineRef =
    useRef<LineSegments<EdgesGeometry, LineBasicMaterial>>(null);
  const fade = useRef(0);
  useFrame((_, delta) => {
    const target = footprints.length > 0 ? 1 : 0;
    const step = Math.sign(target - fade.current) * (delta / FADE_SECONDS);
    fade.current = Math.min(Math.max(fade.current + step, 0), 1);
    const veilOpacity = veilRef.current?.material.uniforms.opacity;
    if (veilOpacity) veilOpacity.value = fade.current * VEIL_OPACITY;
    if (outlineRef.current) outlineRef.current.material.opacity = fade.current;
    if (groupRef.current) groupRef.current.visible = fade.current > 0;
  });

  if (shown.length === 0) return null;
  const pad = paddingFor(shown);
  return (
    <group ref={groupRef} visible={false}>
      {shown.map((footprint, index) => (
        <group
          key={index}
          position={[footprint.x, -SINK_M, footprint.z]}
          rotation={[0, footprint.rotation, 0]}
          scale={[
            footprint.width + 2 * pad,
            footprint.height + pad + SINK_M,
            footprint.depth + 2 * pad,
          ]}
        >
          <mesh
            geometry={resources.box}
            material={resources.mask}
            renderOrder={MASK_ORDER}
            dispose={null}
          />
          <lineSegments
            ref={index === 0 ? outlineRef : undefined}
            geometry={resources.edges}
            material={resources.outline}
            renderOrder={OUTLINE_ORDER}
            dispose={null}
          />
        </group>
      ))}
      <mesh
        ref={veilRef}
        geometry={resources.screen}
        material={resources.veil}
        renderOrder={VEIL_ORDER}
        frustumCulled={false}
        dispose={null}
      />
    </group>
  );
}

/**
 * Returns how far the highlight extends beyond each building, in metres.
 * It grows with the spread of the footprints, so that small buildings seen from far away still stand out.
 */
function paddingFor(footprints: readonly Footprint[]) {
  const xs = footprints.map(({ x }) => x);
  const zs = footprints.map(({ z }) => z);
  const middleX = (Math.min(...xs) + Math.max(...xs)) / 2;
  const middleZ = (Math.min(...zs) + Math.max(...zs)) / 2;
  const spread = Math.max(
    ...footprints.map(
      ({ x, z, width, depth }) =>
        Math.hypot(x - middleX, z - middleZ) + Math.hypot(width, depth) / 2,
    ),
  );
  return Math.min(Math.max(spread * 0.03, 3), 14);
}

function createResources() {
  const box = new BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
  return {
    box,
    edges: new EdgesGeometry(box),
    screen: new PlaneGeometry(2, 2),
    mask: new MeshBasicMaterial({
      colorWrite: false,
      depthWrite: false,
      transparent: true,
      stencilWrite: true,
      stencilRef: FEATURED,
      stencilZPass: ReplaceStencilOp,
    }),
    veil: veilMaterial(),
    outline: new LineBasicMaterial({
      color: OUTLINE_COLOUR,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    }),
  };
}

/** Returns a material that covers the whole screen in haze, except where the stencil marks a featured building. */
function veilMaterial() {
  return new ShaderMaterial({
    uniforms: {
      colour: { value: new Color(VEIL_COLOUR) },
      opacity: { value: 0 },
    },
    vertexShader: /* glsl */ `
      void main() {
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 colour;
      uniform float opacity;
      void main() {
        gl_FragColor = vec4(colour, opacity);
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    stencilWrite: true,
    stencilRef: FEATURED,
    stencilFunc: NotEqualStencilFunc,
  });
}

function disposeResources(resources: ReturnType<typeof createResources>) {
  for (const resource of Object.values(resources)) resource.dispose();
}
