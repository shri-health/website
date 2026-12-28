"use client";

import { asset } from "@/lib/asset";

/** GitHub Pages build only: no image optimizer there, so serve the file as-is under the base path. */
export default function pagesImageLoader({ src }: { src: string; width: number; quality?: number }) {
  return asset(src);
}
