"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { preloadModels } from "@/components/three/models";
import type { StoryStore } from "@/components/three/scrollStory";
import { damp } from "@/components/three/scrollStory";
import { Daughter, Doctor, Nurse, Patient } from "./Cast";
import { BandSignal, Celebration, HeartBubble, LabTicks, Report, SampleTube } from "./Effects";
import { shots } from "./layout";
import { updateLive } from "./live";
import { FamilyIsland, HomeIsland, LabIsland, Motes } from "./World";

preloadModels(["man", "woman", "armchair", "plant", "lamp", "rug", "door", "sidetable", "tube", "microscope", "labset", "house"]);

const BG = "#efe8d9";

/**
 * The home story: a miniature world of open-source models, driven by scroll.
 * Lazy-loaded by StoryStage, so three.js is not in the page's first bundle.
 */
export default function Scene({ store, active, onReady }: { store: StoryStore; active: boolean; onReady: () => void }) {
  const [dpr, setDpr] = useState(1.75);
  const frameloop = !active ? "never" : store.state.reducedMotion ? "demand" : "always";
  return (
    <Canvas
      frameloop={frameloop}
      dpr={[1, dpr]}
      shadows="soft"
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ fov: 32, near: 0.1, far: 60, position: shots[0].pos }}
      onCreated={({ scene }) => {
        scene.fog = new THREE.Fog(BG, 11, 26);
      }}
      aria-hidden
    >
      <Rig store={store} />
      <Quality onDrop={() => setDpr(1.2)} />
      <Invalidate store={store} />

      <hemisphereLight args={["#fffaf0", "#d9cdb4", 1.4]} />
      <directionalLight
        castShadow
        position={[4, 8, 5]}
        intensity={2.4}
        color="#fff4e0"
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-camera-near={1}
        shadow-camera-far={25}
      />

      <Suspense fallback={null}>
        <HomeIsland />
        <LabIsland />
        <FamilyIsland />
        <Patient />
        <Nurse />
        <Doctor />
        <Daughter />
        <HeartBubble />
        <SampleTube />
        <LabTicks />
        <Report />
        <BandSignal />
        <Celebration />
        <Ready onReady={onReady} />
      </Suspense>
      <Motes />
    </Canvas>
  );
}

function Ready({ onReady }: { onReady: () => void }) {
  useEffect(() => onReady(), [onReady]);
  return null;
}

/* Scratch vectors, reused every frame (one rig only). */
const v = { pos: new THREE.Vector3(), look: new THREE.Vector3(), a: new THREE.Vector3(), b: new THREE.Vector3(), cur: new THREE.Vector3(0, 0.85, 0) };
const view = { w: 0, h: 0, shift: -1 };

/** Advances the story, then moves the camera between the shot for each step. */
function Rig({ store }: { store: StoryStore }) {
  useFrame((state, dt) => {
    const p = Math.min(Math.max(store.tick(dt, 3.2), 0), shots.length - 1);
    updateLive(p, state.clock.elapsedTime, store.state.reducedMotion);
    const cam = state.camera as THREE.PerspectiveCamera;
    const { size } = state;

    const i = Math.min(Math.floor(p), shots.length - 2);
    const f = p - i;
    v.pos.lerpVectors(v.a.fromArray(shots[i].pos), v.b.fromArray(shots[i + 1].pos), f);
    v.look.lerpVectors(v.a.fromArray(shots[i].look), v.b.fromArray(shots[i + 1].look), f);
    const aspect = size.width / size.height;
    if (aspect < 1) v.pos.sub(v.look).multiplyScalar(1 + (1 - aspect) * 1.7).add(v.look);
    if (!store.state.reducedMotion && size.width > 800) {
      v.pos.x += state.pointer.x * 0.12;
      v.pos.y += state.pointer.y * 0.06;
    }
    const k = store.state.reducedMotion ? 1e3 : 5;
    cam.position.set(damp(cam.position.x, v.pos.x, k, dt), damp(cam.position.y, v.pos.y, k, dt), damp(cam.position.z, v.pos.z, k, dt));
    v.cur.set(damp(v.cur.x, v.look.x, k, dt), damp(v.cur.y, v.look.y, k, dt), damp(v.cur.z, v.look.z, k, dt));
    cam.lookAt(v.cur);

    // Wide screens: text sits on the left, so frame the world right of centre.
    const shift = size.width >= 1024 ? 0.16 : 0;
    if (size.width !== view.w || size.height !== view.h || shift !== view.shift) {
      view.w = size.width;
      view.h = size.height;
      view.shift = shift;
      if (shift) cam.setViewOffset(size.width, size.height, -size.width * shift, 0, size.width, size.height);
      else cam.setViewOffset(size.width, size.height, 0, -size.height * 0.16, size.width, size.height);
    }
  });
  return null;
}

/** Lowers resolution once if frames are consistently slow. */
function Quality({ onDrop }: { onDrop: () => void }) {
  const acc = useRef({ t: 0, n: 0, done: false });
  useFrame((_, dt) => {
    const a = acc.current;
    if (a.done) return;
    a.t += dt;
    a.n++;
    if (a.t > 2.5) {
      if (a.t / a.n > 0.022) {
        a.done = true;
        onDrop();
      }
      a.t = 0;
      a.n = 0;
    }
  });
  return null;
}

function Invalidate({ store }: { store: StoryStore }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => store.subscribeTarget(() => invalidate()), [store, invalidate]);
  return null;
}
