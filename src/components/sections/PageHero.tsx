import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { cn } from "@/lib/cn";

type HeroImage = { src: string; alt: string; /** CSS object-position, e.g. "70% 30%" */ position?: string };

/**
 * Opening of inner pages: breadcrumb, H1 and intro. With `image`, the photo
 * fills the hero behind a green scrim and the text turns white.
 * Emits BreadcrumbList structured data.
 */
export function PageHero({ title, intro, crumb, path, image, children }: { title: string; intro: string; crumb: string; path: string; image?: HeroImage; children?: ReactNode }) {
  const onPhoto = Boolean(image);
  return (
    <div className={cn("relative overflow-hidden", onPhoto ? "rounded-b-lg bg-green-900 text-white" : "bg-ivory")}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: crumb, path }])} />
      {image && (
        <>
          <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover motion-safe:animate-[herozoom_2.4s_cubic-bezier(.22,1,.36,1)_both]" style={{ objectPosition: image.position ?? "center" }} />
          <span aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgb(6_32_30/0.92)_0%,rgb(6_32_30/0.7)_45%,rgb(6_32_30/0.15)_100%)] max-lg:bg-[linear-gradient(180deg,rgb(6_32_30/0.75)_0%,rgb(6_32_30/0.88)_100%)]" />
        </>
      )}
      <div className={cn("relative mx-auto max-w-[90rem] px-4 pb-16 pt-36 sm:px-6 lg:px-10 lg:pb-24 lg:pt-44", onPhoto && "flex min-h-[78svh] flex-col justify-end lg:min-h-[86svh]")}>
        <nav aria-label="Breadcrumb" className="motion-safe:animate-[heroup_.9s_cubic-bezier(.22,1,.36,1)_.1s_both]">
          <ol className={cn("flex gap-2", onPhoto ? "text-white/65" : "text-ink-muted")}>
            <li>
              <Link href="/" className={cn("hover:underline", onPhoto ? "hover:text-white" : "hover:text-ink")}>
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className={onPhoto ? "text-white" : "text-ink"}>
              {crumb}
            </li>
          </ol>
        </nav>
        <h1 className="type-hero mt-8 max-w-4xl motion-safe:animate-[heroup_1s_cubic-bezier(.22,1,.36,1)_.2s_both]">{title}</h1>
        <p className={cn("measure mt-7 text-lg motion-safe:animate-[heroup_1s_cubic-bezier(.22,1,.36,1)_.35s_both]", onPhoto ? "text-white/80" : "text-ink-soft")}>{intro}</p>
        {children}
      </div>
    </div>
  );
}
