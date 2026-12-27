/**
 * Open-source 3D models used on the site. CC-BY models must stay credited on
 * /credits. Originals are kept in assets-src/models; the optimised copies in
 * public/models are what the site loads (gltf-transform, meshopt).
 * All were downloaded from poly.pizza.
 */
export type ModelCredit = { file: string; title: string; author: string; license: "CC0 1.0" | "CC-BY 3.0"; source: string };

export const modelCredits: ModelCredit[] = [
  { file: "body.glb", title: "Male base", author: "Артур Мигранов", license: "CC-BY 3.0", source: "https://poly.pizza/m/eWGDnQ0jzmH" },
  { file: "heart.glb", title: "Heart", author: "Poly by Google", license: "CC-BY 3.0", source: "https://poly.pizza/m/5POtMKIT_Ze" },
  { file: "kidneys.glb", title: "Kidneys", author: "Poly by Google", license: "CC-BY 3.0", source: "https://poly.pizza/m/fF04IGr3X6q" },
  { file: "brain.glb", title: "Brain", author: "J-Toastie", license: "CC-BY 3.0", source: "https://poly.pizza/m/YihDCHsOPO" },
];

/**
 * Photographs that need credit (e.g. Unsplash, CC-BY). Pexels and owned photos
 * need none. The Photographs block on /credits hides itself when this is empty.
 */
export type PhotoCredit = { file: string; title: string; author: string; license: string; source: string };

export const photoCredits: PhotoCredit[] = [];
