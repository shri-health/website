"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { useModel } from "@/components/three/models";
import { damp } from "@/components/three/scrollStory";
import { BandModel } from "./BandModel";

/**
 * The band story in 3D. `progress` (0–4, eased from scroll) moves through:
 * 0 the band on the wrist · 1 data flowing from organs to the band ·
 * 2 the heart rate rises (heart glows amber) · 3 the band signals the app ·
 * 4 resolved (heart calm again).
 *
 * The body is the open-source "Male base" (CC-BY, credited on /terms); heart,
 * brain and kidneys are open-source models; the band is built in code.
 */

/** Wrist on the 1.75 m body, measured from the mesh (narrowest point of the right forearm). */
const WRIST = new THREE.Vector3(0.428, 0.975, -0.051);
const ARM_DIR = new THREE.Vector3(0.052, -0.12, 0.036).normalize();
const HEART = new THREE.Vector3(0.035, 1.3, 0.05);

type Shot = { pos: [number, number, number]; look: [number, number, number] };
const shots: Shot[] = [
  { pos: [0.6, 1.02, 0.22], look: [0.428, 0.975, -0.051] }, // band close-up
  { pos: [0.75, 1.3, 1.25], look: [0.2, 1.12, 0] }, // upper body, data flowing
  { pos: [0.3, 1.35, 0.72], look: [0.05, 1.27, 0.03] }, // heart
  { pos: [0.95, 1.2, 1.5], look: [0.34, 1.08, 0] }, // signal leaves toward the app
  { pos: [0.7, 1.25, 1.85], look: [0.2, 1.08, 0] }, // calm again
];

const seg = (p: number, a: number, b: number) => {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export default function VitalsScene({ progress, reducedMotion, active }: { progress: { current: number }; reducedMotion: boolean; active: boolean }) {
  return (
    <Canvas frameloop={active ? "always" : "never"} dpr={[1, 1.75]} camera={{ fov: 30, near: 0.01, far: 20, position: shots[0].pos }} gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}>
      <Studio />
      <ambientLight intensity={0.35} />
      <directionalLight position={[2, 3, 2.5]} intensity={1.6} />
      <pointLight position={[-1, 1.6, 1]} intensity={4} color="#7fe3cf" distance={5} />
      <Rig progress={progress} reducedMotion={reducedMotion} />
      <Suspense fallback={null}>
        <Body progress={progress} />
        <Organs progress={progress} reducedMotion={reducedMotion} />
      </Suspense>
      <Band progress={progress} />
      <DataFlow progress={progress} reducedMotion={reducedMotion} />
      <Signal progress={progress} reducedMotion={reducedMotion} />
    </Canvas>
  );
}

function Studio() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.55;
    return () => (env.dispose(), pm.dispose());
  }, [gl, scene]);
  return null;
}

/* Scratch vectors for the camera (one rig only). */
const v = { a: new THREE.Vector3(), b: new THREE.Vector3(), pos: new THREE.Vector3(), look: new THREE.Vector3(), cur: new THREE.Vector3().fromArray(shots[0].look) };

function Rig({ progress, reducedMotion }: { progress: { current: number }; reducedMotion: boolean }) {
  useFrame((state, dt) => {
    const p = Math.min(Math.max(progress.current, 0), shots.length - 1);
    const i = Math.min(Math.floor(p), shots.length - 2);
    const f = p - i;
    v.pos.lerpVectors(v.a.fromArray(shots[i].pos), v.b.fromArray(shots[i + 1].pos), f);
    v.look.lerpVectors(v.a.fromArray(shots[i].look), v.b.fromArray(shots[i + 1].look), f);
    const { width, height } = state.size;
    if (width / height < 1) v.pos.sub(v.look).multiplyScalar(1 + (1 - width / height) * 1.2).add(v.look);
    const k = reducedMotion ? 1e3 : 4;
    const c = state.camera;
    c.position.set(damp(c.position.x, v.pos.x, k, dt), damp(c.position.y, v.pos.y, k, dt), damp(c.position.z, v.pos.z, k, dt));
    v.cur.set(damp(v.cur.x, v.look.x, k, dt), damp(v.cur.y, v.look.y, k, dt), damp(v.cur.z, v.look.z, k, dt));
    c.lookAt(v.cur);
    // Desktop: the story text is on the left, so frame the body right of centre.
    const cam = c as THREE.PerspectiveCamera;
    const shift = width >= 1024 ? 0.12 : 0;
    if (view.w !== width || view.h !== height) {
      view.w = width;
      view.h = height;
      if (shift) cam.setViewOffset(width, height, -width * shift, 0, width, height);
      else cam.clearViewOffset();
    }
  });
  return null;
}
const view = { w: 0, h: 0 };

/* ------------------------------------------------------------ Body shell */

