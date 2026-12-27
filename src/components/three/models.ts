"use client";

import { useLoader } from "@react-three/fiber";
import { useMemo } from "react";
import * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { clone as cloneSkinned } from "three/addons/utils/SkeletonUtils.js";

/**
 * Shared loading for every open-source model on the site (see content/credits.ts).
 * Files are meshopt-compressed GLBs in /public/models.
 */

export const MODEL_FILES = [
  "man",
  "woman",
  "armchair",
  "plant",
  "lamp",
  "rug",
  "door",
  "sidetable",
  "tube",
  "microscope",
  "labset",
  "phone",
  "house",
  "body",
  "heart",
  "kidneys",
  "brain",
] as const;
export type ModelName = (typeof MODEL_FILES)[number];

export const modelUrl = (name: ModelName) => `/models/${name}.glb`;

const extend = (loader: GLTFLoader) => {
  loader.setMeshoptDecoder(MeshoptDecoder);
};

/** Loads a model (suspends until ready). Cached by URL, so each file downloads once. */
export function useGLB(name: ModelName): GLTF {
  return useLoader(GLTFLoader, modelUrl(name), extend);
}

/** Start downloading models before they are needed. */
export function preloadModels(names: readonly ModelName[]) {
  names.forEach((n) => useLoader.preload(GLTFLoader, modelUrl(n), extend));
}

type Fit = { height?: number; width?: number; depth?: number };
type Recolor = Record<string, string>;

/**
 * Clones a loaded scene so it can be placed more than once, scales it to a
 * real-world size, stands it on y = 0 centred on x/z, and recolours materials
 * by name so every model shares the site's palette.
 */
export function prepareModel(gltf: GLTF, opts: { fit: Fit; recolor?: Recolor; tint?: string; skinned?: boolean; shadows?: boolean }) {
  const root = opts.skinned ? (cloneSkinned(gltf.scene) as THREE.Object3D) : gltf.scene.clone(true);

  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    if (opts.shadows !== false) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
    const swap = (m: THREE.Material) => {
      const src = m as THREE.MeshStandardMaterial;
      const next = new THREE.MeshStandardMaterial({
        color: src.color?.clone() ?? new THREE.Color("#ffffff"),
        map: src.map ?? null,
        roughness: 0.75,
        metalness: 0,
        transparent: src.transparent,
        opacity: src.opacity,
        side: src.side,
      });
      const named = opts.recolor?.[m.name];
      if (named) {
        next.color.set(named);
        next.map = null;
      } else if (opts.tint) {
        next.color.lerp(new THREE.Color(opts.tint), 0.35);
      }
      next.name = m.name;
      return next;
    };
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(swap) : swap(mesh.material);
  });

  // Fit to size using the bind-pose bounds.
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const k = opts.fit.height ? opts.fit.height / size.y : opts.fit.width ? opts.fit.width / size.x : opts.fit.depth! / size.z;
  const center = box.getCenter(new THREE.Vector3());

  const wrapper = new THREE.Group();
  root.position.set(-center.x, -box.min.y, -center.z);
  const scaler = new THREE.Group();
  scaler.scale.setScalar(k);
  scaler.add(root);
  wrapper.add(scaler);
  return wrapper;
}

/** Memoised `prepareModel` for a component. */
export function useModel(name: ModelName, opts: Parameters<typeof prepareModel>[1]) {
  const gltf = useGLB(name);
  const key = JSON.stringify(opts);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => ({ object: prepareModel(gltf, opts), animations: gltf.animations }), [gltf, key]);
}

/**
 * Attaches an object to a named bone so it moves with the animation.
 * Compensates for the bone's world scale, so `size` is in world metres.
 */
/** Finds a bone by its Blender name. GLTFLoader strips dots ("Fingers.R" → "FingersR"), so both forms are tried. */
export function findBone(root: THREE.Object3D, name: string) {
  return root.getObjectByName(name) ?? root.getObjectByName(name.replace(/\./g, "")) ?? null;
}

export function attachToBone(root: THREE.Object3D, boneName: string, object: THREE.Object3D, offset: [number, number, number] = [0, 0, 0]) {
  const bone = findBone(root, boneName);
  if (!bone) return null;
  root.updateMatrixWorld(true);
  const s = new THREE.Vector3();
  bone.getWorldScale(s);
  const holder = new THREE.Group();
  holder.scale.set(1 / s.x, 1 / s.y, 1 / s.z);
  holder.position.set(offset[0] / s.x, offset[1] / s.y, offset[2] / s.z);
  holder.add(object);
  bone.add(holder);
  return holder;
}
