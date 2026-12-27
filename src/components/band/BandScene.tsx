"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/**
 * The screenless health band, shown like a product: a soft fabric strap and a
 * small gold sensor pod, lit by a procedural studio environment (no image
 * download). `progress` (0–1, from scroll) turns and tips the band.
 */
export default function BandScene({ progress, reducedMotion }: { progress: { current: number }; reducedMotion: boolean }) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ fov: 28, position: [0, 0.15, 4.1] }} gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}>
      <Studio />
      <directionalLight position={[2, 3, 2]} intensity={1.2} />
      <Band progress={progress} reducedMotion={reducedMotion} />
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

function Band({ progress, reducedMotion }: { progress: { current: number }; reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const pulse = useRef<THREE.MeshStandardMaterial>(null);

  // A slightly flattened ring reads as a wrist strap rather than a donut.
  const strap = useMemo(() => {
    const g = new THREE.TorusGeometry(0.62, 0.075, 48, 160);
    g.scale(1, 0.86, 2.4);
    return g;
  }, []);
  const strapMat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#0b3a37", roughness: 0.7, sheen: 0.6, sheenColor: new THREE.Color("#4f8f86"), sheenRoughness: 0.8 }), []);
  const podMat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#c49a45", metalness: 1, roughness: 0.22, clearcoat: 0.6 }), []);
  useEffect(() => () => (strap.dispose(), strapMat.dispose(), podMat.dispose()), [strap, strapMat, podMat]);

  useFrame(({ clock }, dt) => {
    const g = group.current;
    if (!g) return;
    const p = progress.current;
    const idle = reducedMotion ? 0 : Math.sin(clock.elapsedTime * 0.6) * 0.06;
    const targetY = -0.6 + p * Math.PI * 1.35 + idle;
    const targetX = 0.35 - p * 0.55;
    const k = 1 - Math.exp(-6 * Math.min(dt, 0.1));
    g.rotation.y += (targetY - g.rotation.y) * k;
    g.rotation.x += (targetX - g.rotation.x) * k;
    g.position.y = reducedMotion ? 0 : Math.sin(clock.elapsedTime * 0.9) * 0.03;
    if (pulse.current) {
      const t = (clock.elapsedTime * 1.2) % 1;
      pulse.current.emissiveIntensity = 0.6 + 2.2 * (Math.exp(-(((t - 0.08) * 20) ** 2)) + 0.6 * Math.exp(-(((t - 0.28) * 20) ** 2)));
    }
  });

  return (
    <group ref={group}>
      <mesh geometry={strap} material={strapMat} />
      {/* Sensor pod sitting on the outside of the strap, with a soft heartbeat light */}
      <group position={[0, 0.62 * 0.86 + 0.07, 0]}>
        <mesh material={podMat} rotation={[Math.PI / 2, 0, 0]}>
          <capsuleGeometry args={[0.07, 0.1, 12, 32]} />
        </mesh>
        <mesh position={[0, 0.072, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.028, 32]} />
          <meshStandardMaterial ref={pulse} color="#1f8a5b" emissive="#5fe0b0" emissiveIntensity={1} />
        </mesh>
      </group>
    </group>
  );
}

function ContactShadow() {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const x = c.getContext("2d")!;
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(21,32,30,0.35)");
    g.addColorStop(1, "rgba(21,32,30,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  return (
    <mesh position={[0, -0.78, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[2.2, 1]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  );
}
