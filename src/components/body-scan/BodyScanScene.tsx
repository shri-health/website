"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { scanStops } from "@/content/hmaas";
import { preloadModels, useModel } from "@/components/three/models";
import { networkGeometry } from "./network";
import { damp } from "@/components/three/scrollStory";

/**
 * The body scan: an open-source standing body (CC-BY, see content/credits.ts)
 * in frosted glass, with the nervous and cardiovascular systems and organs inside.
 * A scan ring wraps around the body and glides head to toe; what it has
 * passed lights up, and each part reports as the ring reaches it.
 * The visitor turns the view all the way round (360°, horizontally) with three.js OrbitControls.
 * Illustrative only.
 *
 * Coordinates are metres on the 1.75 m figure: feet at y = 0, facing +z.
 */

type Props = {
  active: boolean;
  /** Called once the body and organs have loaded, so the figure can appear all at once. */
  onReady: () => void;
  reducedMotion: boolean;
  /** Index of the last stop the scan has passed, -1 at the start of a sweep. */
  onProgress: (stop: number, done: boolean) => void;
};

const SCAN = new THREE.Color("#17a589");

const TOP = 1.8;
const BOTTOM = 0.02;
const SWEEP = 8; // seconds head to toe
const HOLD = 3; // seconds showing the finished report
const ease = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * x);
/** Scan height at time t, eased so it starts and stops gently; -1 while the finished report is held. */
const scanAt = (t: number) => {
  const c = t % (SWEEP + HOLD);
  return c < SWEEP ? TOP + (BOTTOM - TOP) * ease(c / SWEEP) : -1;
};

/** Half-width of the body (arms included) at height y, from the model's measurements, so the ring hugs it. */
const WIDTH: [number, number][] = [
  [0, 0.23], [0.3, 0.21], [0.6, 0.2], [0.72, 0.3], [0.8, 0.49], [0.95, 0.47], [1.1, 0.41], [1.26, 0.32], [1.42, 0.24], [1.5, 0.11], [1.62, 0.09], [1.8, 0.07],
];
const halfWidth = (y: number) => {
  for (let i = 1; i < WIDTH.length; i++) {
    const [y1, w1] = WIDTH[i];
    const [y0, w0] = WIDTH[i - 1];
    if (y <= y1) return w0 + (w1 - w0) * ((y - y0) / (y1 - y0));
  }
  return WIDTH[WIDTH.length - 1][1];
};

const TARGET = new THREE.Vector3(0, 0.88, 0);

export default function BodyScanScene(props: Props) {
  return (
    <Canvas frameloop={props.active ? "always" : "never"} dpr={[1, 1.75]} camera={{ fov: 30, near: 0.05, far: 30, position: [0, 0.92, 4.1] }} gl={{ antialias: true, alpha: true }} onCreated={({ gl }) => gl.setClearColor("#ffffff", 0)}>
      <color attach="background" args={["#ffffff"]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[2, 3, 3]} intensity={1.4} />
      <directionalLight position={[-2, 1.5, -2]} intensity={0.5} />
      <Studio />
      <Controls />
      <Scan {...props} />
    </Canvas>
  );
}

/**
 * Turning the view: three.js OrbitControls, horizontally only, all the way
 * round (360°), with damping. No zoom, pan or tilt. Vertical swipes still scroll the page.
 */
function Controls() {
  const { camera, gl } = useThree();
  const controls = useMemo(() => {
    const c = new OrbitControls(camera, gl.domElement);
    c.target.copy(TARGET);
    c.enableZoom = false;
    c.enablePan = false;
    c.enableDamping = true;
    c.dampingFactor = 0.08;
    c.rotateSpeed = 0.7;
    c.update();
    c.minPolarAngle = c.maxPolarAngle = c.getPolarAngle();
    return c;
  }, [camera, gl]);
  useEffect(() => {
    gl.domElement.style.touchAction = "pan-y";
    return () => controls.dispose();
  }, [controls, gl]);
  useFrame(() => controls.update());
  return null;
}

/** Owns the clock and the scan height; children read the shared uniforms. */
function Scan({ reducedMotion, onProgress, onReady }: Props) {
  const scanY = useMemo(() => ({ value: reducedMotion ? -1 : TOP }), [reducedMotion]);
  const time = useMemo(() => ({ value: 0 }), []);
  const last = useRef({ stop: -2, done: false });

  useEffect(() => {
    if (reducedMotion) onProgress(scanStops.length - 1, true);
  }, [reducedMotion, onProgress]);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.elapsedTime;
    time.value = t;
    scanY.value = scanAt(t);
    const done = scanY.value < 0;
    let stop = -1;
    scanStops.forEach((s, i) => (done || scanY.value < s.y) && (stop = i));
    if (stop !== last.current.stop || done !== last.current.done) {
      last.current = { stop, done };
      onProgress(stop, done);
    }
  });

  return (
    <>
      <Suspense fallback={null}>
        <Shell scanY={scanY} />
        <Organs scanY={scanY} time={time} />
        <Ready onReady={onReady} />
      </Suspense>
      <Network time={time} />
      <ScannerRing scanY={scanY} time={time} />
      <Floor />
    </>
  );
}

