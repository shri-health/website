import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import emblem from "../../../public/brand/emblem.png";
import wordmark from "../../../public/brand/wordmark-name.png";

/** The supplied logo: emblem and wordmark, never redrawn. `onDark` inverts the black wordmark to white. */
export function Logo({ className, onDark, priority }: { className?: string; onDark?: boolean; priority?: boolean }) {
  return (
    <Link href="/" className={cn("inline-flex shrink-0 items-center gap-2 rounded-full", className)} aria-label={`${site.name}, home`}>
      <Image src={emblem} alt="" priority={priority} className="size-10" sizes="40px" />
      <Image src={wordmark} alt="" priority={priority} className={cn("h-[1.15rem] w-auto", onDark && "invert")} sizes="160px" />
    </Link>
  );
}