function Body({ progress }: { progress: { current: number } }) {
  const { object } = useModel("body", { fit: { height: 1.75 }, shadows: false });
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uColor: { value: new THREE.Color("#7fe3cf") }, uOpacity: { value: 1 } },
        vertexShader: /* glsl */ `
          varying float vRim;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vRim = 1.0 - abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz)));
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor; uniform float uOpacity; varying float vRim;
          void main() {
            float rim = pow(vRim, 2.2);
            gl_FragColor = vec4(uColor * (0.5 + rim), (0.05 + rim * 0.7) * uOpacity);
          }`,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      }),
    [],
  );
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
  useFrame(() => {
    // Fainter in the wrist close-up so the band reads clearly.
    material.uniforms.uOpacity.value = 0.6 + 0.4 * seg(progress.current, 0.3, 1.0);
  });
  return <primitive object={object} />;
}

/* ------------------------------------------------------------ Organs */

function Organs({ progress, reducedMotion }: { progress: { current: number }; reducedMotion: boolean }) {
  const heart = useModel("heart", { fit: { height: 0.12 }, shadows: false });
  const brain = useModel("brain", { fit: { width: 0.13 }, shadows: false });
  const kidneys = useModel("kidneys", { fit: { width: 0.15 }, shadows: false });
  const heartGroup = useRef<THREE.Group>(null);
  const mats = useMemo(
    () => ({
      heart: new THREE.MeshStandardMaterial({ color: "#e8605a", emissive: "#e8605a", emissiveIntensity: 0.4, roughness: 0.5 }),
      brain: new THREE.MeshStandardMaterial({ color: "#f2a6b4", emissive: "#f2a6b4", emissiveIntensity: 0.25, roughness: 0.6, transparent: true, opacity: 0.85 }),
      kidneys: new THREE.MeshStandardMaterial({ color: "#c75a4a", emissive: "#c75a4a", emissiveIntensity: 0.25, roughness: 0.6, transparent: true, opacity: 0.85 }),
      lungs: new THREE.MeshBasicMaterial({ color: "#9fd2f0", transparent: true, opacity: 0.14, depthWrite: false, blending: THREE.AdditiveBlending }),
      halo: new THREE.MeshBasicMaterial({ color: "#ff6a2a", transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }),
    }),
    [],
  );
  useEffect(() => {
    const apply = (o: THREE.Object3D, m: THREE.Material) => o.traverse((c) => (c as THREE.Mesh).isMesh && (((c as THREE.Mesh).material = m), ((c as THREE.Mesh).renderOrder = 3)));
    apply(heart.object, mats.heart);
    apply(brain.object, mats.brain);
    apply(kidneys.object, mats.kidneys);
    return () => Object.values(mats).forEach((m) => m.dispose());
  }, [heart.object, brain.object, kidneys.object, mats]);

  const calm = new THREE.Color("#e8605a");
  const hot = new THREE.Color("#ff4a1c");
  useFrame(({ clock }) => {
    const p = progress.current;
    // Alert rises in stage 2, holds through 3, resolves in 4.
    const alert = seg(p, 1.4, 2.0) * (1 - seg(p, 3.4, 4.0));
    mats.heart.color.copy(calm).lerp(hot, alert);
    mats.heart.emissive.copy(mats.heart.color);
    const rate = 1.2 + alert * 1.0;
    const t = (clock.elapsedTime * rate) % 1;
    const beat = Math.exp(-(((t - 0.08) * 22) ** 2)) + 0.6 * Math.exp(-(((t - 0.28) * 22) ** 2));
    mats.heart.emissiveIntensity = 0.3 + alert * 0.5 + beat * (0.25 + alert * 0.45);
    if (heartGroup.current && !reducedMotion) heartGroup.current.scale.setScalar(1 + beat * (0.05 + alert * 0.06));
    mats.halo.opacity = alert * (0.12 + beat * 0.16);
  });

  return (
    <>
      <group ref={heartGroup} position={[0.03, 1.25, 0.03]}>
        <primitive object={heart.object} />
      </group>
      <mesh position={HEART} material={mats.halo} renderOrder={4}>
        <sphereGeometry args={[0.11, 32, 20]} />
      </mesh>
      <group position={[0, 1.6, -0.005]}>
        <primitive object={brain.object} />
      </group>
      <group position={[0, 1.02, -0.045]}>
        <primitive object={kidneys.object} />
      </group>
      {[-0.072, 0.072].map((x) => (
        <mesh key={x} position={[x, 1.33, 0]} scale={[0.06, 0.1, 0.06]} material={mats.lungs} renderOrder={3}>
          <sphereGeometry args={[1, 24, 16]} />
        </mesh>
      ))}
    </>
  );
}

/* ------------------------------------------------------------ Band on the wrist */

