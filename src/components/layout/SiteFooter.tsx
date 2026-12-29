import Link from "next/link";
import { footerNav, site } from "@/config/site";
import { AppStoreButtons } from "@/components/ui/AppStoreButtons";

/** Footer (the previous Shri Health design, kept as is): contact and links on a grid, then the name set edge to edge. */
export function SiteFooter() {
  const { contact } = site;
  return (
    <footer className="relative overflow-hidden bg-green-900 pb-24 font-gsans text-white/70 sm:pb-0">
      <div className="mx-auto max-w-[90rem] px-4 pt-20 sm:px-6">
        <div className="grid gap-12 border-b border-white/12 pb-14 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <span className="type-label block text-white/75">Talk to us</span>
            <a href={contact.phoneHref} className="mt-6 block font-gsans text-[clamp(1.6rem,1.2rem+1.6vw,2.6rem)] font-medium leading-none tracking-[-0.03em] text-ivory hover:text-gold-300">
              {contact.phoneDisplay}
            </a>
            <p className="mt-3">Our Customer Support team can assist you with appointments, service availability, home visits, payments, and other healthcare-related queries. 24 hours a day.</p>
            <AppStoreButtons onDark className="mt-8" />
          </div>
          <nav aria-label="Footer">
            <span className="type-label block text-white/75">Explore</span>
            <ul className="mt-6 space-y-2.5">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-ivory">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <span className="type-label block text-white/75">Elsewhere</span>
            <ul className="mt-6 space-y-2.5">
              <li>
                <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="hover:text-ivory">
                  {contact.email}
                </a>
              </li>
              <li>{site.serviceArea}</li>
            </ul>
          </div>
        </div>
        <div className="type-label flex flex-wrap justify-between gap-4 py-6 text-white/45">
          <span>
            {/* This face draws © as a small raised mark; an icon at cap height matches the label text. */}
            <svg aria-label="Copyright" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="mr-[0.35em] inline-block size-[1.05em] align-[-0.17em]">
              <circle cx="12" cy="12" r="10" />
              <path d="M15.3 9.2a4.2 4.2 0 1 0 0 5.6" />
            </svg>
            {site.legalName}
          </span>
          <span>A care membership, not insurance. In an emergency, call 112.</span>
        </div>
      </div>
      <p aria-hidden className="pointer-events-none select-none whitespace-nowrap text-center font-gsans text-[20.5vw] font-medium leading-[0.78] tracking-[-0.06em] text-ivory/[0.08]">
        Shri Health
      </p>
    </footer>
  );
}
