"use client";

import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { atlasSystems, type AtlasSystem } from "@/content/atlas";
import { useModel } from "@/components/three/models";
import { damp } from "@/components/three/scrollStory";

/**
 * The Body Atlas: an open-source human body (CC-BY, see /credits) drawn as a
 * translucent shell, with open-source heart, brain and kidney models inside
 * and soft glowing regions for organs that have no model. Illustrative only.
 */

type Props = {
  activeId: string | null;
  onPick: (id: string) => void;
  paused: boolean;
  resetKey: number;
  reducedMotion: boolean;
  onReady: () => void;
};

const MINT = new THREE.Color("#7fe3cf");
const byId = (id: string | null) => atlasSystems.find((s) => s.id === id) ?? null;

export default function AtlasScene(props: Props) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ fov: 32, near: 0.05, far: 30, position: [0.9, 1.2, 3.4] }} gl={{ antialias: true, alpha: true }} onCreated={({ scene }) => (scene.fog = new THREE.Fog("#06201e", 4.5, 10))}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[2, 3, 3]} intensity={2} color="#ffffff" />
      <pointLight position={[-1.5, 1.5, 1]} intensity={6} color="#7fe3cf" distance={6} />
      <Rig {...props} />
      <Suspense fallback={null}>
        <Body activeId={props.activeId} />
        <Organs activeId={props.activeId} onPick={props.onPick} reducedMotion={props.reducedMotion} />
        <BloodFlow active={props.activeId === "blood"} reducedMotion={props.reducedMotion} />
        <Ready onReady={props.onReady} />
      </Suspense>
      <Scanner reducedMotion={props.reducedMotion} />
      <Floor />
    </Canvas>
  );
}

function Ready({ onReady }: { onReady: () => void }) {
  useEffect(() => onReady(), [onReady]);
  return null;
}

/* ------------------------------------------------------------ Camera */

const HOME = { pos: new THREE.Vector3(0.9, 1.2, 3.4), target: new THREE.Vector3(0, 0.95, 0) };

function Rig({ activeId, paused, resetKey, reducedMotion }: Props) {
  const { camera, gl } = useThree();
  const aspect = useThree((s) => s.size.width / s.size.height);
  const controls = useMemo(() => {
    const c = new OrbitControls(camera, gl.domElement);
    c.enableDamping = true;
    c.dampingFactor = 0.08;
    c.enablePan = false;
    c.minDistance = 0.45;
    c.maxDistance = 4.5;
    c.target.copy(HOME.target);
    c.autoRotateSpeed = 0.6;
    return c;
  }, [camera, gl]);
  const flight = useRef<{ pos: THREE.Vector3; target: THREE.Vector3 } | null>(null);

  useEffect(() => {
    const stop = () => (flight.current = null);
    controls.addEventListener("start", stop);
    return () => {
      controls.removeEventListener("start", stop);
      controls.dispose();
    };
  }, [controls]);

  // Fly to the chosen system (or back home), along a slightly raised, front-right view.
  useEffect(() => {
    const s = byId(activeId);
    // Portrait screens need the camera further back to fit the same view.
    const fit = Math.max(1, 1.15 / aspect);
    if (!s) {
      flight.current = { pos: HOME.target.clone().add(HOME.pos.clone().sub(HOME.target).multiplyScalar(fit)), target: HOME.target.clone() };
      return;
    }
    const target = new THREE.Vector3(...s.focus);
    const dir = new THREE.Vector3(0.45, 0.18, 1).normalize();
    flight.current = { pos: target.clone().addScaledVector(dir, s.distance * fit), target };
  }, [activeId, resetKey, aspect]);

  useFrame((_, dt) => {
    controls.autoRotate = !paused && !reducedMotion && !activeId && !flight.current;
    const f = flight.current;
    if (f) {
      const k = reducedMotion ? 1e3 : 3.2;
      camera.position.set(damp(camera.position.x, f.pos.x, k, dt), damp(camera.position.y, f.pos.y, k, dt), damp(camera.position.z, f.pos.z, k, dt));
      controls.target.set(damp(controls.target.x, f.target.x, k, dt), damp(controls.target.y, f.target.y, k, dt), damp(controls.target.z, f.target.z, k, dt));
      if (camera.position.distanceTo(f.pos) < 0.005) flight.current = null;
    }
    controls.update();
  });
  return null;
}

