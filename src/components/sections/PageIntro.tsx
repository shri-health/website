import Link from "next/link";
import { breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";

/** Opening of inner pages: where you are, what the page is about, and the callback action. Emits BreadcrumbList data. */
export function PageIntro({ title, intro, crumb, path, secondary }: { title: string; intro: string; crumb: string; path: string; secondary?: { href: string; label: string } }) {
  return (
    <div className="border-b border-line/70 bg-ivory">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: crumb, path }])} />
      <div className="container-page py-14 lg:py-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex gap-2 text-sm text-ink-muted">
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
        <h1 className="type-hero mt-5 max-w-3xl">{title}</h1>
        <p className="mt-5 max-w-2xl leading-relaxed text-ink-soft">{intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="#enquiry" size="lg">
            Request a callback
          </ButtonLink>
          {secondary && (
            <ButtonLink href={secondary.href} size="lg" variant="outline">
              {secondary.label}
            </ButtonLink>
          )}
        </div>
      </div>
    </div>
  );
}
