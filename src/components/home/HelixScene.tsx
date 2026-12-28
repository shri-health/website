"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * Ink in water: a double helix made of particles that never stops shedding
 * plumes. Plumes drift outward on an evolving noise field and fade, then the
 * particles re-form on the helix. Particles part around the cursor.
 * Everything moves in the vertex shader, so the CPU does almost nothing.
 */

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const vertex = /* glsl */ `
${NOISE}
uniform float uTime;
uniform vec2 uMouse;
uniform float uMouseOn;
uniform float uAspect;
uniform float uScale;
attribute float aT;
attribute float aKind;
attribute float aRung;
attribute float aSeed;
attribute vec3 aJitter;
varying float vAlpha;
varying vec3 vColor;

const float TURNS = 1.9;
const float R = 1.45;
const float H = 10.5;
const float PI = 3.14159265;

vec3 strand(float t, float phase) {
  float a = t * TURNS * 2.0 * PI + uTime * 0.11 + phase;
  return vec3(R * cos(a), (t - 0.5) * H, R * sin(a));
}

void main() {
  vec3 a = strand(aT, 0.0);
  vec3 b = strand(aT, PI);
  vec3 base = aKind < 0.5 ? a : (aKind < 1.5 ? b : mix(a, b, aRung));
  float thick = aKind < 1.5 ? 0.3 : 0.07;
  base += aJitter * thick;

  // Shedding: about half the particles leave the helix as a plume, then re-form.
  float sheds = step(0.58, aSeed);
  float life = fract(uTime * (0.045 + aSeed * 0.05) + aSeed * 11.0);
  float drift = pow(life, 1.35) * sheds;
  vec3 q = base * 0.42 + vec3(0.0, uTime * 0.07, 0.0);
  vec3 flow = vec3(snoise(q), snoise(q + vec3(17.1, 3.2, 9.4)), snoise(q + vec3(5.7, 23.3, 1.1)));
  vec3 outward = normalize(vec3(base.x, 0.0, base.z) + 0.0001);
  vec3 pos = base + (flow * 1.7 + outward * 0.8 + vec3(0.0, 0.3, 0.0)) * drift;
  // Resting particles still breathe a little.
  pos += flow * 0.05 * (1.0 - sheds);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  vec4 clip = projectionMatrix * mv;

  // Part around the cursor (in screen space, aspect-corrected).
  vec2 ndc = clip.xy / clip.w;
  vec2 d = (ndc - uMouse) * vec2(uAspect, 1.0);
  float dist = length(d);
  float push = smoothstep(0.32, 0.0, dist) * 0.22 * uMouseOn;
  ndc += normalize(d + 0.0001) / vec2(uAspect, 1.0) * push;
  clip.xy = ndc * clip.w;
  gl_Position = clip;

  // Depth of field: far from the focal plane = bigger and softer.
  float focus = abs(-mv.z - 8.0);
  float blur = clamp(focus * 0.45, 0.0, 1.6);
  float size = mix(1.4, 4.2, pow(aSeed, 2.5)) * (1.0 + drift * 1.6) * (1.0 + blur * 0.8);
  gl_PointSize = size * uScale;

  float strandA = aKind < 1.5 ? 0.95 : 0.55;
  vAlpha = mix(strandA, 0.55 * pow(1.0 - life, 1.2), drift > 0.0 ? 1.0 : 0.0) / (1.0 + blur * 1.1);
  vec3 deep = vec3(0.05, 0.24, 0.14);
  vec3 mid = vec3(0.20, 0.45, 0.22);
  vec3 lime = vec3(0.74, 0.82, 0.30);
  vColor = mix(mix(deep, mid, fract(aSeed * 3.1)), lime, smoothstep(0.62, 1.0, fract(aSeed * 7.3)) * 0.9 + drift * 0.2);
}`;

const fragment = /* glsl */ `
varying float vAlpha;
varying vec3 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float soft = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(vColor, soft * vAlpha);
}`;

type Props = {
  /** Where the helix sits: x offset in world units, tilt in radians. */
  offsetX?: number;
  tilt?: number;
  reducedMotion: boolean;
  active: boolean;
  count?: number;
};

