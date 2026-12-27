"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

/**
 * A realistic screenless health band, at real-world size (metres), built in
 * code because no suitable open-source model exists. Modelled on modern
 * health bands: a tapered matte silicone strap with micro-texture, a curved
 * sensor pod (dark glass top, thin gold rim, status light), and a clasp
 * with keeper loop underneath.
 *
 * Local frame: the arm runs along Y; the strap circles it in the XZ plane;
 * the pod sits at +X (the back of the wrist).
 */

type Props = {
  /** Wrist half-width (x) and half-depth (z) in metres. */
  rx?: number;
  rz?: number;
  /** 0–1 alert level: the status light turns from green to amber. */
  alert?: { current: number };
};

const STRAP_W = 0.019; // across the strap (along the arm)
const STRAP_T = 0.0032;
const POD = { len: 0.042, wid: 0.026, h: 0.009 };

/** Fine noise normal map, so the strap reads as matte silicone rather than plastic. */
function siliconeNormal() {
  const s = 128;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const x = c.getContext("2d")!;
  const img = x.createImageData(s, s);
  let seed = 7;
  const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < s * s; i++) {
    const n = (r() - 0.5) * 30;
    img.data[i * 4] = 128 + n;
    img.data[i * 4 + 1] = 128 + (r() - 0.5) * 30;
    img.data[i * 4 + 2] = 255;
    img.data[i * 4 + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(24, 2);
  return t;
}

/** Point on the wrist oval at angle t, pushed out by `out` along the normal. */
function oval(rx: number, rz: number, t: number, out: number) {
  const px = rx * Math.cos(t);
  const pz = rz * Math.sin(t);
  const nx = Math.cos(t) / rx;
  const nz = Math.sin(t) / rz;
  const l = Math.hypot(nx, nz);
  return new THREE.Vector3(px + (nx / l) * out, 0, pz + (nz / l) * out);
}

/** Closed strap: a rounded-rectangle profile swept round the oval, slightly wider near the pod. */
function strapGeometry(rx: number, rz: number) {
  const seg = 240;
  const prof: [number, number][] = [];
  const rr = 0.0012;
  const corners: [number, number, number][] = [
    [STRAP_T - rr, STRAP_W / 2 - rr, 0],
    [rr, STRAP_W / 2 - rr, Math.PI / 2],
    [rr, -STRAP_W / 2 + rr, Math.PI],
    [STRAP_T - rr, -STRAP_W / 2 + rr, (3 * Math.PI) / 2],
  ];
  corners.forEach(([cu, cv, a0]) => {
    for (let k = 0; k <= 5; k++) {
      const a = a0 + (k / 5) * (Math.PI / 2);
      prof.push([cu + Math.cos(a) * rr, cv + Math.sin(a) * rr]);
    }
  });
  const P = prof.length;
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i < seg; i++) {
    const t = (i / seg) * Math.PI * 2;
    const widen = 1 + 0.18 * Math.max(0, Math.cos(t)) ** 6; // flares into the pod
    for (let j = 0; j < P; j++) {
      const [u, v] = prof[j];
      const p = oval(rx, rz, t, u);
      pos.push(p.x, v * widen, p.z);
      uv.push(i / seg, j / (P - 1));
    }
  }
  for (let i = 0; i < seg; i++) {
    const i2 = (i + 1) % seg;
    for (let j = 0; j < P; j++) {
      const j2 = (j + 1) % P;
      idx.push(i * P + j, i2 * P + j, i * P + j2, i2 * P + j, i2 * P + j2, i * P + j2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Bends a box laid along X so it hugs the wrist curve (radius R) at the pod position. */
function bend(g: THREE.BufferGeometry, R: number) {
  const p = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    // In: x along the strap, y outward, z along the arm. Out: ring in XZ, arm along Y.
    const a = v.x / R;
    const rad = R + v.y;
    p.setXYZ(i, rad * Math.cos(a), v.z, rad * Math.sin(a));
  }
  g.computeVertexNormals();
  return g;
}

export function BandModel({ rx = 0.028, rz = 0.036, alert }: Props) {
  const led = useRef<THREE.MeshStandardMaterial>(null);

  const parts = useMemo(() => {
    const R = rx + STRAP_T; // pod sits on the strap at the back of the wrist
    const podBody = bend(new RoundedBoxGeometry(POD.len, POD.h, POD.wid, 6, 0.004), R + POD.h / 2);
    const podRim = bend(new RoundedBoxGeometry(POD.len + 0.0012, POD.h * 0.35, POD.wid + 0.0012, 4, 0.0016), R + POD.h * 0.62);
    const podGlass = bend(new RoundedBoxGeometry(POD.len - 0.004, 0.0012, POD.wid - 0.004, 6, 0.0006), R + POD.h + 0.0004);
    const normal = siliconeNormal();
    const mats = {
      strap: new THREE.MeshPhysicalMaterial({ color: "#0f3532", envMapIntensity: 0.5, roughness: 0.62, sheen: 0.5, sheenRoughness: 0.6, sheenColor: new THREE.Color("#4a7d74"), normalMap: normal, normalScale: new THREE.Vector2(0.25, 0.25) }),
      body: new THREE.MeshStandardMaterial({ color: "#121514", roughness: 0.55, metalness: 0, envMapIntensity: 0.25 }),
      rim: new THREE.MeshStandardMaterial({ color: "#c49a45", roughness: 0.3, metalness: 1, envMapIntensity: 0.6 }),
      glass: new THREE.MeshPhysicalMaterial({ color: "#020303", roughness: 0.15, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.12, envMapIntensity: 0.15 }),
      metal: new THREE.MeshStandardMaterial({ color: "#3b403e", roughness: 0.5, metalness: 0.8, envMapIntensity: 0.3 }),
    };
    // Keeper loop on the underside (palm side): a thin band hugging the strap.
    const keeper = bend(new RoundedBoxGeometry(0.007, STRAP_T * 0.9, STRAP_W + 0.0016, 3, 0.0008), rx + STRAP_T * 1.45);
    const buckle = bend(new RoundedBoxGeometry(0.012, STRAP_T * 0.7, STRAP_W + 0.001, 3, 0.0008), rx + STRAP_T * 1.35);
    return { podBody, podRim, podGlass, buckle, keeper, normal, mats, R };
  }, [rx]);

  useEffect(
    () => () => {
      [parts.podBody, parts.podRim, parts.podGlass, parts.buckle, parts.keeper].forEach((g) => g.dispose());
      parts.normal.dispose();
      Object.values(parts.mats).forEach((m) => m.dispose());
    },
    [parts],
  );

  const strap = useMemo(() => strapGeometry(rx, rz), [rx, rz]);
  useEffect(() => () => strap.dispose(), [strap]);

  const green = useMemo(() => new THREE.Color("#5fe0b0"), []);
  const amber = useMemo(() => new THREE.Color("#ffb14d"), []);
  useFrame(({ clock }) => {
    const m = led.current;
    if (!m) return;
    const a = alert?.current ?? 0;
    m.emissive.copy(green).lerp(amber, a);
    m.color.copy(m.emissive);
    const rate = 1.2 + a * 1.2;
    const t = (clock.elapsedTime * rate) % 1;
    m.emissiveIntensity = 0.8 + 3 * (Math.exp(-(((t - 0.08) * 20) ** 2)) + 0.6 * Math.exp(-(((t - 0.28) * 20) ** 2)));
  });

  return (
    <group renderOrder={10}>
      <mesh geometry={strap} material={parts.mats.strap} />
      <mesh geometry={parts.podBody} material={parts.mats.body} />
      <mesh geometry={parts.podRim} material={parts.mats.rim} />
      <mesh geometry={parts.podGlass} material={parts.mats.glass} />
      {/* Status light on the pod (no screen) */}
      <mesh position={[parts.R + POD.h + 0.0007, -0.007, 0.012]} rotation={[0, Math.PI / 2, 0]}>
        <circleGeometry args={[0.0011, 20]} />
        <meshStandardMaterial ref={led} color="#5fe0b0" emissive="#5fe0b0" emissiveIntensity={1} toneMapped={false} />
      </mesh>
      {/* Buckle and keeper on the palm side */}
      <group rotation={[0, Math.PI * 0.94, 0]}>
        <mesh geometry={parts.buckle} material={parts.mats.metal} />
      </group>
      <group rotation={[0, Math.PI * 1.1, 0]}>
        <mesh geometry={parts.keeper} material={parts.mats.strap} />
      </group>
    </group>
  );
}
