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
 * Openly licensed photographs (Flickr and Wikimedia Commons, found through
 * Openverse). Resized to WebP in public/images/photos; originals unchanged
 * otherwise. Credit is required by every licence here; BY-SA photos are shared
 * under the same licence.
 */
export type PhotoCredit = { file: string; title: string; author: string; license: string; source: string };

export const photoCredits: PhotoCredit[] = [
  { file: "nurse-bp-home.webp", title: "Amma's Physiotherapy", author: "mynameisharsha", license: "CC BY-SA 2.0", source: "https://www.flickr.com/photos/27526538@N07/2936899132" },
  { file: "carer-bp-floor.webp", title: "Amma's Physiotherapy", author: "mynameisharsha", license: "CC BY-SA 2.0", source: "https://www.flickr.com/photos/27526538@N07/2936897126" },
  { file: "doctor-consult.webp", title: "Physiotherapy Round 1 (30)", author: "mynameisharsha", license: "CC BY-SA 2.0", source: "https://www.flickr.com/photos/27526538@N07/2920516662" },
  { file: "physio-elderly.webp", title: "Physiotherapy Round 1 (5)", author: "mynameisharsha", license: "CC BY-SA 2.0", source: "https://www.flickr.com/photos/27526538@N07/2920517874" },
  { file: "lab-tubes.webp", title: "IMG_9038", author: "Neeta Lind", license: "CC BY 2.0", source: "https://www.flickr.com/photos/71132408@N00/3572379176" },
  { file: "lab-india.webp", title: "Clinical Pathology Blood Testing Laboratory in Navi Mumbai, India", author: "Goleisureintl", license: "CC BY 4.0", source: "https://commons.wikimedia.org/w/index.php?curid=192821214" },
  { file: "elderly-couple.webp", title: "My grandmother and grandmother are sitting", author: "Sudip sarkar", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:My_grandmother_and_grandmother_are_sitting.jpg" },
  { file: "elderly-woman.webp", title: "Indian grandmother", author: "PlaneMad", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Indian_grandmother.jpg" },
  { file: "grandson-selfie.webp", title: "Rajasthani culture", author: "Dushyant mehta", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Rajasthani_culture.jpg" },
];
