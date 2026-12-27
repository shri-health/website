import { cn } from "@/lib/cn";

/**
 * The Shri Health app's home tab, drawn at phone scale for marketing mock-ups.
 * Readings and names are illustrative. Sizes are tuned for a ~18rem-wide PhoneFrame.
 */
export function AppHomeScreen() {
  return (
    <div className="flex h-full flex-col text-[0.7rem] leading-tight">
      <div className="flex-1 overflow-hidden px-[6%]">
        {/* Header */}
        <div className="flex items-center justify-between pt-1">
          <div>
            <p className="text-[0.62rem] text-ink-muted">Thursday, 12 June</p>
            <p className="mt-0.5 text-[1.05rem] font-semibold tracking-tight">Namaste, Kamla ji</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="relative grid size-7 place-items-center rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.08)]">
              <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0" />
              </svg>
              <span className="absolute right-1 top-1 size-1.5 rounded-full bg-[#e5533d] ring-2 ring-white" />
            </span>
            <span className="grid size-7 place-items-center rounded-full bg-gold-300 text-[0.62rem] font-semibold text-green-900">KS</span>
          </div>
        </div>

        {/* Next visit */}
        <div className="mt-3 overflow-hidden rounded-[1rem] bg-green-700 p-3 text-white">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/15 px-2 py-0.5 text-[0.58rem] font-medium">Nurse visit · Today</span>
            <span className="flex items-center gap-1 text-[0.58rem] text-scan">
              <span className="size-1.5 animate-pulse rounded-full bg-scan" /> On the way
            </span>
          </div>
          <p className="mt-2 text-[1rem] font-semibold">10:00 – 10:45 am</p>
          <p className="text-[0.62rem] text-white/70">Blood pressure, sugar and medicines review</p>
          <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-white/15">
            <span className="block h-full w-[68%] rounded-full bg-scan" />
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
            <span className="rounded-full bg-white py-1.5 text-center text-[0.62rem] font-semibold text-green-800">Call nurse</span>
            <span className="rounded-full bg-white/15 py-1.5 text-center text-[0.62rem] font-medium">Details</span>
          </div>
        </div>

        {/* Vitals */}
        <div className="mt-3 flex items-baseline justify-between">
          <p className="text-[0.78rem] font-semibold">Today’s vitals</p>
          <p className="text-[0.58rem] text-green-700">Synced 2 min ago</p>
        </div>
        <div className="mt-1.5 grid grid-cols-2 gap-1.5">
          <Tile label="Heart rate" value="72" unit="bpm" tint="#e5533d">
            <svg viewBox="0 0 60 16" className="mt-1 h-3.5 w-full" fill="none" stroke="#e5533d" strokeWidth="1.4" strokeLinejoin="round">
              <path d="M0 9h14l3-6 4 11 3-7 2 2h34" />
            </svg>
          </Tile>
          <Tile label="Blood oxygen" value="98" unit="%" tint="#2f8fd8">
            <Bar pct={98} color="#2f8fd8" />
          </Tile>
          <Tile label="Sleep" value="7h 10m" tint="#7b61d1">
            <div className="mt-1 flex h-3.5 items-end gap-[2px]">
              {[40, 70, 55, 90, 65, 80, 100].map((h, i) => (
                <span key={i} className="flex-1 rounded-[1px] bg-[#7b61d1]" style={{ height: `${h}%`, opacity: i === 6 ? 1 : 0.35 }} />
              ))}
            </div>
          </Tile>
          <Tile label="Steps" value="4,210" tint="#1f9d6a">
            <Bar pct={70} color="#1f9d6a" />
          </Tile>
        </div>

        {/* Report */}
        <div className="mt-2 flex items-center gap-2.5 rounded-[0.9rem] bg-white p-2.5 shadow-[0_1px_2px_rgb(0_0_0/0.05)]">
          <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-butter text-green-800">
            <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z M14 3v5h5 M9 13h6 M9 17h4" />
            </svg>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-semibold">Blood report ready</span>
            <span className="block text-[0.6rem] text-ink-muted">Reviewed by your doctor · All in range</span>
          </span>
          <svg viewBox="0 0 24 24" className="size-3 text-ink-muted" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="m9 6 6 6-6 6" />
          </svg>
        </div>
      </div>

      {/* Tab bar */}
      <nav aria-hidden className="grid grid-cols-4 border-t border-black/5 bg-white/90 px-[4%] pb-[9%] pt-2 text-[0.55rem] backdrop-blur">
        {[
          ["Home", "M3 11 12 4l9 7v8a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"],
          ["Vitals", "M3 12h4l3-7 4 14 3-7h4"],
          ["Care team", "M16 19v-1a4 4 0 0 0-8 0v1 M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M20 19v-1a3 3 0 0 0-2.5-3 M4 19v-1a3 3 0 0 1 2.5-3"],
          ["Reports", "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z M14 3v5h5"],
        ].map(([label, d], i) => (
          <span key={label} className={cn("flex flex-col items-center gap-0.5", i === 0 ? "text-green-700" : "text-ink-muted")}>
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d={d} />
            </svg>
            {label}
          </span>
        ))}
      </nav>
    </div>
  );
}

function Tile({ label, value, unit, tint, children }: { label: string; value: string; unit?: string; tint: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[0.9rem] bg-white p-2.5 shadow-[0_1px_2px_rgb(0_0_0/0.05)]">
      <p className="flex items-center gap-1 text-[0.6rem] text-ink-muted">
        <span className="size-1.5 rounded-full" style={{ background: tint }} />
        {label}
      </p>
      <p className="mt-1 text-[0.95rem] font-semibold tracking-tight">
        {value}
        {unit && <span className="ml-0.5 text-[0.6rem] font-normal text-ink-muted">{unit}</span>}
      </p>
      {children}
    </div>
  );
}

function Bar({ pct, color }: { pct: number; color: string }) {
  return (
    <div className="mt-2 h-1.5 overflow-hidden rounded-full" style={{ background: `${color}22` }}>
      <span className="block h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}
