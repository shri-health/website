import Link from "next/link";
import { site } from "@/config/site";

/** Calling and booking stay one tap away on phones. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 pb-[env(safe-area-inset-bottom)] sm:hidden">
      <div className="grid grid-cols-2 gap-1.5 rounded-full border border-white/60 bg-ivory/90 p-1.5 shadow-panel backdrop-blur-xl">
        <a href={site.contact.phoneHref} className="flex h-12 items-center justify-center rounded-full font-medium text-ink shadow-[inset_0_0_0_1px_var(--color-line-strong)]">
          Call us
        </a>
        <Link href="/contact#enquiry" className="flex h-12 items-center justify-center rounded-full bg-green-700 font-medium text-white">
          Book a visit
        </Link>
      </div>
    </div>
  );
}
