/**
 * Open-source 3D models used on the site. CC-BY models must stay credited on
 * /credits. Originals are kept in assets-src/models; the optimised copies in
 * public/models are what the site loads (gltf-transform, meshopt).
 * All were downloaded from poly.pizza.
 */
export type ModelCredit = { file: string; title: string; author: string; license: "CC0 1.0" | "CC-BY 3.0"; source: string };

export const modelCredits: ModelCredit[] = [
  { file: "man.glb", title: "Man (animated)", author: "Quaternius", license: "CC0 1.0", source: "https://poly.pizza/m/HMnuH5geEG" },
  { file: "woman.glb", title: "Woman Casual (animated)", author: "Quaternius", license: "CC0 1.0", source: "https://poly.pizza/m/jpKRgGDxhk" },
  { file: "body.glb", title: "Male base", author: "Артур Мигранов", license: "CC-BY 3.0", source: "https://poly.pizza/m/eWGDnQ0jzmH" },
  { file: "heart.glb", title: "Heart", author: "Poly by Google", license: "CC-BY 3.0", source: "https://poly.pizza/m/5POtMKIT_Ze" },
  { file: "kidneys.glb", title: "Kidneys", author: "Poly by Google", license: "CC-BY 3.0", source: "https://poly.pizza/m/fF04IGr3X6q" },
  { file: "brain.glb", title: "Brain", author: "J-Toastie", license: "CC-BY 3.0", source: "https://poly.pizza/m/YihDCHsOPO" },
  { file: "armchair.glb", title: "Armchair", author: "CreativeTrio", license: "CC0 1.0", source: "https://poly.pizza/m/myd1WSucAz" },
  { file: "plant.glb", title: "Houseplant", author: "Quaternius", license: "CC0 1.0", source: "https://poly.pizza/m/bfLOqIV5uP" },
  { file: "lamp.glb", title: "Lamp Round Floor", author: "Kenney", license: "CC0 1.0", source: "https://poly.pizza/m/8LiDIfXVLi" },
  { file: "rug.glb", title: "Rug Round", author: "Kenney", license: "CC0 1.0", source: "https://poly.pizza/m/jeDDiN69Ze" },
  { file: "door.glb", title: "Door", author: "Quaternius", license: "CC0 1.0", source: "https://poly.pizza/m/a948jjnuaL" },
  { file: "sidetable.glb", title: "Side table", author: "Darwin Yamamoto", license: "CC-BY 3.0", source: "https://poly.pizza/m/dfL6q_VTWVf" },
  { file: "tube.glb", title: "Test Tube, red liquid", author: "Jakob Hippe", license: "CC-BY 3.0", source: "https://poly.pizza/m/cXYIYXO9mVP" },
  { file: "microscope.glb", title: "Microscope", author: "Colonel Cthulu", license: "CC-BY 3.0", source: "https://poly.pizza/m/05VXLT8kN4k" },
  { file: "labset.glb", title: "Blocks Lab Equipment", author: "Don Carson", license: "CC-BY 3.0", source: "https://poly.pizza/m/atB26Z6BPd0" },
  { file: "phone.glb", title: "Cell phone", author: "Poly by Google", license: "CC-BY 3.0", source: "https://poly.pizza/m/3oGDGMrc6rm" },
  { file: "house.glb", title: "House", author: "Poly by Google", license: "CC-BY 3.0", source: "https://poly.pizza/m/6PGyqELX8M-" },
];
