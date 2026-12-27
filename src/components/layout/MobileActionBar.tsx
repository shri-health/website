import Link from "next/link";
import { site } from "@/config/site";

/** Calling and booking stay one tap away on phones. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 pb-[env(safe-area-inset-bottom)] sm:hidden">
      <div className="grid grid-cols-2 gap-1.5 rounded-full bg-surface/95 p-1.5 shadow-[0_16px_40px_-16px_rgb(18_24_22/0.35)] backdrop-blur-xl">
        <a href={site.contact.phoneHref} className="flex h-12 items-center justify-center rounded-full bg-butter text-[1.0625rem] text-ink">
          Call us
        </a>
        <Link href="/contact#enquiry" className="flex h-12 items-center justify-center rounded-full bg-green-700 text-[1.0625rem] text-white">
          Book a visit
        </Link>
      </div>
    </div>
  );
}
