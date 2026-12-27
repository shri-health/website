import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

/** Store links in our own style, each naming exactly where it goes. */
export function AppStoreButtons({ className, onDark }: { className?: string; onDark?: boolean }) {
  const stores = [
    { href: site.apps.playStore, icon: "play" as const, small: "Get it on", big: "Google Play" },
    { href: site.apps.appStore, icon: "apple" as const, small: "Download on the", big: "App Store" },
  ];
  return (
    <ul className={cn("flex flex-wrap gap-2.5", className)}>
      {stores.map((s) => (
        <li key={s.big}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("flex h-14 items-center gap-3 rounded-full pl-4 pr-6 transition-colors", onDark ? "bg-white text-ink hover:bg-ivory" : "bg-ink text-white hover:bg-green-900")}
          >
            <Icon name={s.icon} className="size-6 shrink-0" />
            <span className="flex flex-col leading-none">
              <span className="text-[0.8125rem] opacity-70">{s.small}</span>
              <span className="mt-1 font-medium">{s.big}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
