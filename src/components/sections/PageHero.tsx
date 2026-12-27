import Link from "next/link";
import type { ReactNode } from "react";
import { breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

/** Opening of inner pages: breadcrumb, H1 and intro. Emits BreadcrumbList structured data. */
export function PageHero({ title, intro, crumb, path, children }: { title: string; intro: string; crumb: string; path: string; children?: ReactNode }) {
  return (
    <div className="bg-ivory">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: crumb, path }])} />
      <div className="container-page pb-16 pt-36 lg:pb-24 lg:pt-44">
        <nav aria-label="Breadcrumb">
          <ol className="flex gap-2 text-ink-muted">
            <li>
              <Link href="/" className="hover:text-ink hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink">
              {crumb}
            </li>
          </ol>
        </nav>
        <h1 className="type-hero mt-8 max-w-4xl">{title}</h1>
        <p className="measure mt-7 text-lg text-ink-soft">{intro}</p>
        {children}
      </div>
    </div>
  );
}
