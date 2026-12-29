import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

/**
 * A procedural nervous and cardiovascular system that fills the body model.
 *
 * Main trunks follow measured paths through the body (metres on the 1.75 m
 * figure, feet at y = 0, facing +z); finer vessels branch off them again and
 * again. Every point is kept inside an approximation of the body's volume
 * (head, neck, torso and limb capsules measured from body.glb), so the network
 * stays inside the body from any angle.
 *
 * Each vertex carries its system (0 nerve, 1 artery, 2 vein) and its distance
 * along the tree from the root (brain or heart), which the shader uses to send
 * signals and the pulse outward and blood back to the heart.
 */

type V3 = [number, number, number];
const V = (p: V3) => new THREE.Vector3(...p);

export const NERVE = 0;
export const ARTERY = 1;
export const VEIN = 2;
type System = typeof NERVE | typeof ARTERY | typeof VEIN;

/* ------------------------------------------------------------ Body volume */

type Path = { pts: V3[]; r: number[] };

/** Right arm, shoulder to fingertips; the left is mirrored. Measured from body.glb. */
const ARM: Path = {
  pts: [
    [0.17, 1.43, -0.05],
    [0.235, 1.32, -0.07],
    [0.281, 1.22, -0.075],
    [0.331, 1.14, -0.083],
    [0.368, 1.06, -0.068],
    [0.402, 1.02, -0.06],
    [0.436, 0.94, -0.035],
    [0.451, 0.86, -0.027],
    [0.472, 0.82, -0.04],
    [0.479, 0.76, -0.012],
  ],
  r: [0.045, 0.05, 0.05, 0.05, 0.045, 0.035, 0.028, 0.026, 0.018, 0.01],
};

/** Right leg, hip to toes. Measured from body.glb. */
const LEG: Path = {
  pts: [
    [0.06, 0.9, -0.03],
    [0.1, 0.8, -0.02],
    [0.118, 0.7, -0.01],
    [0.125, 0.62, -0.011],
    [0.138, 0.5, -0.025],
    [0.146, 0.42, -0.055],
    [0.149, 0.3, -0.064],
    [0.148, 0.2, -0.065],
    [0.151, 0.12, -0.065],
    [0.157, 0.055, -0.035],
    [0.166, 0.028, 0.05],
    [0.172, 0.018, 0.12],
  ],
  r: [0.06, 0.07, 0.068, 0.062, 0.05, 0.048, 0.045, 0.03, 0.028, 0.026, 0.02, 0.01],
};

/** Torso cross-section by height: half-width, half-depth, centre z. Measured from body.glb (arms excluded). */
const TORSO: [number, number, number, number][] = [
  [0.78, 0.17, 0.09, -0.005],
  [0.86, 0.165, 0.105, -0.015],
  [0.94, 0.155, 0.112, -0.017],
  [1.02, 0.148, 0.1, -0.007],
  [1.1, 0.14, 0.092, -0.003],
  [1.18, 0.15, 0.1, -0.008],
  [1.26, 0.17, 0.115, -0.025],
  [1.34, 0.18, 0.115, -0.035],
  [1.42, 0.17, 0.095, -0.047],
  [1.47, 0.12, 0.075, -0.05],
];

function torsoAt(y: number) {
  const c = Math.min(Math.max(y, TORSO[0][0]), TORSO[TORSO.length - 1][0]);
  for (let i = 1; i < TORSO.length; i++) {
    if (c <= TORSO[i][0]) {
      const a = TORSO[i - 1];
      const b = TORSO[i];
      const k = (c - a[0]) / (b[0] - a[0]);
      return { w: a[1] + (b[1] - a[1]) * k, d: a[2] + (b[2] - a[2]) * k, z: a[3] + (b[3] - a[3]) * k };
    }
  }
  const l = TORSO[TORSO.length - 1];
  return { w: l[1], d: l[2], z: l[3] };
}

const mirrorPath = (p: Path, s: number): Path => ({ pts: p.pts.map(([x, y, z]) => [x * s, y, z] as V3), r: p.r });
const LIMBS = [mirrorPath(ARM, 1), mirrorPath(ARM, -1), mirrorPath(LEG, 1), mirrorPath(LEG, -1)];
const NECK: Path = { pts: [[0, 1.44, -0.04], [0, 1.5, -0.03], [0, 1.56, -0.01]], r: [0.05, 0.045, 0.045] };
const HEAD = { c: V([0, 1.635, 0.0]), r: V([0.068, 0.088, 0.085]) };

const MARGIN = 0.82;

