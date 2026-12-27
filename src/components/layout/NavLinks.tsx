"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/config/site";
import { cn } from "@/lib/cn";

/** Main navigation, with the current page marked for screen readers and sighted visitors. */
export function NavLinks({ className, linkClassName, onNavigate }: { className?: string; linkClassName?: string; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <ul className={className}>
      {mainNav.map((item) => {
        const active = pathname === item.href;
        return (
          <li key={item.href}>
            <Link href={item.href} onClick={onNavigate} aria-current={active ? "page" : undefined} className={cn("block", linkClassName, active && "!text-green-700")}>
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
