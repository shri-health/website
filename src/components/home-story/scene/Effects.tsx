"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useModel } from "@/components/three/models";
import { lerp } from "@/components/three/scrollStory";
import { anchors } from "./Cast";
import { DAUGHTER, HOME, MICROSCOPE } from "./layout";
import { live } from "./live";

/* --------------------------------------------------------------- Textures */

const FONT = '"Geist", system-ui, -apple-system, "Segoe UI", sans-serif';

function canvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  draw(el.getContext("2d")!);
  const t = new THREE.CanvasTexture(el);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function heartPath(c: CanvasRenderingContext2D, cx: number, cy: number, s: number) {
  c.beginPath();
  c.moveTo(cx, cy + s * 0.35);
  c.bezierCurveTo(cx - s * 0.9, cy - s * 0.25, cx - s * 0.45, cy - s * 0.95, cx, cy - s * 0.45);
  c.bezierCurveTo(cx + s * 0.45, cy - s * 0.95, cx + s * 0.9, cy - s * 0.25, cx, cy + s * 0.35);
}

/** A speech-bubble badge with a heart. Amber means "not quite right", green means "all good". */
const bubbleTexture = (fill: string, check: boolean) =>
  canvasTexture(256, 256, (c) => {
    c.fillStyle = "#ffffff";
    c.beginPath();
    c.roundRect(28, 28, 200, 180, 56);
    c.fill();
    c.beginPath();
    c.moveTo(108, 204);
    c.lineTo(128, 238);
    c.lineTo(148, 204);
    c.fill();
    heartPath(c, 128, 132, 92);
    c.fillStyle = fill;
    c.fill();
    if (check) {
      c.strokeStyle = "#ffffff";
      c.lineWidth = 12;
      c.lineCap = "round";
      c.lineJoin = "round";
      c.beginPath();
      c.moveTo(102, 112);
      c.lineTo(122, 132);
      c.lineTo(156, 96);
      c.stroke();
    } else {
      c.fillStyle = "#ffffff";
      c.font = `700 64px ${FONT}`;
      c.textAlign = "center";
      c.fillText("!", 128, 134);
    }
  });