/** Nearest point on a path's centreline, with the local radius. */
function nearestOnPath(path: Path, p: THREE.Vector3) {
  let best = { d: Infinity, q: new THREE.Vector3(), r: 0 };
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  for (let i = 0; i < path.pts.length - 1; i++) {
    a.set(...path.pts[i]);
    b.set(...path.pts[i + 1]);
    const ab = b.clone().sub(a);
    const t = Math.min(Math.max(p.clone().sub(a).dot(ab) / ab.lengthSq(), 0), 1);
    const q = a.clone().addScaledVector(ab, t);
    const d = q.distanceTo(p);
    if (d < best.d) best = { d, q, r: path.r[i] + (path.r[i + 1] - path.r[i]) * t };
  }
  return best;
}

/** Moves a point back inside the body if it has wandered out. */
function constrain(p: THREE.Vector3): THREE.Vector3 {
  type Cand = { nd: number; fix: () => THREE.Vector3 };
  const cands: Cand[] = [];
  // Torso: elliptical cross-section, only within its height range.
  if (p.y >= 0.76 && p.y <= 1.48) {
    const t = torsoAt(p.y);
    const nx = p.x / t.w;
    const nz = (p.z - t.z) / t.d;
    const nd = Math.hypot(nx, nz);
    cands.push({ nd, fix: () => new THREE.Vector3((nx / nd) * MARGIN * t.w, p.y, t.z + (nz / nd) * MARGIN * t.d) });
  }
  // Head ellipsoid.
  {
    const o = p.clone().sub(HEAD.c).divide(HEAD.r);
    const nd = o.length();
    cands.push({ nd, fix: () => HEAD.c.clone().add(o.multiplyScalar(MARGIN / nd).multiply(HEAD.r)) });
  }
  // Neck and limbs as capsule chains.
  for (const path of [NECK, ...LIMBS]) {
    const n = nearestOnPath(path, p);
    const nd = n.d / n.r;
    cands.push({ nd, fix: () => n.q.clone().add(p.clone().sub(n.q).multiplyScalar((MARGIN * n.r) / Math.max(n.d, 1e-6))) });
  }
  const best = cands.reduce((a, b) => (b.nd < a.nd ? b : a));
  return best.nd <= MARGIN ? p : best.fix();
}

/** Point on a limb at t ∈ [0, 1], offset sideways by `frac` of the local thickness at angle `ang`. */
function onLimb(path: Path, t: number, ang: number, frac: number, side: number): THREE.Vector3 {
  const n = path.pts.length - 1;
  const f = Math.min(Math.max(t, 0), 1) * n;
  const i = Math.min(Math.floor(f), n - 1);
  const k = f - i;
  const a = V(path.pts[i]);
  const b = V(path.pts[i + 1]);
  const c = a.clone().lerp(b, k);
  const r = path.r[i] + (path.r[i + 1] - path.r[i]) * k;
  const tan = b.clone().sub(a).normalize();
  const u = new THREE.Vector3().crossVectors(tan, new THREE.Vector3(0, 0, 1)).normalize();
  const v = new THREE.Vector3().crossVectors(tan, u).normalize();
  c.addScaledVector(u, Math.cos(ang) * r * frac).addScaledVector(v, Math.sin(ang) * r * frac);
  c.x *= side;
  return c;
}

/** The spinal cord runs inside the spine's S-curve. */
const cordAt = (y: number): V3 => {
  const t = Math.min(Math.max((1.53 - y) / 0.6, 0), 1);
  return [0, y, -0.065 + 0.02 * Math.sin(t * Math.PI * 1.6)];
};

/* ------------------------------------------------------------ Growing the network */

type Segment = { pts: THREE.Vector3[]; radius: number; system: System; dist0: number };

function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

