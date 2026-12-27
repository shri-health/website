import * as THREE from "three";

/**
 * Where everything stands in the miniature world (metres). Three islands:
 * Dadaji's home in the middle, the partner lab to the right, and his
 * daughter's home in another city to the left.
 */
export const HOME = new THREE.Vector3(0, 0, 0);
export const LAB = new THREE.Vector3(6.2, 0, -1.6);
export const FAMILY = new THREE.Vector3(-6.4, 0, -1.6);

export const CHAIR = new THREE.Vector3(0, 0, -0.25);
export const DOOR = new THREE.Vector3(-2.05, 0, -1.75);

/** Nurse walks in through the door and stops at Dadaji's left. */
export const NURSE_PATH = new THREE.CatmullRomCurve3([
  new THREE.Vector3(-2.0, 0, -1.4),
  new THREE.Vector3(-1.7, 0, -0.2),
  new THREE.Vector3(-0.85, 0, 0.45),
]);

/** Doctor walks in behind the chair and stops at Dadaji's right. */
export const DOCTOR_PATH = new THREE.CatmullRomCurve3([
  new THREE.Vector3(-2.0, 0, -1.4),
  new THREE.Vector3(-0.6, 0, -1.35),
  new THREE.Vector3(1.05, 0, -0.6),
  new THREE.Vector3(0.95, 0, 0.45),
]);

export const MICROSCOPE = new THREE.Vector3(LAB.x - 0.35, 0.95, LAB.z + 0.05);
export const DAUGHTER = new THREE.Vector3(FAMILY.x + 0.35, 0, FAMILY.z + 1.1);

/** One camera shot per step (index 0 is the hero). */
export const shots: { pos: [number, number, number]; look: [number, number, number] }[] = [
  { pos: [2.6, 2.6, 6.9], look: [0.1, 0.85, 0] }, // hero: Dadaji's home
  { pos: [1.3, 1.55, 3.0], look: [0, 1.0, 0] }, // tired: close on Dadaji
  { pos: [-0.9, 1.8, 3.9], look: [-0.5, 0.9, 0] }, // nurse: door, nurse and Dadaji
  { pos: [4.6, 2.3, 2.9], look: [LAB.x, 0.95, LAB.z] }, // lab
  { pos: [0.7, 1.85, 4.6], look: [0.05, 1.05, 0] }, // doctor
  { pos: [-2.6, 4.4, 10.2], look: [-3.0, 1.1, -0.8] }, // band: home and family together
  { pos: [0.4, 2.5, 6.4], look: [0, 0.9, 0] }, // happy: the whole home
];
