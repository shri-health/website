import Link from "next/link";
import { footerNav, site } from "@/config/site";
import { AppStoreButtons } from "@/components/ui/AppStoreButtons";
import { Logo } from "@/components/ui/Logo";

export function SiteFooter() {
  const { contact } = site;
  return (
    <footer className="px-3 pb-28 sm:pb-3">
      <div className="mx-auto max-w-[80rem] rounded-lg bg-green-900 px-6 pb-8 pt-16 text-white/70 sm:px-12">
        <div className="grid gap-14 border-b border-white/10 pb-14 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo onDark />
            <p className="mt-6">Doctor-led health care at home for older adults, with a Health Manager who answers day and night.</p>
            <AppStoreButtons onDark className="mt-8" />
          </div>
          <nav aria-label="Footer">
            <h2 className="text-sm font-medium text-white">Explore</h2>
            <ul className="mt-5 space-y-3">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="text-sm font-medium text-white">Talk to us</h2>
            <a href={contact.phoneHref} className="mt-5 block font-serif text-3xl tabular-nums text-white hover:underline">
              {contact.phoneDisplay}
            </a>
            <p className="mt-1">Answered 24 hours, every day</p>
            <ul className="mt-6 space-y-3">
              <li>
                <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  WhatsApp us
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="hover:text-white">
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="pt-8 text-xs text-white/50">© {site.legalName}. A care membership, not insurance. In a medical emergency, call 112.</p>
      </div>
    </footer>
  );
}
