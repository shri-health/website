"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { attachToBone, findBone, useModel } from "@/components/three/models";
import { damp } from "@/components/three/scrollStory";
import { CHAIR, DAUGHTER, DOCTOR_PATH, NURSE_PATH } from "./layout";
import { live } from "./live";

/**
 * The four people in the story, built from two open-source rigged
 * characters by Quaternius (CC0): the man becomes Dadaji and the doctor,
 * the woman becomes the nurse and Dadaji's daughter. Each gets its own
 * colours, accessories and animation mixer.
 */

type Clip = "Idle" | "Walk" | "Sitting" | "Clapping" | "Standing";

/** World-space anchors other effects follow (the tube, the report, the bubble, the signal). */
export const anchors: Record<"nurseHand" | "doctorHand" | "patientHead" | "patientWrist" | "daughter", THREE.Object3D | null> = {
  nurseHand: null,
  doctorHand: null,
  patientHead: null,
  patientWrist: null,
  daughter: null,
};

const tmp = new THREE.Vector3();
const tan = new THREE.Vector3();

function useCharacter(model: "man" | "woman", height: number, recolor: Record<string, string>) {
  const { object, animations } = useModel(model, { fit: { height }, recolor, skinned: true });
  const mixer = useMemo(() => new THREE.AnimationMixer(object), [object]);
  const actions = useMemo(() => {
    const find = (c: Clip) => animations.find((a) => a.name.endsWith(`_${c}`));
    const out = {} as Record<Clip, THREE.AnimationAction | null>;
    (["Idle", "Walk", "Sitting", "Clapping", "Standing"] as Clip[]).forEach((c) => {
      const clip = find(c);
      out[c] = clip ? mixer.clipAction(clip) : null;
    });
    return out;
  }, [animations, mixer]);
  const current = useRef<Clip | null>(null);

  const play = (c: Clip) => {
    if (current.current === c) return;
    const next = actions[c];
    if (!next) return;
    const prev = current.current ? actions[current.current] : null;
    next.reset().setEffectiveWeight(1).play();
    if (prev) prev.crossFadeTo(next, live.reducedMotion ? 0 : 0.35, false);
    current.current = c;
  };

  useEffect(() => () => void mixer.stopAllAction(), [mixer]);
  return { object, mixer, play };
}

/** Faces the object toward the direction it is moving, or toward a target when still. */
function face(obj: THREE.Object3D, angle: number, dt: number) {
  let d = angle - obj.rotation.y;
  d = Math.atan2(Math.sin(d), Math.cos(d));
  obj.rotation.y += d * (1 - Math.exp(-8 * Math.min(dt, 0.1)));
}

/* ------------------------------------------------------------------ Dadaji */

export function Patient() {
  const { object, mixer, play } = useCharacter("man", 1.68, { Shirt: "#d6ad62", Pants: "#efe7d4", Hair: "#dcdad3", Skin: "#b47b52", Socks: "#4a3a2f" });

  useEffect(() => {
    // The screenless band: a soft fabric strap with a small sensor pod, no display.
    const band = new THREE.Group();
    const strap = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.011, 12, 40), new THREE.MeshStandardMaterial({ color: "#0f4c49", roughness: 0.7 }));
    strap.rotation.x = Math.PI / 2;
    const pod = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.022, 4, 12), new THREE.MeshStandardMaterial({ color: "#c49a45", roughness: 0.35, metalness: 0.6 }));
    pod.rotation.z = Math.PI / 2;
    pod.position.set(0, 0, 0.042);
    band.add(strap, pod);
    band.name = "band";
    attachToBone(object, "LowerArm.R", band, [0, 0.2, 0]);
    anchors.patientWrist = band;
    anchors.patientHead = findBone(object, "Head");
  }, [object]);

  useFrame((_, dt) => {
    const { tl } = live;
    mixer.update(dt);
    const standing = tl.stand > 0.5;
    play(tl.celebrate > 0.5 ? "Clapping" : standing ? "Idle" : "Sitting");
    const z = CHAIR.z + 0.12 + (standing ? 0.55 : 0);
    object.position.set(CHAIR.x, 0, damp(object.position.z, z, 6, dt));
  });

  return <primitive object={object} />;
}

/* ------------------------------------------------------------------ Nurse */