function Band({ progress }: { progress: { current: number } }) {
  const alert = useRef(0);
  const quat = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), ARM_DIR), []);
  useFrame(() => {
    const p = progress.current;
    alert.current = seg(p, 1.4, 2.0) * (1 - seg(p, 3.4, 4.0));
  });
  return (
    <group position={WRIST} quaternion={quat}>
      <BandModel rx={0.035} rz={0.043} alert={alert} />
    </group>
  );
}

/* ------------------------------------------------------------ Data from organs to the band */

function DataFlow({ progress, reducedMotion }: { progress: { current: number }; reducedMotion: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const curves = useMemo(
    () =>
      [
        [HEART, new THREE.Vector3(0.12, 1.36, 0.02), new THREE.Vector3(0.24, 1.33, -0.02), new THREE.Vector3(0.33, 1.15, -0.05), WRIST],
        [new THREE.Vector3(0.07, 1.36, 0), new THREE.Vector3(0.2, 1.4, -0.01), new THREE.Vector3(0.3, 1.2, -0.04), WRIST],
        [new THREE.Vector3(0, 1.6, 0), new THREE.Vector3(0.1, 1.48, 0), new THREE.Vector3(0.22, 1.38, -0.02), new THREE.Vector3(0.34, 1.12, -0.05), WRIST],
      ].map((pts) => new THREE.CatmullRomCurve3(pts)),
    [],
  );
  const N = 60;
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    return g;
  }, []);
  const material = useMemo(() => new THREE.PointsMaterial({ color: "#7fe3cf", size: 0.012, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }), []);
  useEffect(() => () => (geometry.dispose(), material.dispose()), [geometry, material]);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock }) => {
    const p = progress.current;
    material.opacity = seg(p, 0.6, 1.0) * (1 - seg(p, 2.6, 3.0) * 0.6);
    const alert = seg(p, 1.4, 2.0) * (1 - seg(p, 3.4, 4.0));
    material.color.set(alert > 0.5 ? "#ffb14d" : "#7fe3cf");
    const pos = geometry.attributes.position as THREE.BufferAttribute;
    const t = reducedMotion ? 0 : clock.elapsedTime;
    for (let i = 0; i < N; i++) {
      const c = curves[i % curves.length];
      c.getPointAt((t * 0.25 + i / N) % 1, tmp);
      pos.setXYZ(i, tmp.x, tmp.y, tmp.z);
    }
    pos.needsUpdate = true;
  });
  return <points ref={ref} geometry={geometry} material={material} frustumCulled={false} />;
}

/* ------------------------------------------------------------ Signal to the app */

function Signal({ progress, reducedMotion }: { progress: { current: number }; reducedMotion: boolean }) {
  const rings = useRef<THREE.Group>(null);
  const dots = useRef<THREE.Points>(null);
  const ringMats = useMemo(() => [0, 1, 2].map(() => new THREE.MeshBasicMaterial({ color: "#ffb14d", transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })), []);
  const curve = useMemo(() => new THREE.QuadraticBezierCurve3(WRIST.clone(), new THREE.Vector3(0.9, 1.45, 0.3), new THREE.Vector3(1.6, 1.25, 0.2)), []);
  const N = 14;
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    return g;
  }, []);
  const dotMat = useMemo(() => new THREE.PointsMaterial({ color: "#ffb14d", size: 0.022, transparent: true, opacity: 0, depthWrite: false }), []);
  useEffect(() => () => (ringMats.forEach((m) => m.dispose()), geo.dispose(), dotMat.dispose()), [ringMats, geo, dotMat]);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock, camera }) => {
    const p = progress.current;
    const on = seg(p, 2.4, 3.0) * (1 - seg(p, 3.6, 4.0));
    const t = reducedMotion ? 0.5 : clock.elapsedTime;
    if (rings.current) {
      rings.current.position.copy(WRIST);
      rings.current.quaternion.copy(camera.quaternion);
      rings.current.children.forEach((r, i) => {
        const k = (t * 0.8 + i / 3) % 1;
        r.scale.setScalar(1 + k * 6);
        ringMats[i].opacity = on * (1 - k) * 0.9;
      });
    }
    dotMat.opacity = on;
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < N; i++) {
      curve.getPointAt((t * 0.4 + i / N) % 1, tmp);
      pos.setXYZ(i, tmp.x, tmp.y, tmp.z);
    }
    pos.needsUpdate = true;
  });
  return (
    <>
      <group ref={rings}>
        {ringMats.map((m, i) => (
          <mesh key={i} material={m}>
            <ringGeometry args={[0.02, 0.022, 48]} />
          </mesh>
        ))}
      </group>
      <points ref={dots} geometry={geo} material={dotMat} frustumCulled={false} />
    </>
  );
}