const tickTexture = () =>
  canvasTexture(128, 128, (c) => {
    c.fillStyle = "#1f8a5b";
    c.beginPath();
    c.arc(64, 64, 56, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = "#fff";
    c.lineWidth = 12;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.beginPath();
    c.moveTo(38, 66);
    c.lineTo(56, 84);
    c.lineTo(90, 46);
    c.stroke();
  });

const reportTexture = () =>
  canvasTexture(320, 420, (c) => {
    c.fillStyle = "#ffffff";
    c.beginPath();
    c.roundRect(0, 0, 320, 420, 28);
    c.fill();
    c.fillStyle = "#0f4c49";
    c.beginPath();
    c.roundRect(0, 0, 320, 84, [28, 28, 0, 0]);
    c.fill();
    c.fillStyle = "#fff";
    c.font = `600 30px ${FONT}`;
    c.fillText("Report", 28, 54);
    [0.62, 0.48, 0.7, 0.55].forEach((v, i) => {
      const y = 130 + i * 62;
      c.fillStyle = "#e7e2d6";
      c.beginPath();
      c.roundRect(28, y, 264, 14, 7);
      c.fill();
      c.fillStyle = "#2e7b74";
      c.beginPath();
      c.roundRect(28, y, 264 * v, 14, 7);
      c.fill();
    });
    c.fillStyle = "#1f8a5b";
    c.beginPath();
    c.arc(256, 372, 26, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = "#fff";
    c.lineWidth = 7;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(243, 373);
    c.lineTo(252, 382);
    c.lineTo(270, 362);
    c.stroke();
  });

const phoneMessageTexture = () =>
  canvasTexture(420, 300, (c) => {
    c.fillStyle = "#ffffff";
    c.beginPath();
    c.roundRect(0, 0, 420, 300, 40);
    c.fill();
    c.fillStyle = "#0f4c49";
    c.beginPath();
    c.arc(70, 78, 34, 0, Math.PI * 2);
    c.fill();
    heartPath(c, 70, 86, 34);
    c.fillStyle = "#ffffff";
    c.fill();
    c.fillStyle = "#6a7471";
    c.font = `500 24px ${FONT}`;
    c.fillText("Shri Health", 122, 70);
    c.fillStyle = "#15201e";
    c.font = `600 30px ${FONT}`;
    c.fillText("Papa is doing well", 122, 106);
    c.fillStyle = "#4e5956";
    c.font = `400 24px ${FONT}`;
    c.fillText("Heart rate steady all week.", 40, 190);
    c.fillText("Next nurse visit: Thursday.", 40, 230);
  });

function useTexture(make: () => THREE.Texture) {
  const t = useMemo(() => make(), [make]);
  useEffect(() => () => t.dispose(), [t]);
  return t;
}

/* --------------------------------------------------------------- Heart bubble */

export function HeartBubble() {
  const group = useRef<THREE.Group>(null);
  const amber = useRef<THREE.SpriteMaterial>(null);
  const green = useRef<THREE.SpriteMaterial>(null);
  const amberTex = useTexture(useMemo(() => () => bubbleTexture("#e8913f", false), []));
  const greenTex = useTexture(useMemo(() => () => bubbleTexture("#1f8a5b", true), []));
  const v = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const { tl, time, p } = live;
    const g = group.current;
    if (!g || !anchors.patientHead) return;
    anchors.patientHead.getWorldPosition(v);
    g.position.set(v.x, v.y + 0.42, v.z);
    const show = Math.max(tl.worry, tl.green) * (1 - Math.max(0, Math.min(1, (p - 5.1) / 0.3)) * 0.0);
    const beat = live.reducedMotion ? 0 : (Math.sin(time * 5) * 0.5 + 0.5) * 0.08 * tl.worry;
    const pop = tl.green > 0 && tl.green < 1 ? Math.sin(tl.green * Math.PI) * 0.25 : 0;
    g.scale.setScalar((0.32 + beat + pop) * Math.max(0.001, show));
    if (amber.current) amber.current.opacity = 1 - tl.green;
    if (green.current) green.current.opacity = tl.green;
  });

  return (
    <group ref={group}>
      <sprite>
        <spriteMaterial ref={amber} map={amberTex} transparent depthWrite={false} />
      </sprite>
      <sprite>
        <spriteMaterial ref={green} map={greenTex} transparent depthWrite={false} opacity={0} />
      </sprite>
    </group>
  );
}

/* --------------------------------------------------------------- Sample tube */

export function SampleTube() {
  const { object } = useModel("tube", { fit: { height: 0.26 } });
  const group = useRef<THREE.Group>(null);
  const hand = useMemo(() => new THREE.Vector3(), []);
  const curve = useMemo(() => new THREE.QuadraticBezierCurve3(new THREE.Vector3(), new THREE.Vector3(), MICROSCOPE.clone().add(new THREE.Vector3(0, 0.12, 0))), []);

  useFrame(() => {
    const { tl, time } = live;
    const g = group.current;
    if (!g) return;
    const visible = tl.tubeFill > 0.001 && tl.ticks < 0.5;
    g.visible = visible;
    if (!visible || !anchors.nurseHand) return;
    // Held between the nurse and Dadaji's arm while the sample is taken.
    anchors.nurseHand.getWorldPosition(hand);
    hand.lerp(new THREE.Vector3(-0.42, 1.12, 0.62), 0.85);
    if (!live.reducedMotion) hand.y += Math.sin(time * 2) * 0.01;
    if (tl.tubeFly <= 0) {
      g.position.copy(hand);
      g.rotation.set(0, 0, 0.35);
    } else {
      curve.v0.copy(hand);
      curve.v1.set((hand.x + MICROSCOPE.x) / 2, 3.4, (hand.z + MICROSCOPE.z) / 2);
      curve.getPoint(tl.tubeFly, g.position);
      g.rotation.set(0, live.reducedMotion ? 0 : time * 3, lerp(0.35, 0, tl.tubeFly));
    }
    g.scale.setScalar(Math.min(1, tl.tubeFill * 3) * (1 - tl.labWork * 0.6));
  });

  return (
    <group ref={group} visible={false} name="sample-tube">
      <primitive object={object} />
    </group>
  );
}

