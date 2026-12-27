import "server-only";
import fs from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "public", "images", "photos");
const EXT = [".webp", ".jpg", ".jpeg", ".png", ".avif"];

/**
 * Public URL of `public/images/photos/<name>.<ext>` if the file exists, else
 * undefined. Resolved at build time (pages are static), so dropping a photo in
 * the folder is enough: no code change needed.
 */
export function photo(name: string): string | undefined {
  for (const ext of EXT) {
    if (fs.existsSync(path.join(DIR, name + ext))) return `/images/photos/${name}${ext}`;
  }
  return undefined;
}

/** A PageHero `image` prop for `hero-<page>`, or undefined when the photo isn't there yet. */
export function heroPhoto(page: string, alt: string, position?: string) {
  const src = photo(`hero-${page}`);
  return src ? { src, alt, position } : undefined;
}
