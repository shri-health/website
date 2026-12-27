import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * A modern phone drawn in CSS: brushed-metal bezel, side buttons, Dynamic
 * Island, iOS status bar and home indicator. Children are the app screen.
 * Size it with a width class; the height follows the real 19.5:9 ratio.
 */
export function PhoneFrame({ children, className, time = "9:41", dark = false }: { children: ReactNode; className?: string; time?: string; dark?: boolean }) {
  return (
    <div className={cn("relative aspect-[9/19.5] w-72", className)}>
      {/* Side buttons */}
      <span aria-hidden className="absolute -left-[3px] top-[17%] h-[4%] w-[3px] rounded-l bg-[#3b3f3e]" />
      <span aria-hidden className="absolute -left-[3px] top-[24%] h-[7.5%] w-[3px] rounded-l bg-[#3b3f3e]" />
      <span aria-hidden className="absolute -left-[3px] top-[33%] h-[7.5%] w-[3px] rounded-l bg-[#3b3f3e]" />
      <span aria-hidden className="absolute -right-[3px] top-[27%] h-[11%] w-[3px] rounded-r bg-[#3b3f3e]" />
      {/* Bezel */}
      <div className="absolute inset-0 rounded-[14%/6.5%] bg-[linear-gradient(145deg,#5b605e_0%,#2a2d2c_18%,#16191a_50%,#2d3130_82%,#5b605e_100%)] p-[2.2%] shadow-[0_50px_90px_-30px_rgb(6_32_30/0.55),0_18px_36px_-18px_rgb(0_0_0/0.45)]">
        <div className="h-full w-full rounded-[12.5%/5.8%] bg-black p-[1.6%]">
          <div className={cn("relative h-full w-full overflow-hidden rounded-[11.5%/5.3%]", dark ? "bg-[#0b0f0e] text-white" : "bg-[#f3f6f4] text-ink")}>
            <StatusBar time={time} dark={dark} />
            <span aria-hidden className="absolute left-1/2 top-[1.4%] z-30 h-[3.6%] w-[31%] -translate-x-1/2 rounded-full bg-black" />
            <div className="absolute inset-0 pt-[13%]">{children}</div>
            <span aria-hidden className={cn("absolute bottom-[1.1%] left-1/2 z-30 h-[0.55%] w-[35%] -translate-x-1/2 rounded-full", dark ? "bg-white/80" : "bg-black/85")} />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBar({ time, dark }: { time: string; dark: boolean }) {
  return (
    <div aria-hidden className={cn("absolute inset-x-0 top-0 z-20 flex h-[6.6%] items-center justify-between px-[9%] pt-[1.2%] text-[0.72rem] font-semibold tracking-tight", dark ? "text-white" : "text-black")}>
      <span className="w-[22%] text-center">{time}</span>
      <span className="flex items-center gap-[0.28rem]">
        <svg viewBox="0 0 18 12" className="h-[0.62rem]" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="0.8" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
          <rect x="10" y="3" width="3" height="9" rx="0.8" />
          <rect x="15" y="0" width="3" height="12" rx="0.8" />
        </svg>
        <svg viewBox="0 0 16 12" className="h-[0.62rem]" fill="currentColor">
          <path d="M8 2.6c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .8C5.2.8 2.6 1.9.8 3.7L2 5a8.6 8.6 0 0 1 6-2.4Z" />
          <path d="M8 6.2c1.3 0 2.5.5 3.4 1.3l1.2-1.3A6.7 6.7 0 0 0 8 4.4c-1.8 0-3.4.7-4.6 1.8l1.2 1.3c.9-.8 2.1-1.3 3.4-1.3Z" />
          <path d="M8 9.8 10.1 7.6A3 3 0 0 0 8 6.8c-.8 0-1.6.3-2.1.8L8 9.8Z" />
        </svg>
        <svg viewBox="0 0 27 13" className="h-[0.7rem]">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.6" fill="none" stroke="currentColor" opacity="0.4" />
          <rect x="2.2" y="2.2" width="18.5" height="8.6" rx="2.2" fill="currentColor" />
          <path d="M25 4.3v4.4c.9-.3 1.5-1.2 1.5-2.2s-.6-1.9-1.5-2.2Z" fill="currentColor" opacity="0.45" />
        </svg>
      </span>
    </div>
  );
}