/* --------------------------------------------------------------- Lab ticks and report */

export function LabTicks() {
  const group = useRef<THREE.Group>(null);
  const tex = useTexture(tickTexture);
  useFrame(() => {
    const g = group.current;
    if (!g) return;
    const { tl } = live;
    g.visible = tl.ticks > 0.001;
    g.children.forEach((s, i) => {
      const k = Math.max(0, Math.min(1, tl.ticks * 3 - i));
      s.scale.setScalar(0.22 * k);
      s.position.set(MICROSCOPE.x - 0.3 + i * 0.3, MICROSCOPE.y + 0.75 + Math.sin(k * Math.PI) * 0.06, MICROSCOPE.z + 0.2);
    });
  });
  return (
    <group ref={group} visible={false}>
      {[0, 1, 2].map((i) => (
        <sprite key={i}>
          <spriteMaterial map={tex} transparent depthWrite={false} />
        </sprite>
      ))}
    </group>
  );
}

export function Report() {
  const mesh = useRef<THREE.Mesh>(null);
  const tex = useTexture(reportTexture);
  const hand = useMemo(() => new THREE.Vector3(), []);
  const start = useMemo(() => MICROSCOPE.clone().add(new THREE.Vector3(0.2, 0.75, 0.25)), []);
  const curve = useMemo(() => new THREE.QuadraticBezierCurve3(start, new THREE.Vector3(), new THREE.Vector3()), [start]);

  useFrame(() => {
    const m = mesh.current;
    const { tl, time } = live;
    if (!m) return;
    m.visible = tl.report > 0.001 && live.p < 5.2;
    if (!m.visible) return;
    // Held up between the doctor and Dadaji, at eye level, so both can "read" it.
    if (anchors.doctorHand) anchors.doctorHand.getWorldPosition(hand);
    hand.set(lerp(hand.x, 0, 0.45), 1.38, hand.z + 0.15);
    if (tl.reportFly <= 0) {
      m.position.copy(start);
    } else {
      curve.v1.set((start.x + hand.x) / 2, 3.2, (start.z + hand.z) / 2 + 0.6);
      curve.v2.copy(hand);
      curve.getPoint(tl.reportFly, m.position);
    }
    m.scale.setScalar(tl.report * (1 + 0.6 * tl.reportFly));
    m.rotation.set(-0.15, live.reducedMotion ? 0 : Math.sin(time * 1.2) * 0.12, 0);
  });

  return (
    <mesh ref={mesh} visible={false}>
      <planeGeometry args={[0.3, 0.4]} />
      <meshStandardMaterial map={tex} transparent side={THREE.DoubleSide} roughness={0.6} />
    </mesh>
  );
}

/* --------------------------------------------------------------- Band signal */