export function Nurse() {
  const { object, mixer, play } = useCharacter("woman", 1.62, { Shirt: "#6fb1a6", Pants: "#5e9f95", Hair: "#1d1612", HairBase: "#1d1612", Skin: "#9c6844", Shoes: "#f4f4f2", Socks: "#f4f4f2" });
  const last = useRef(new THREE.Vector3());

  useEffect(() => {
    const cap = new THREE.Group();
    const top = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.1), new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.6 }));
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.162, 0.012, 0.102), new THREE.MeshStandardMaterial({ color: "#c49a45", roughness: 0.4 }));
    stripe.position.y = -0.012;
    cap.add(top, stripe);
    attachToBone(object, "Head", cap, [0, 0.2, 0.01]);
    anchors.nurseHand = findBone(object, "Fingers.R") ?? findBone(object, "Palm.R");
  }, [object]);

  useFrame((_, dt) => {
    const { tl } = live;
    object.visible = tl.nurseIn;
    if (!object.visible) return;
    mixer.update(dt);
    NURSE_PATH.getPointAt(tl.nurseWalk, tmp);
    const moving = tmp.distanceTo(last.current) > 0.0015;
    // Walk along the path; once arrived, turn to face Dadaji.
    if (tl.nurseWalk < 0.97) {
      NURSE_PATH.getTangentAt(Math.min(tl.nurseWalk, 0.999), tan);
      face(object, Math.atan2(tan.x, tan.z), dt);
    } else face(object, Math.atan2(CHAIR.x - tmp.x, CHAIR.z + 0.25 - tmp.z), dt);
    last.current.copy(tmp);
    object.position.copy(tmp);
    play(tl.celebrate > 0.5 ? "Clapping" : moving ? "Walk" : "Idle");
  });

  return <primitive object={object} />;
}

/* ------------------------------------------------------------------ Doctor */

export function Doctor() {
  const { object, mixer, play } = useCharacter("man", 1.78, { Shirt: "#f5f6f3", Pants: "#2f3a39", Hair: "#2a211c", Skin: "#a8714b", Socks: "#2f3a39" });
  const last = useRef(new THREE.Vector3());

  useEffect(() => {
    // Stethoscope around the neck.
    const steth = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.007, 8, 32, Math.PI * 1.2), new THREE.MeshStandardMaterial({ color: "#15201e", roughness: 0.4 }));
    steth.rotation.set(Math.PI / 2, 0, Math.PI * 0.9);
    attachToBone(object, "Neck", steth, [0, 0.0, 0.02]);
    anchors.doctorHand = findBone(object, "Fingers.R") ?? findBone(object, "Palm.R");
  }, [object]);

  useFrame((_, dt) => {
    const { tl } = live;
    object.visible = tl.doctorIn;
    if (!object.visible) return;
    mixer.update(dt);
    DOCTOR_PATH.getPointAt(tl.doctorWalk, tmp);
    const moving = tmp.distanceTo(last.current) > 0.0015;
    // Walk along the path; once arrived, turn to face Dadaji.
    if (tl.doctorWalk < 0.97) {
      DOCTOR_PATH.getTangentAt(Math.min(tl.doctorWalk, 0.999), tan);
      face(object, Math.atan2(tan.x, tan.z), dt);
    } else face(object, Math.atan2(CHAIR.x - tmp.x, CHAIR.z + 0.25 - tmp.z), dt);
    last.current.copy(tmp);
    object.position.copy(tmp);
    play(tl.celebrate > 0.5 ? "Clapping" : moving ? "Walk" : "Idle");
  });

  return <primitive object={object} />;
}

/* ------------------------------------------------------------------ Daughter */

export function Daughter() {
  const { object, mixer, play } = useCharacter("woman", 1.6, { Shirt: "#a8486a", Pants: "#2e3b5a", Hair: "#2a1d17", HairBase: "#2a1d17", Skin: "#b07a52" });

  useEffect(() => {
    anchors.daughter = object;
  }, [object]);

  useFrame((_, dt) => {
    const { tl } = live;
    mixer.update(dt);
    object.visible = tl.family > 0.6;
    object.position.copy(DAUGHTER);
    object.rotation.y = 0.5;
    play(tl.phoneLit > 0.6 && tl.band > 0.3 ? "Clapping" : "Idle");
  });

  return <primitive object={object} />;
}
