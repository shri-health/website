import { site } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

/** Floating glass header, identical on every page. */
export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-6 focus:z-50 focus:rounded-full focus:bg-green-700 focus:px-5 focus:py-3 focus:text-white"
      >
        Skip to main content
      </a>
      <div className="mx-auto flex h-[3.75rem] max-w-[80rem] items-center justify-between gap-4 rounded-full border border-white/60 bg-ivory/80 pl-4 pr-1.5 shadow-chip backdrop-blur-xl">
        <Logo priority />
        <nav aria-label="Main" className="hidden lg:block">
          <NavLinks className="flex items-center" linkClassName="whitespace-nowrap rounded-full px-4 py-2 text-[0.975rem] font-medium text-ink-soft transition-colors hover:text-ink" />
        </nav>
        <div className="flex items-center gap-1">
          <a href={site.contact.phoneHref} className="hidden whitespace-nowrap px-4 text-[0.975rem] font-medium tabular-nums text-ink hover:underline xl:block">
            {site.contact.phoneDisplay}
          </a>
          <span className="hidden sm:block">
            <ButtonLink href="/contact#enquiry">Book a visit</ButtonLink>
          </span>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