type Uniform = { value: number };

/** Mounts only after everything inside the same Suspense boundary has loaded. */
function Ready({ onReady }: { onReady: () => void }) {
  useEffect(() => onReady(), [onReady]);
  return null;
}
type V3 = [number, number, number];

/** A brief brightening as the scan crosses this height. */
const flareAt = (scan: number, y: number) => (scan < 0 ? 0 : Math.exp(-(((scan - y) / 0.05) ** 2)));

/* ------------------------------------------------------------ Body */

/**
 * The body as lit, semi-transparent glass (physically based, without the
 * costly transmission pass so it stays smooth on older phones). Only the outer
 * surface is drawn, so front and back read correctly as it turns, and the
 * organs, nerves and vessels show through it. A soft green band of light marks
 * where the scan crosses the body.
 */
function Shell({ scanY }: { scanY: Uniform }) {
  const { object } = useModel("body", { fit: { height: 1.75 }, shadows: false });
  const material = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({
      color: "#d9e6e2",
      roughness: 0.08,
      metalness: 0,
      opacity: 0.42,
      transparent: true,
      depthWrite: false,
      clearcoat: 0.6,
      clearcoatRoughness: 0.15,
      side: THREE.FrontSide,
    });
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uScanY = scanY;
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying float vWorldY;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvWorldY = (modelMatrix * vec4(transformed, 1.0)).y;");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying float vWorldY;\nuniform float uScanY;")
        .replace(
          "#include <emissivemap_fragment>",
          `#include <emissivemap_fragment>
          float scanBand = uScanY < 0.0 ? 0.0 : exp(-pow((vWorldY - uScanY) / 0.016, 2.0));
          float edge = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 3.0);
          totalEmissiveRadiance += vec3(0.09, 0.65, 0.54) * scanBand * 1.4 + vec3(0.06, 0.3, 0.27) * edge * 1.1;`,
        );
    };
    return m;
  }, [scanY]);
  useEffect(() => {
    object.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) m.material = material;
    });
    return () => material.dispose();
  }, [object, material]);
  return <primitive object={object} />;
}

/** A soft studio environment for the glass to reflect. */
function Studio() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

/* ------------------------------------------------------------ Nerves and blood vessels */

/**
 * The nervous and cardiovascular network (see network.ts). Nerves are gold
 * with signals travelling out from the brain; arteries are red with the pulse
 * travelling out from the heart in time with its beat; veins are blue with
 * blood flowing back to the heart.
 */