/* ------------------------------------------------------------ Translucent body */

const shellMaterial = () =>
  new THREE.ShaderMaterial({
    uniforms: { uColor: { value: MINT }, uOpacity: { value: 1 } },
    vertexShader: /* glsl */ `
      varying float vRim;
      varying float vY;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vec3 n = normalize(normalMatrix * normal);
        vRim = 1.0 - abs(dot(n, normalize(-mv.xyz)));
        vY = (modelMatrix * vec4(position, 1.0)).y;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vRim;
      varying float vY;
      void main() {
        float rim = pow(vRim, 2.2);
        float a = (0.04 + rim * 0.75) * uOpacity;
        gl_FragColor = vec4(uColor * (0.5 + rim), a);
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });

function Body({ activeId }: { activeId: string | null }) {
  const { object } = useModel("body", { fit: { height: 1.75 }, shadows: false });
  const material = useMemo(() => shellMaterial(), []);
  useEffect(() => {
    object.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.material = material;
        m.renderOrder = 2;
      }
    });
    return () => material.dispose();
  }, [object, material]);
  useFrame((_, dt) => {
    material.uniforms.uOpacity.value = damp(material.uniforms.uOpacity.value, activeId && activeId !== "blood" ? 0.45 : 1, 4, dt);
  });
  return <primitive object={object} />;
}

/* ------------------------------------------------------------ Organs */

type OrganDef = { id: string; kind: "model"; model: "heart" | "brain" | "kidneys"; fit: { height?: number; width?: number }; at: [number, number, number]; color: string } | { id: string; kind: "glow"; shapes: { at: [number, number, number]; scale: [number, number, number] }[]; color: string };

const organs: OrganDef[] = [
  { id: "heart", kind: "model", model: "heart", fit: { height: 0.12 }, at: [0.03, 1.25, 0.03], color: "#e8605a" },
  { id: "brain", kind: "model", model: "brain", fit: { width: 0.13 }, at: [0, 1.6, -0.005], color: "#f2a6b4" },
  { id: "kidneys", kind: "model", model: "kidneys", fit: { width: 0.15 }, at: [0, 1.02, -0.045], color: "#c75a4a" },
  { id: "liver", kind: "glow", color: "#d9824a", shapes: [{ at: [-0.065, 1.17, 0.035], scale: [0.085, 0.045, 0.055] }] },
  { id: "sugar", kind: "glow", color: "#e0c58d", shapes: [{ at: [-0.005, 1.1, 0.04], scale: [0.06, 0.016, 0.022] }] },
  { id: "thyroid", kind: "glow", color: "#7fe3cf", shapes: [{ at: [0, 1.495, 0.035], scale: [0.028, 0.016, 0.012] }] },
  {
    id: "lungs",
    kind: "glow",
    color: "#9fd2f0",
    shapes: [
      { at: [-0.072, 1.33, 0], scale: [0.06, 0.1, 0.06] },
      { at: [0.072, 1.33, 0], scale: [0.058, 0.095, 0.06] },
    ],
  },
  {
    id: "bones",
    kind: "glow",
    color: "#f3ead4",
    shapes: [
      { at: [0, 1.2, -0.06], scale: [0.016, 0.26, 0.016] },
      { at: [-0.095, 0.5, 0.02], scale: [0.04, 0.04, 0.04] },
      { at: [0.095, 0.5, 0.02], scale: [0.04, 0.04, 0.04] },
      { at: [0, 0.93, -0.01], scale: [0.12, 0.05, 0.06] },
    ],
  },
];

function Organs({ activeId, onPick, reducedMotion }: { activeId: string | null; onPick: (id: string) => void; reducedMotion: boolean }) {
  return (
    <>
      {organs.map((o) => (o.kind === "model" ? <ModelOrgan key={o.id} def={o} activeId={activeId} reducedMotion={reducedMotion} /> : <GlowOrgan key={o.id} def={o} activeId={activeId} reducedMotion={reducedMotion} />))}
      {atlasSystems
        .filter((s) => s.id !== "blood")
        .map((s) => (
          <Hitbox key={s.id} system={s} onPick={onPick} />
        ))}
    </>
  );
}

/** Invisible, generous click targets, so small organs are easy to choose. */
function Hitbox({ system, onPick }: { system: AtlasSystem; onPick: (id: string) => void }) {
  const r = system.id === "bones" ? 0.12 : 0.07;
  return (
    <mesh
      position={system.focus}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onPick(system.id);
      }}
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "")}
    >
      <sphereGeometry args={[r, 12, 8]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  );
}

function useOrganState(id: string, activeId: string | null) {
  return () => (activeId === null ? 0.55 : activeId === id ? 1 : 0.12);
}

function ModelOrgan({ def, activeId, reducedMotion }: { def: Extract<OrganDef, { kind: "model" }>; activeId: string | null; reducedMotion: boolean }) {
  const { object } = useModel(def.model, { fit: def.fit, shadows: false });
  const group = useRef<THREE.Group>(null);
  const level = useOrganState(def.id, activeId);
  const material = useMemo(() => new THREE.MeshStandardMaterial({ color: def.color, emissive: def.color, emissiveIntensity: 0.4, roughness: 0.5, transparent: true }), [def.color]);
  useEffect(() => {
    object.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.material = material;
        m.renderOrder = 3;
      }
    });
    return () => material.dispose();
  }, [object, material]);
  useFrame(({ clock }, dt) => {
    const l = level();
    material.opacity = damp(material.opacity, 0.25 + l * 0.75, 5, dt);
    material.emissiveIntensity = damp(material.emissiveIntensity, 0.15 + l * 0.9, 5, dt);
    const g = group.current;
    if (g && def.id === "heart" && !reducedMotion) {
      const t = clock.elapsedTime * 1.2 % 1;
      g.scale.setScalar(1 + 0.07 * (Math.exp(-(((t - 0.08) * 22) ** 2)) + 0.6 * Math.exp(-(((t - 0.28) * 22) ** 2))));
    }
  });
  return (
    <group ref={group} position={def.at}>
      <primitive object={object} />
    </group>
  );
}

function GlowOrgan({ def, activeId, reducedMotion }: { def: Extract<OrganDef, { kind: "glow" }>; activeId: string | null; reducedMotion: boolean }) {
  const level = useOrganState(def.id, activeId);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uColor: { value: new THREE.Color(def.color) }, uLevel: { value: 0.5 }, uTime: { value: 0 } },
        vertexShader: /* glsl */ `
          varying float vRim;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vRim = 1.0 - abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz)));
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor;
          uniform float uLevel;
          uniform float uTime;
          varying float vRim;
          void main() {
            float core = 1.0 - vRim;
            float breathe = 0.85 + 0.15 * sin(uTime * 2.0);
            float a = (0.35 * core + 0.8 * pow(vRim, 3.0)) * uLevel * breathe;
            gl_FragColor = vec4(uColor * (0.6 + core * 0.8), a);
          }`,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [def.color],
  );
  useEffect(() => () => material.dispose(), [material]);
  useFrame(({ clock }, dt) => {
    material.uniforms.uLevel.value = damp(material.uniforms.uLevel.value, level(), 5, dt);
    if (!reducedMotion) material.uniforms.uTime.value = clock.elapsedTime;
  });
  return (
    <>
      {def.shapes.map((s, i) => (
        <mesh key={i} position={s.at} scale={s.scale} material={material} renderOrder={3}>
          <sphereGeometry args={[1, 32, 20]} />
        </mesh>
      ))}
    </>
  );
}

/* ------------------------------------------------------------ Blood flow */

/** Points that drift through the torso and limbs, like blood moving. Bright when "Blood" is chosen. */
function BloodFlow({ active, reducedMotion }: { active: boolean; reducedMotion: boolean }) {
  const { object } = useModel("body", { fit: { height: 1.75 }, shadows: false });
  const ref = useRef<THREE.Points>(null);
  const { geometry, seeds } = useMemo(() => {
    // Sample the body's own vertices and pull them inward, so the flow sits inside the shell.
    const verts: THREE.Vector3[] = [];
    object.updateMatrixWorld(true);
    object.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      const pos = m.geometry.getAttribute("position");
      for (let i = 0; i < pos.count; i += 9) verts.push(new THREE.Vector3().fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld));
    });
    const n = Math.min(900, verts.length);
    const base = new Float32Array(n * 3);
    let s = 5;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < n; i++) {
      const v = verts[Math.floor(r() * verts.length)];
      base.set([v.x * 0.72, v.y, v.z * 0.6], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(base.slice(), 3));
    return { geometry: g, seeds: base };
  }, [object]);
  const material = useMemo(() => new THREE.PointsMaterial({ color: "#ff6b6b", size: 0.012, transparent: true, opacity: 0.15, depthWrite: false, blending: THREE.AdditiveBlending }), []);
  useEffect(() => () => (geometry.dispose(), material.dispose()), [geometry, material]);

  useFrame(({ clock }, dt) => {
    material.opacity = damp(material.opacity, active ? 0.9 : 0.12, 4, dt);
    material.size = damp(material.size, active ? 0.018 : 0.01, 4, dt);
    if (reducedMotion) return;
    const pos = geometry.getAttribute("position") as THREE.BufferAttribute;
    const t = clock.elapsedTime;
    for (let i = 0; i < pos.count; i++) {
      const y = seeds[i * 3 + 1];
      pos.setY(i, y + Math.sin(t * 1.6 + i * 0.37) * 0.012);
      pos.setX(i, seeds[i * 3] + Math.cos(t * 1.1 + i) * 0.004);
    }
    pos.needsUpdate = true;
  });
  return <points ref={ref} geometry={geometry} material={material} renderOrder={4} />;
}

/* ------------------------------------------------------------ Lab dressing */

function Scanner({ reducedMotion }: { reducedMotion: boolean }) {
  const rings = useRef<THREE.Group>(null);
  const mats = useMemo(() => [0, 1].map(() => new THREE.MeshBasicMaterial({ color: MINT, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending })), []);
  useEffect(() => () => mats.forEach((m) => m.dispose()), [mats]);
  useFrame(({ clock }) => {
    rings.current?.children.forEach((r, i) => {
      const t = reducedMotion ? 0.3 + i * 0.4 : (clock.elapsedTime * 0.12 + i * 0.5) % 1;
      r.position.y = 0.05 + t * 1.75;
      const w = 0.3 + 0.12 * Math.sin(t * Math.PI);
      r.scale.set(w, w, w * 0.75);
      mats[i].opacity = 0.55 * Math.sin(t * Math.PI);
    });
  });
  return (
    <group ref={rings}>
      {mats.map((m, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]} material={m}>
          <torusGeometry args={[1, 0.006, 6, 96]} />
        </mesh>
      ))}
    </group>
  );
}

function Floor() {
  const geometry = useMemo(() => {
    const pts: number[] = [];
    for (let ring = 1; ring <= 10; ring++) {
      const r = ring * 0.09;
      const n = Math.round(r * 110);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        pts.push(Math.cos(a) * r, 0, Math.sin(a) * r);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <>
      <points geometry={geometry}>
        <pointsMaterial color="#7fe3cf" size={0.012} transparent opacity={0.45} depthWrite={false} />
      </points>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]}>
        <ringGeometry args={[0.92, 0.935, 96]} />
        <meshBasicMaterial color="#7fe3cf" transparent opacity={0.5} />
      </mesh>
    </>
  );
}