export default function HelixScene({ offsetX = 2.2, tilt = -0.5, reducedMotion, active, count = 38000 }: Props) {
  return (
    <Canvas frameloop={active ? "always" : "never"} dpr={[1, 1.5]} camera={{ fov: 38, position: [0, 0, 8] }} gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}>
      <Helix offsetX={offsetX} tilt={tilt} reducedMotion={reducedMotion} count={count} />
    </Canvas>
  );
}

function Helix({ offsetX, tilt, reducedMotion, count }: { offsetX: number; tilt: number; reducedMotion: boolean; count: number }) {
  const { size, gl } = useThree();
  const mouse = useRef({ x: 9, y: 9, on: 0, tx: 9, ty: 9 });

  const { geometry, material } = useMemo(() => {
    let s = 1;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const aT = new Float32Array(count);
    const aKind = new Float32Array(count);
    const aRung = new Float32Array(count);
    const aSeed = new Float32Array(count);
    const aJitter = new Float32Array(count * 3);
    const rungs = 30;
    for (let i = 0; i < count; i++) {
      const kind = i % 7 === 0 ? 2 : i % 2;
      aKind[i] = kind;
      aT[i] = kind === 2 ? (Math.floor(r() * rungs) + 0.5) / rungs : r();
      aRung[i] = r();
      aSeed[i] = r();
      // Gaussian-ish jitter so strands look like soft tubes of ink.
      const g = () => (r() + r() + r() - 1.5) / 1.5;
      aJitter.set([g(), g(), g()], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    geo.setAttribute("aT", new THREE.BufferAttribute(aT, 1));
    geo.setAttribute("aKind", new THREE.BufferAttribute(aKind, 1));
    geo.setAttribute("aRung", new THREE.BufferAttribute(aRung, 1));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(aSeed, 1));
    geo.setAttribute("aJitter", new THREE.BufferAttribute(aJitter, 3));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);
    const mat = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      uniforms: { uTime: { value: 0 }, uMouse: { value: new THREE.Vector2(9, 9) }, uMouseOn: { value: 0 }, uAspect: { value: 1 }, uScale: { value: 1 } },
      transparent: true,
      depthWrite: false,
    });
    return { geometry: geo, material: mat };
  }, [count]);

  useEffect(() => () => (geometry.dispose(), material.dispose()), [geometry, material]);

  // Cursor in normalised device coordinates of this canvas.
  useEffect(() => {
    const el = gl.domElement;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      mouse.current.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      mouse.current.ty = -(((e.clientY - r.top) / r.height) * 2 - 1);
      mouse.current.on = inside ? 1 : 0;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [gl]);

  useFrame(({ clock }, dt) => {
    const u = material.uniforms;
    if (!reducedMotion) u.uTime.value = clock.elapsedTime;
    const m = mouse.current;
    const k = 1 - Math.exp(-8 * Math.min(dt, 0.1));
    m.x += (m.tx - m.x) * k;
    m.y += (m.ty - m.y) * k;
    u.uMouse.value.set(m.x, m.y);
    u.uMouseOn.value += (m.on - u.uMouseOn.value) * k;
    u.uAspect.value = size.width / size.height;
    u.uScale.value = gl.getPixelRatio() * Math.min(1.4, size.height / 800) * 1.6;
  });

  // Portrait phones show only ~2.5 world units across, less than the helix is wide:
  // shrink it to the width and keep it on screen, low behind the hero's lower half.
  const aspect = size.width / size.height;
  const portrait = aspect < 0.8;
  const narrow = size.width < 900;
  const scale = portrait ? Math.max(0.55, Math.min(1, aspect * 1.35)) : 1;
  const position: [number, number, number] = portrait ? [0.2, -1.1, 0] : narrow ? [1.9, -1.2, 0] : [offsetX, 0, 0];
  return <points geometry={geometry} material={material} position={position} scale={scale} rotation={[0.08, 0, portrait ? tilt * 0.7 : tilt]} frustumCulled={false} />;
}
