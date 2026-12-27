import { supportedWatches } from "@/content/care";
import { ImageReveal, Stagger } from "@/components/motion/Scroll";

const features = [
  { title: "Heart rate and rhythm", body: "Resting rate and unusual rhythms, day and night.", d: "M3 12h4l3-7 4 14 3-7h4" },
  { title: "Blood oxygen", body: "SpO₂ readings, especially useful while you sleep.", d: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" },
  { title: "Sleep", body: "How long and how well, compared with your usual.", d: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" },
  { title: "Steps and activity", body: "Daily movement, so a quiet week gets noticed.", d: "M13 4a2 2 0 1 0 0-.01M9 21l2-6 3 3v3M6 12l3-3 4 1 3 3 3 1" },
];

const chips = [
  { k: "Heart rate", v: "72 bpm", pos: "left-4 top-4 sm:left-6 sm:top-6" },
  { k: "Blood oxygen", v: "98%", pos: "right-4 top-[38%] sm:right-6" },
  { k: "Sleep", v: "7 h 10 m", pos: "left-4 bottom-4 sm:left-6 sm:bottom-6" },
];

/** The health band, shown like a product: a photo on the wrist with live readings, and what it tracks. */
export function BandFeature({ img, alt }: { img?: string; alt: string }) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
      <div className="relative">
        {img ? (
          <ImageReveal src={img} alt={alt} className="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]" drift={8} />
        ) : (
          // Until the wrist photo is added, the readings sit on a plain green panel.
          <div className="aspect-[4/5] rounded-lg bg-[radial-gradient(120%_90%_at_30%_20%,var(--color-green-600),var(--color-green-800))] sm:aspect-[5/4] lg:aspect-[4/5]" />
        )}
        <Stagger className="pointer-events-none absolute inset-0" y={18} each={0.18}>
          {chips.map((c) => (
            <div key={c.k} data-stagger className={`absolute ${c.pos} flex items-center gap-3 rounded-2xl bg-white/85 px-4 py-3 shadow-[0_18px_40px_-18px_rgb(6_32_30/0.45)] backdrop-blur-md`}>
              <span className="size-2 animate-pulse rounded-full bg-green-600" />
              <span>
                <span className="block text-xs text-ink-muted">{c.k}</span>
                <span className="block text-lg leading-tight tabular-nums">{c.v}</span>
              </span>
            </div>
          ))}
        </Stagger>
      </div>

      <div>
        <Stagger>
          <h2 data-stagger id="watch-heading" className="type-h2">
            The health band
          </h2>
          <p data-stagger className="measure mt-5 text-lg text-ink-soft">
            Screenless, light and worn all day. Your Health Manager sees the trends every week.
          </p>
        </Stagger>
        <Stagger as="ul" className="mt-10 grid gap-3 sm:grid-cols-2" each={0.08}>
          {features.map((f) => (
            <li key={f.title} data-stagger className="rounded-md border border-line bg-surface p-6">
              <span className="grid size-11 place-items-center rounded-full bg-green-700 text-white">
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d={f.d} />
                </svg>
              </span>
              <h3 className="mt-5 text-lg font-medium">{f.title}</h3>
              <p className="mt-1 text-ink-soft">{f.body}</p>
            </li>
          ))}
        </Stagger>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-ink-muted">Already have a smartwatch? We connect with</span>
          {supportedWatches.map((w) => (
            <span key={w} className="rounded-full bg-ivory-2 px-4 py-1.5 text-[0.95rem]">
              {w}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