export function BandSignal() {
  const rings = useRef<THREE.Group>(null);
  const dots = useRef<THREE.Group>(null);
  const card = useRef<THREE.Mesh>(null);
  const tex = useTexture(phoneMessageTexture);
  const wrist = useMemo(() => new THREE.Vector3(), []);
  const curve = useMemo(() => new THREE.QuadraticBezierCurve3(new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()), []);
  const target = useMemo(() => DAUGHTER.clone().add(new THREE.Vector3(0.1, 2.6, 0.1)), []);
  const ringMats = useMemo(() => [0, 1, 2].map(() => new THREE.MeshBasicMaterial({ color: "#1f8a5b", transparent: true, opacity: 0, depthWrite: false, depthTest: false, side: THREE.DoubleSide })), []);
  useEffect(() => () => ringMats.forEach((m) => m.dispose()), [ringMats]);

  useFrame(({ camera }) => {
    const { tl, time } = live;
    if (anchors.patientWrist) anchors.patientWrist.getWorldPosition(wrist);
    const r = rings.current;
    if (r) {
      r.position.copy(wrist);
      r.quaternion.copy(camera.quaternion);
      r.children.forEach((ring, i) => {
        const k = live.reducedMotion ? 0.3 + i * 0.25 : (time * 0.8 + i / 3) % 1;
        ring.scale.setScalar(1.5 + k * 9);
        ringMats[i].opacity = tl.band * (1 - k) * 0.85;
      });
      r.visible = tl.band > 0.01;
    }
    const d = dots.current;
    if (d) {
      d.visible = tl.signal > 0.001 && tl.band > 0.05;
      curve.v0.copy(wrist);
      curve.v1.set((wrist.x + target.x) / 2, 4.6, (wrist.z + target.z) / 2);
      curve.v2.copy(target);
      // First pass follows scroll; afterwards the signal keeps flowing, so the hold never looks frozen.
      const n = d.children.length;
      d.children.forEach((dot, i) => {
        const k = tl.signal < 1 ? Math.max(0, Math.min(1, tl.signal * 1.45 - i * 0.045)) : live.reducedMotion ? i / n : (time * 0.35 + i / n) % 1;
        curve.getPoint(k, dot.position);
        dot.scale.setScalar((k > 0 && k < 1 ? Math.sin(k * Math.PI) * 0.6 + 0.5 : 0) * tl.band);
      });
    }
    const c = card.current;
    if (c) {
      c.visible = tl.phoneLit > 0.001;
      c.position.copy(target).add(new THREE.Vector3(0, Math.sin(time * 1.4) * 0.03, 0));
      c.quaternion.copy(camera.quaternion);
      c.scale.setScalar(0.4 + 0.6 * tl.phoneLit);
      (c.material as THREE.MeshBasicMaterial).opacity = tl.phoneLit;
    }
  });

  return (
    <>
      <group ref={rings}>
        {ringMats.map((m, i) => (
          <mesh key={i} material={m} renderOrder={10}>
            <ringGeometry args={[0.05, 0.06, 48]} />
          </mesh>
        ))}
      </group>
      <group ref={dots} visible={false}>
        {Array.from({ length: 10 }, (_, i) => (
          <mesh key={i} renderOrder={10}>
            <sphereGeometry args={[0.08, 16, 12]} />
            <meshBasicMaterial color="#1f8a5b" depthTest={false} transparent />
          </mesh>
        ))}
      </group>
      <mesh ref={card} visible={false}>
        <planeGeometry args={[1.6, 1.14]} />
        <meshBasicMaterial map={tex} transparent depthWrite={false} />
      </mesh>
    </>
  );
}

/* --------------------------------------------------------------- Celebration */

export function Celebration({ count = 90 }: { count?: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const seeds = useMemo(() => {
    let s = 3;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    return Array.from({ length: count }, () => ({ x: (r() - 0.5) * 5, z: (r() - 0.5) * 3, speed: 0.4 + r() * 0.5, spin: r() * 6, phase: r() }));
  }, [count]);
  const obj = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const colors = ["#c49a45", "#e0c58d", "#6fb1a6", "#0f4c49"].map((c) => new THREE.Color(c));
    seeds.forEach((_, i) => m.setColorAt(i, colors[i % colors.length]));
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [seeds]);

  useFrame(() => {
    const m = mesh.current;
    const { tl, time } = live;
    if (!m) return;
    m.visible = tl.celebrate > 0.01 && !live.reducedMotion;
    if (!m.visible) return;
    seeds.forEach((s, i) => {
      const y = 3.2 - (((time * s.speed + s.phase) % 1) * 3.4);
      obj.position.set(HOME.x + s.x + Math.sin(time + i) * 0.1, y, HOME.z + s.z);
      obj.rotation.set(time * s.spin, time * s.spin * 0.7, 0);
      obj.scale.setScalar(tl.celebrate);
      obj.updateMatrix();
      m.setMatrixAt(i, obj.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} visible={false}>
      <planeGeometry args={[0.05, 0.08]} />
      <meshStandardMaterial side={THREE.DoubleSide} roughness={0.5} />
    </instancedMesh>
  );
}
