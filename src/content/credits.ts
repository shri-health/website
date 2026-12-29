/**
 * Open-source 3D models used on the site. CC-BY models must stay credited (small print on
 * /terms). Originals are kept in assets-src/models; the optimised copies in
 * public/models are what the site loads (gltf-transform, meshopt).
 * All were downloaded from poly.pizza.
 */
export type ModelCredit = { file: string; title: string; author: string; license: "CC0 1.0" | "CC-BY 3.0"; source: string };

export const modelCredits: ModelCredit[] = [
  { file: "body.glb", title: "Male base", author: "Артур Мигранов", license: "CC-BY 3.0", source: "https://poly.pizza/m/eWGDnQ0jzmH" },
  { file: "heart.glb", title: "Heart", author: "Poly by Google", license: "CC-BY 3.0", source: "https://poly.pizza/m/5POtMKIT_Ze" },
  { file: "kidneys.glb", title: "Kidneys", author: "Poly by Google", license: "CC-BY 3.0", source: "https://poly.pizza/m/fF04IGr3X6q" },
  { file: "brain.glb", title: "Brain", author: "J-Toastie", license: "CC-BY 3.0", source: "https://poly.pizza/m/YihDCHsOPO" },
  // Organs in the body scan (CC0: no credit required, listed for transparency).
  { file: "organ-brain.glb", title: "Anatomical Human Brain", author: "Mint", license: "CC0 1.0", source: "https://mint.gg/free-3d-models/anatomical-human-brain" },
  { file: "organ-heart.glb", title: "Anatomical Human Heart", author: "Mint", license: "CC0 1.0", source: "https://mint.gg/free-3d-models/anatomical-human-heart" },
  { file: "organ-lungs.glb", title: "Anatomical Human Lungs", author: "Mint", license: "CC0 1.0", source: "https://mint.gg/free-3d-models/anatomical-human-lungs" },
  { file: "organ-liver.glb", title: "Anatomical Human Liver", author: "Mint", license: "CC0 1.0", source: "https://mint.gg/free-3d-models/anatomical-human-liver" },
  { file: "organ-kidney.glb", title: "Anatomical Human Kidney", author: "Mint", license: "CC0 1.0", source: "https://mint.gg/free-3d-models/anatomical-human-kidney" },
  { file: "organ-stomach.glb", title: "Anatomical Human Stomach", author: "Mint", license: "CC0 1.0", source: "https://mint.gg/free-3d-models/anatomical-human-stomach" },
];

/**
 * Photographs that need credit (e.g. Unsplash, CC-BY). Pexels and owned photos
 * need none. Listed in small print at the foot of /terms.
 */
export type PhotoCredit = { file: string; title: string; author: string; license: string; source: string };

export const photoCredits: PhotoCredit[] = [];