function Network({ time }: { time: Uniform }) {
  const geometry = useMemo(() => networkGeometry(), []);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uTime: time },
        vertexShader: /* glsl */ `
          attribute float aDist;
          attribute float aSys;
          varying float vDist;
          varying float vSys;
          varying float vShade;
          void main() {
            vDist = aDist;
            vSys = aSys;
            vec3 n = normalize(normalMatrix * normal);
            vShade = 0.6 + 0.4 * max(dot(n, normalize(vec3(0.4, 0.8, 0.6))), 0.0);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: /* glsl */ `
          uniform float uTime;
          varying float vDist;
          varying float vSys;
          varying float vShade;
          void main() {
            vec3 base;
            vec3 glow;
            float wave;
            if (vSys < 0.5) {
              base = vec3(0.86, 0.6, 0.12); glow = vec3(1.0, 0.9, 0.55);
              wave = fract(vDist * 2.2 - uTime * 0.9);
            } else if (vSys < 1.5) {
              base = vec3(0.74, 0.1, 0.12); glow = vec3(1.0, 0.45, 0.4);
              wave = fract(vDist * 1.6 - uTime * 1.1);
            } else {
              base = vec3(0.16, 0.32, 0.68); glow = vec3(0.5, 0.7, 1.0);
              wave = fract(-vDist * 1.6 - uTime * 0.5);
            }
            float pulse = smoothstep(0.0, 0.05, wave) * smoothstep(0.22, 0.05, wave);
            gl_FragColor = vec4(mix(base * vShade, glow, pulse * 0.75), 1.0);
          }`,
      }),
    [time],
  );
  useEffect(() => () => (geometry.dispose(), material.dispose()), [geometry, material]);
  return <mesh geometry={geometry} material={material} />;
}

/* ------------------------------------------------------------ Organs */

/**
 * Anatomical organ models (CC0, see content/credits.ts) at real sizes and
 * positions. `at` is where the bottom centre of the organ sits; `mirror`
 * flips it left to right (the left kidney); `turn` rotates it about the
 * vertical axis. Each keeps its own colours and glows briefly as the scan passes.
 */
type Organ = { id: string; model: "organ-brain" | "organ-heart" | "organ-lungs" | "organ-liver" | "organ-kidney" | "organ-stomach"; fit: { height?: number; width?: number; depth?: number }; at: V3; y: number; turn?: number; mirror?: boolean };

const organs: Organ[] = [
  { id: "brain", model: "organ-brain", fit: { width: 0.13 }, at: [0, 1.578, -0.008], y: 1.64 },
  { id: "lungs", model: "organ-lungs", fit: { height: 0.3 }, at: [0, 1.185, -0.025], y: 1.34 },
  { id: "heart", model: "organ-heart", fit: { height: 0.125 }, at: [0.02, 1.165, 0.025], y: 1.26 },
  { id: "liver", model: "organ-liver", fit: { depth: 0.17 }, at: [-0.035, 1.075, 0.005], y: 1.15, turn: -Math.PI / 2 },
  { id: "stomach", model: "organ-stomach", fit: { width: 0.11 }, at: [0.06, 1.045, 0.025], y: 1.1 },
  { id: "kidney-r", model: "organ-kidney", fit: { height: 0.11 }, at: [-0.055, 0.965, -0.05], y: 1.06 },
  { id: "kidney-l", model: "organ-kidney", fit: { height: 0.11 }, at: [0.055, 0.965, -0.05], y: 1.06, mirror: true },
];

// Fetch the body and every organ at once as soon as this module loads, instead of one after another under Suspense.
preloadModels(["body", ...new Set(organs.map((o) => o.model))]);

function Organs({ scanY, time }: { scanY: Uniform; time: Uniform }) {
  return (
    <>
      {organs.map((o) => (
        <OrganMesh key={o.id} def={o} scanY={scanY} time={time} />
      ))}
    </>
  );
}

function OrganMesh({ def, scanY, time }: { def: Organ; scanY: Uniform; time: Uniform }) {
  const { object } = useModel(def.model, { fit: def.fit, shadows: false });
  const group = useRef<THREE.Group>(null);
  const materials = useMemo(() => {
    const list: THREE.MeshStandardMaterial[] = [];
    object.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      for (const mat of Array.isArray(m.material) ? m.material : [m.material]) {
        const std = mat as THREE.MeshStandardMaterial;
        std.emissive = new THREE.Color("#17a589");
        std.emissiveIntensity = 0;
        std.roughness = 0.55;
        if (def.mirror) std.side = THREE.DoubleSide;
        list.push(std);
      }
    });
    return list;
  }, [object, def.mirror]);
  useFrame((_, dt) => {
    const glow = flareAt(scanY.value, def.y) * 0.8;
    for (const m of materials) m.emissiveIntensity = damp(m.emissiveIntensity, glow, 10, dt);
    const g = group.current;
    if (g && def.id === "heart" && time.value) {
      const t = (time.value * 1.1) % 1;
      const k = 1 + 0.04 * (Math.exp(-(((t - 0.08) * 22) ** 2)) + 0.6 * Math.exp(-(((t - 0.28) * 22) ** 2)));
      g.scale.set(k, k, k);
    }
  });
  return (
    <group ref={group} position={def.at} rotation={[0, def.turn ?? 0, 0]} scale={[def.mirror ? -1 : 1, 1, 1]}>
      <primitive object={object} />
    </group>
  );
}

/* ------------------------------------------------------------ Scanner and floor */

/**
 * The scan: a slim ring wrapped around the body at the scan height, sized to
 * the body's width there, with a brighter arc travelling round it.
 */
function ScannerRing({ scanY, time }: { scanY: Uniform; time: Uniform }) {
  const group = useRef<THREE.Group>(null);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uColor: { value: SCAN }, uOpacity: { value: 0 }, uTime: time },
        vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor; uniform float uOpacity; uniform float uTime; varying vec2 vUv;
          void main() {
            float arc = pow(0.5 + 0.5 * cos((vUv.x - uTime * 0.35) * 6.2831853), 6.0);
            gl_FragColor = vec4(uColor, uOpacity * (0.35 + 0.65 * arc));
          }`,
        transparent: true,
        depthWrite: false,
      }),
    [time],
  );
  useEffect(() => () => material.dispose(), [material]);
  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const on = scanY.value >= 0;
    if (on) {
      const w = halfWidth(scanY.value) + 0.05;
      g.position.y = scanY.value;
      g.scale.set(w, 1, Math.max(0.16, w * 0.55));
    }
    const o = damp(material.uniforms.uOpacity.value, on ? 1 : 0, 6, dt);
    material.uniforms.uOpacity.value = o;
    g.visible = o > 0.01;
  });
  return (
    <group ref={group}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={material} renderOrder={6}>
        <torusGeometry args={[1, 0.004, 6, 160]} />
      </mesh>
    </group>
  );
}

/** A faint ellipse under the feet, so the figure stands on something. */
function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]} scale={[1, 0.6, 1]}>
      <ringGeometry args={[0.36, 0.366, 96]} />
      <meshBasicMaterial color="#0f4c49" transparent opacity={0.25} />
    </mesh>
  );
}