function buildNetwork(): Segment[] {
  const out: Segment[] = [];
  const r = rng(11);

  const lengthOf = (pts: THREE.Vector3[]) => pts.reduce((sum, p, i) => (i ? sum + p.distanceTo(pts[i - 1]) : 0), 0);
  const add = (pts: THREE.Vector3[], radius: number, system: System, dist0: number) => {
    if (pts.length > 1) out.push({ pts, radius, system, dist0 });
    return dist0 + lengthOf(pts);
  };

  /**
   * A wandering branch from `p` heading roughly along `dir`, kept inside the
   * body, which may branch again. Returns nothing; adds its segments.
   */
  const grow = (p: THREE.Vector3, dir: THREE.Vector3, len: number, radius: number, system: System, dist0: number, depth: number) => {
    const steps = Math.max(3, Math.round(len / 0.012));
    const step = len / steps;
    const pts = [p.clone()];
    const d = dir.clone().normalize();
    let q = p.clone();
    for (let i = 0; i < steps; i++) {
      d.add(new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(0.5)).normalize();
      q = constrain(q.clone().addScaledVector(d, step));
      pts.push(q);
    }
    add(pts, radius, system, dist0);
    if (depth <= 0 || radius < 0.0007) return;
    const kids = 1 + Math.floor(r() * 2.2);
    for (let k = 0; k < kids; k++) {
      const i = 1 + Math.floor(r() * (pts.length - 2));
      const tan = pts[Math.min(i + 1, pts.length - 1)].clone().sub(pts[i - 1]).normalize();
      grow(pts[i], branchDir(tan), len * (0.45 + r() * 0.25), radius * 0.68, system, dist0 + (len * i) / steps, depth - 1);
    }
  };

  /** A direction 25–65° off the tangent, randomly around it. */
  const branchDir = (tan: THREE.Vector3) => {
    const perp = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).cross(tan).normalize();
    const a = 0.45 + r() * 0.7;
    return tan.clone().multiplyScalar(Math.cos(a)).addScaledVector(perp, Math.sin(a)).normalize();
  };

  /** A main trunk along given points, with branches leaving it at intervals. */
  const trunk = (pts: THREE.Vector3[], radius: number, system: System, dist0: number, branches: number, branchLen: number, depth: number) => {
    const smooth = new THREE.CatmullRomCurve3(pts).getPoints(Math.max(8, Math.round(lengthOf(pts) / 0.01)));
    const end = add(smooth, radius, system, dist0);
    const total = end - dist0;
    for (let k = 0; k < branches; k++) {
      const i = 1 + Math.floor(((k + r() * 0.8) / branches) * (smooth.length - 2));
      const tan = smooth[Math.min(i + 1, smooth.length - 1)].clone().sub(smooth[i - 1]).normalize();
      grow(smooth[i], branchDir(tan), branchLen * (0.7 + r() * 0.6), radius * 0.6, system, dist0 + (total * i) / smooth.length, depth);
    }
    return { smooth, end };
  };

  const limbLine = (path: Path, t0: number, t1: number, ang: number, frac: number, side: number, n = 18) =>
    Array.from({ length: n + 1 }, (_, k) => onLimb(path, t0 + ((t1 - t0) * k) / n, ang, frac, side));

  /* Nerves: brain, spinal cord, spinal nerves, arms and legs. */
  const brain = V([0, 1.62, -0.005]);
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    grow(brain, new THREE.Vector3(Math.cos(a), (r() - 0.35) * 1.2, Math.sin(a)), 0.06, 0.0012, NERVE, 0, 1);
  }
  const cordPts: THREE.Vector3[] = [brain.clone(), V([0, 1.57, -0.025])];
  for (let y = 1.53; y >= 0.9; y -= 0.03) cordPts.push(V(cordAt(y)));
  const cord = trunk(cordPts, 0.0042, NERVE, 0, 0, 0, 0);
  const cordDist = (y: number) => 0.06 + (1.53 - y);

  for (const s of [-1, 1]) {
    // Spinal nerves wrapping round the torso (intercostals) at every level.
    for (let y = 1.4; y >= 1.0; y -= 0.07) {
      const t = torsoAt(y - 0.02);
      const pts: THREE.Vector3[] = [V(cordAt(y))];
      const reach = 0.55 + r() * 0.35; // nerves fade out before the front, at different points
      for (let k = 1; k <= 6; k++) {
        const phi = -Math.PI / 2 + (k / 6) * Math.PI * reach;
        pts.push(V([s * t.w * (0.72 + r() * 0.08) * Math.cos(phi), y - 0.012 - k * 0.007, t.z + t.d * 0.72 * Math.sin(phi)]));
      }
      trunk(pts, 0.0009, NERVE, cordDist(y), 2, 0.035, 1);
    }
    // Arm: brachial plexus into three main nerves, branching all the way down.
    [0.6, 2.4, 4.2].forEach((ang, j) => {
      const pts = [V(cordAt(1.45 - j * 0.02)), V([s * 0.09, 1.43, -0.06]), ...limbLine(ARM, 0, 0.84, ang, 0.4, s)];
      trunk(pts, 0.002, NERVE, cordDist(1.45), 9, 0.05, 2);
    });
    // Leg: sciatic down the back, femoral down the front, both branching.
    trunk([V(cordAt(0.95)), V([s * 0.05, 0.9, -0.06]), ...limbLine(LEG, 0, 0.93, -Math.PI / 2, 0.45, s)], 0.0026, NERVE, cordDist(0.95), 14, 0.06, 2);
    trunk([V(cordAt(1.0)), V([s * 0.06, 0.92, 0.0]), ...limbLine(LEG, 0.05, 0.45, Math.PI / 2, 0.5, s)], 0.0019, NERVE, cordDist(1.0), 7, 0.05, 2);
  }
  void cord;

  /* Arteries: from the heart through the aorta to the head, arms and legs. */
  const heart = V([0.03, 1.22, 0.03]);
  const arch = trunk([heart, V([0.02, 1.31, 0.01]), V([0.0, 1.36, -0.02]), V([-0.015, 1.32, -0.04])], 0.006, ARTERY, 0, 0, 0, 0);
  const aortaPts = [V([-0.015, 1.32, -0.04]), V([-0.01, 1.2, -0.04]), V([-0.005, 1.05, -0.035]), V([0, 0.92, -0.03])];
  const aorta = trunk(aortaPts, 0.0055, ARTERY, arch.end, 10, 0.06, 2);
  const archTop = V([0.0, 1.36, -0.02]);
  for (const s of [-1, 1]) {
    // Carotid to the head, branching through the face and scalp.
    const carotid = trunk([archTop, V([s * 0.025, 1.45, -0.01]), V([s * 0.028, 1.53, 0.0]), V([s * 0.035, 1.6, 0.01])], 0.003, ARTERY, 0.15, 6, 0.05, 2);
    void carotid;
    // Arm artery.
    trunk([archTop, V([s * 0.1, 1.41, -0.04]), ...limbLine(ARM, 0, 0.86, 1.2, 0.3, s)], 0.0032, ARTERY, 0.15, 12, 0.05, 2);
    // Leg artery from the aorta's fork.
    trunk([V([0, 0.92, -0.03]), V([s * 0.05, 0.86, -0.01]), ...limbLine(LEG, 0.05, 0.94, 1.0, 0.35, s)], 0.0038, ARTERY, aorta.end, 16, 0.06, 2);
  }

  /* Veins: alongside the arteries, flowing back to the heart. */
  const vc = trunk([V([0.04, 1.36, -0.01]), V([0.035, 1.25, 0.0]), heart.clone().add(V([0.01, 0, -0.01])), V([0.03, 1.1, -0.025]), V([0.025, 0.92, -0.03])], 0.0055, VEIN, 0, 8, 0.06, 2);
  for (const s of [-1, 1]) {
    trunk([V([0.04, 1.36, -0.01]), V([s * 0.04, 1.46, 0.0]), V([s * 0.045, 1.54, 0.005]), V([s * 0.05, 1.61, 0.0])], 0.0028, VEIN, 0.12, 5, 0.05, 2);
    trunk([V([0.04, 1.36, -0.01]), V([s * 0.11, 1.4, -0.03]), ...limbLine(ARM, 0, 0.86, 3.0, 0.45, s)], 0.003, VEIN, 0.12, 12, 0.05, 2);
    trunk([V([0.025, 0.92, -0.03]), V([s * 0.055, 0.86, -0.02]), ...limbLine(LEG, 0.05, 0.94, 2.2, 0.4, s)], 0.0036, VEIN, vc.end, 16, 0.06, 2);
  }

  return out;
}

/** One merged, indexed geometry for the whole network, with system and distance attributes. */
export function networkGeometry() {
  const parts = buildNetwork().map((seg) => {
    const curve = new THREE.CatmullRomCurve3(seg.pts);
    const len = curve.getLength();
    const tubular = Math.max(4, Math.round(len / 0.008));
    const radial = seg.radius > 0.003 ? 8 : seg.radius > 0.0015 ? 5 : 3;
    const g = new THREE.TubeGeometry(curve, tubular, seg.radius, radial, false);
    const count = g.attributes.position.count;
    const uv = g.attributes.uv as THREE.BufferAttribute;
    const dist = new Float32Array(count);
    for (let k = 0; k < count; k++) dist[k] = seg.dist0 + uv.getX(k) * len;
    g.setAttribute("aDist", new THREE.BufferAttribute(dist, 1));
    g.setAttribute("aSys", new THREE.BufferAttribute(new Float32Array(count).fill(seg.system), 1));
    g.deleteAttribute("uv");
    return g;
  });
  const merged = mergeGeometries(parts);
  parts.forEach((g) => g.dispose());
  return merged;
}
