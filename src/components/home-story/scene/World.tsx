"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useModel } from "@/components/three/models";
import { CHAIR, DOOR, FAMILY, HOME, LAB } from "./layout";
import { live } from "./live";

/** Floor and walls are simple shapes; everything placed on them is an open-source model. */

const C = {
  floor: "#e9dfcb",
  floorEdge: "#c49a45",
  wall: "#f3ede0",
  labFloor: "#e3ece9",
  familyFloor: "#ece2d2",
  counter: "#0f4c49",
  counterTop: "#f7f7f4",
};

function Island({ at, radius, color }: { at: THREE.Vector3; radius: number; color: string }) {
  return (
    <group position={at}>
      <mesh receiveShadow position={[0, -0.09, 0]}>
        <cylinderGeometry args={[radius, radius, 0.18, 72]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[radius + 0.02, radius + 0.02, 0.05, 72]} />
        <meshStandardMaterial color={C.floorEdge} roughness={0.45} metalness={0.3} />
      </mesh>
    </group>
  );
}

function Placed({ name, at, rot = 0, ...opts }: { name: Parameters<typeof useModel>[0]; at: [number, number, number]; rot?: number } & Parameters<typeof useModel>[1]) {
  const { object } = useModel(name, opts);
  return <primitive object={object} position={at} rotation={[0, rot, 0]} />;
}

export function HomeIsland() {
  const door = useRef<THREE.Group>(null);
  useFrame(() => {
    if (door.current) door.current.rotation.y = -live.tl.door * 1.4;
  });
  return (
    <group position={HOME}>
      <Island at={new THREE.Vector3()} radius={3.1} color={C.floor} />
      {/* Cut-away back wall */}
      <mesh position={[0, 1.3, 0]} receiveShadow>
        <cylinderGeometry args={[3.0, 3.0, 2.6, 72, 1, true, Math.PI * 0.6, Math.PI * 0.8]} />
        <meshStandardMaterial color={C.wall} roughness={0.95} side={THREE.DoubleSide} />
      </mesh>

      <Placed name="rug" at={[0, 0.005, 0.15]} fit={{ width: 2.6 }} recolor={{ carpet: "#e3c98f", carpetDarker: "#c49a45" }} shadows={false} />
      <Placed name="armchair" at={[CHAIR.x, 0, CHAIR.z]} fit={{ height: 1.05 }} recolor={{ Material: "#2e6a64" }} />
      <Placed name="sidetable" at={[0.95, 0, -0.55]} fit={{ height: 0.62 }} recolor={{ mat20: "#a37b52" }} />
      <Placed name="lamp" at={[1.55, 0, -1.25]} fit={{ height: 1.7 }} recolor={{ metal: "#c49a45", lamp: "#fff1d6" }} />
      <Placed name="plant" at={[2.15, 0, -0.95]} fit={{ height: 1.1 }} />
      {/* Window: light comes in from the back wall */}
      <group position={[0.75, 1.55, -2.62]} rotation={[0, -0.25, 0]}>
        <mesh>
          <boxGeometry args={[1.2, 1.25, 0.06]} />
          <meshStandardMaterial color="#ffffff" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.035]}>
          <planeGeometry args={[1.04, 1.09]} />
          <meshStandardMaterial color="#cfe4ec" emissive="#e8f3f6" emissiveIntensity={0.5} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.045]}>
          <boxGeometry args={[0.035, 1.09, 0.02]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, 0, 0.045]}>
          <boxGeometry args={[1.04, 0.035, 0.02]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      </group>

      {/* The door swings on its hinge */}
      <group position={[DOOR.x, 0, DOOR.z]} rotation={[0, 0.85, 0]}>
        <group ref={door} position={[-0.45, 0, 0]}>
          <Placed name="door" at={[0.45, 0, 0]} fit={{ height: 2.05 }} recolor={{ Wood: "#8a6340", Metal: "#c49a45" }} />
        </group>
      </group>
    </group>
  );
}

export function LabIsland() {
  const glow = useRef<THREE.MeshStandardMaterial>(null);
  useFrame(() => {
    if (glow.current) glow.current.emissiveIntensity = 0.2 + live.tl.labWork * 1.4;
  });
  return (
    <group position={LAB}>
      <Island at={new THREE.Vector3()} radius={1.7} color={C.labFloor} />
      <mesh castShadow receiveShadow position={[0, 0.44, 0]}>
        <boxGeometry args={[1.9, 0.88, 0.75]} />
        <meshStandardMaterial color={C.counter} roughness={0.6} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 0.9, 0]}>
        <boxGeometry args={[2.0, 0.05, 0.85]} />
        <meshStandardMaterial color={C.counterTop} roughness={0.4} />
      </mesh>
      {/* Soft light under the microscope while the test runs */}
      <mesh position={[-0.35, 0.93, 0.05]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.28, 40]} />
        <meshStandardMaterial ref={glow} color="#7fe3cf" emissive="#7fe3cf" emissiveIntensity={0.2} transparent opacity={0.8} />
      </mesh>
      <Placed name="microscope" at={[-0.35, 0.925, 0.05]} fit={{ height: 0.55 }} />
      <Placed name="labset" at={[0.45, 0.925, 0]} fit={{ width: 0.85 }} />
    </group>
  );
}

export function FamilyIsland() {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    const g = group.current;
    if (!g) return;
    const k = live.tl.family;
    g.visible = k > 0.001;
    g.scale.setScalar(Math.max(0.001, k < 1 ? k * (1.15 - 0.15 * k) : 1));
  });
  return (
    <group ref={group} position={FAMILY} visible={false}>
      <Island at={new THREE.Vector3()} radius={1.8} color={C.familyFloor} />
      <Placed name="house" at={[-0.2, 0, -0.45]} fit={{ height: 2.1 }} rot={0.35} />
      <Placed name="plant" at={[0.95, 0, 0.2]} fit={{ height: 0.8 }} />
    </group>
  );
}

/** A few drifting motes of light, so the world never looks frozen. */
export function Motes() {
  const ref = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    let s = 7;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const n = 140;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) pos.set([(r() - 0.5) * 18, r() * 4, (r() - 0.5) * 8 - 1], i * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);
  useFrame((_, dt) => {
    if (ref.current && !live.reducedMotion) ref.current.rotation.y += dt * 0.01;
  });
  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial color="#c49a45" size={0.035} transparent opacity={0.55} depthWrite={false} />
    </points>
  );
}
