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
            {s.icon === "play" ? <GooglePlayMark /> : <Icon name={s.icon} className="size-6 shrink-0" />}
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

/** Google Play's four-colour mark. */
function GooglePlayMark() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-6 shrink-0">
      <path d="M3.6 2.3c-.3.3-.5.8-.5 1.4v16.6c0 .6.2 1.1.5 1.4L13 12 3.6 2.3Z" fill="#4285F4" />
      <path d="M16.3 15.3 13 12 3.6 21.7c.4.4 1 .4 1.7 0l11-6.4Z" fill="#EA4335" />
      <path d="M16.3 8.7 5.3 2.3c-.7-.4-1.3-.4-1.7 0L13 12l3.3-3.3Z" fill="#34A853" />
      <path d="m20.3 11-4-2.3L13 12l3.3 3.3 4-2.3c1-.6 1-1.4 0-2Z" fill="#FBBC04" />
    </svg>
  );
}
