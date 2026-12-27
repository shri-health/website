import Link from "next/link";
import { site } from "@/config/site";

/** Calling and booking stay one tap away on phones. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 pb-[env(safe-area-inset-bottom)] sm:hidden">
      <div className="grid grid-cols-2 gap-1.5 rounded-md border border-ink/10 bg-ivory/95 p-1.5 shadow-panel backdrop-blur-xl">
        <a href={site.contact.phoneHref} className="type-label flex h-12 items-center justify-center rounded-sm text-ink shadow-[inset_0_0_0_1px_var(--color-ink)]">
          Call us
        </a>
        <Link href="/contact#enquiry" className="type-label flex h-12 items-center justify-center rounded-sm bg-ink text-ivory">
          Book a visit
        </Link>
      </div>
    </div>
  );
}
