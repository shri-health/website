"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/**
 * The screenless health band, worn on a wrist. A soft strap swept around a
 * wrist-shaped oval, a sensor pod with a gold frame and dark glass (no
 * display, just a small heartbeat light), and a metal clasp underneath.
 * Lit by a procedural studio environment, so no image is downloaded.
 * `progress` (0–1, from scroll) turns the wrist to show the band from all sides.
 */

const RX = 0.34; // wrist half-width
const RY = 0.25; // wrist half-height
const W = 0.24; // strap width (along the arm)
const T = 0.05; // strap thickness

export default function BandScene({ progress, reducedMotion }: { progress: { current: number }; reducedMotion: boolean }) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ fov: 26, position: [0, 0.35, 4.4] }} gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}>
      <Studio />
      <directionalLight position={[2, 3, 2]} intensity={1.4} />
      <Wrist progress={progress} reducedMotion={reducedMotion} />
      <ContactShadow />
    </Canvas>
  );
}

function Studio() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    return () => {
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

/** Sweeps a rounded-rectangle profile around the wrist oval to make a closed strap. */
function strapGeometry() {
  const seg = 220;
  // Profile: (out, along) pairs around a rounded rectangle, out = offset along the outward normal.
  const prof: [number, number][] = [];
  const r = 0.018;
  const corners: [number, number, number][] = [
    [T - r, W / 2 - r, 0],
    [r, W / 2 - r, Math.PI / 2],
    [r, -W / 2 + r, Math.PI],
    [T - r, -W / 2 + r, (3 * Math.PI) / 2],
  ];
  corners.forEach(([cu, cv, a0]) => {
    for (let k = 0; k <= 6; k++) {
      const a = a0 + (k / 6) * (Math.PI / 2);
      prof.push([cu + Math.cos(a) * r, cv + Math.sin(a) * r]);
    }
  });
  const P = prof.length;
  const pos: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i < seg; i++) {
    const t = (i / seg) * Math.PI * 2;
    const px = RX * Math.cos(t);
    const py = RY * Math.sin(t);
    const nx = Math.cos(t) / RX;
    const ny = Math.sin(t) / RY;
    const nl = Math.hypot(nx, ny);
    for (const [u, v] of prof) pos.push(px + (nx / nl) * u, py + (ny / nl) * u, v);
  }
  for (let i = 0; i < seg; i++) {
    const i2 = (i + 1) % seg;
    for (let j = 0; j < P; j++) {
      const j2 = (j + 1) % P;
      const a = i * P + j;
      const b = i2 * P + j;
      const c = i2 * P + j2;
      const d = i * P + j2;
      idx.push(a, b, d, b, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function Wrist({ progress, reducedMotion }: { progress: { current: number }; reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const led = useRef<THREE.MeshStandardMaterial>(null);

  const parts = useMemo(() => {
    const strap = strapGeometry();
    const pod = new RoundedBoxGeometry(0.4, 0.085, 0.3, 6, 0.035);
    const glass = new RoundedBoxGeometry(0.34, 0.03, 0.24, 6, 0.012);
    const clasp = new RoundedBoxGeometry(0.16, 0.03, W + 0.02, 4, 0.012);
    // Forearm: an oval cylinder that narrows toward the hand.
    const arm = new THREE.CylinderGeometry(1, 1.1, 2.6, 64, 1, true);
    arm.rotateX(Math.PI / 2);
    arm.scale(RX - 0.005, RY - 0.005, 1);
    const mats = {
      strap: new THREE.MeshPhysicalMaterial({ color: "#0b3a37", roughness: 0.7, sheen: 0.35, sheenColor: new THREE.Color("#3f7a72"), sheenRoughness: 0.8 }),
      frame: new THREE.MeshPhysicalMaterial({ color: "#c49a45", metalness: 1, roughness: 0.24, clearcoat: 0.5 }),
      glass: new THREE.MeshPhysicalMaterial({ color: "#0b0f0e", roughness: 0.08, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05 }),
      clasp: new THREE.MeshPhysicalMaterial({ color: "#b9bcb8", metalness: 1, roughness: 0.3 }),
      arm: new THREE.MeshStandardMaterial({ color: "#b98563", roughness: 0.7, transparent: true, alphaMap: fadeTexture(), side: THREE.DoubleSide }),
    };
    return { strap, pod, glass, clasp, arm, mats };
  }, []);
  useEffect(
    () => () => {
      [parts.strap, parts.pod, parts.glass, parts.clasp, parts.arm].forEach((g) => g.dispose());
      parts.mats.arm.alphaMap?.dispose();
      Object.values(parts.mats).forEach((m) => m.dispose());
    },
    [parts],
  );

  useFrame(({ clock }, dt) => {
    const g = group.current;
    if (!g) return;
    const p = progress.current;
    const idle = reducedMotion ? 0 : Math.sin(clock.elapsedTime * 0.5) * 0.05;
    const k = 1 - Math.exp(-5 * Math.min(dt, 0.1));
    const ty = -1.15 + p * 1.5 + idle;
    const tx = 0.42 - p * 0.3;
    g.rotation.y += (ty - g.rotation.y) * k;
    g.rotation.x += (tx - g.rotation.x) * k;
    if (led.current) {
      const t = (clock.elapsedTime * 1.2) % 1;
      led.current.emissiveIntensity = reducedMotion ? 1.5 : 0.5 + 2.5 * (Math.exp(-(((t - 0.08) * 20) ** 2)) + 0.6 * Math.exp(-(((t - 0.28) * 20) ** 2)));
    }
  });

  const top = RY + T;
  return (
    <group ref={group}>
      <mesh geometry={parts.arm} material={parts.mats.arm} renderOrder={-1} />
      <mesh geometry={parts.strap} material={parts.mats.strap} />
      {/* Sensor pod on top of the wrist: gold frame, dark glass, a heartbeat light. No screen. */}
      <group position={[0, top + 0.035, 0]}>
        <mesh geometry={parts.pod} material={parts.mats.frame} />
        <mesh geometry={parts.glass} material={parts.mats.glass} position={[0, 0.035, 0]} />
        <mesh position={[0.12, 0.052, 0.07]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.012, 24]} />
          <meshStandardMaterial ref={led} color="#1f8a5b" emissive="#5fe0b0" emissiveIntensity={1} />
        </mesh>
      </group>
      {/* Clasp under the wrist */}
      <mesh geometry={parts.clasp} material={parts.mats.clasp} position={[0, -(RY + T) - 0.01, 0]} />
    </group>
  );
}

/** Alpha gradient along the forearm: solid at the wrist, fading out toward both ends. */
function fadeTexture() {
  const c = document.createElement("canvas");
  c.width = 4;
  c.height = 256;
  const x = c.getContext("2d")!;
  const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, "#000");
  g.addColorStop(0.3, "#fff");
  g.addColorStop(0.7, "#fff");
  g.addColorStop(1, "#000");
  x.fillStyle = g;
  x.fillRect(0, 0, 4, 256);
  return new THREE.CanvasTexture(c);
}

function ContactShadow() {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const x = c.getContext("2d")!;
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(17,21,19,0.32)");
    g.addColorStop(1, "rgba(17,21,19,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  return (
    <mesh position={[0, -0.62, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[3, 1.2]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  );
}
