/**
 * Prefix a `public/` path with the site's base path. Empty normally; `/website`
 * on the GitHub Pages build (see next.config.ts). next/image handles this itself
 * via `image-loader.ts`; use this for plain <img>, model files and the manifest.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string) {
  return path.startsWith("/") && !path.startsWith(`${BASE_PATH}/`) ? `${BASE_PATH}${path}` : path;
}
