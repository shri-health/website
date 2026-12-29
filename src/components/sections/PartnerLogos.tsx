import { partnerRows, type Partner } from "@/content/partners";

const marks: Record<Partner["mark"], string> = {
  cross: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z",
  heart: "M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z",
  leaf: "M20 4C9 4 4 9 4 16c0 2 1 4 1 4s2-7 9-10c-5 4-6 8-6 10 9 0 12-7 12-16z",
  ring: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 4a5 5 0 1 1 0 10 5 5 0 0 1 0-10z",
  shield: "M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5z",
  drop: "M12 2s7 7.6 7 13a7 7 0 0 1-14 0c0-5.4 7-13 7-13z",
};

/** One logo: a simple mark and the hospital's name, in quiet grey. */
function Logo({ p }: { p: Partner }) {
  return (
    <li className="flex shrink-0 items-center gap-3 px-8">
      <svg aria-hidden viewBox="0 0 24 24" className="size-7 text-ink-muted/70">
        <path d={marks[p.mark]} fill="currentColor" fillRule="evenodd" />
      </svg>
      <span className="leading-tight">
        <span className="block whitespace-nowrap text-[15px] font-medium text-ink-soft">{p.name}</span>
        <span className="block whitespace-nowrap text-xs text-ink-muted">{p.place}</span>
      </span>
    </li>
  );
}

/**
 * Partner hospital logos in two rows that drift slowly sideways, the second
 * row in the opposite direction. Each row is drawn twice so the loop is seamless.
 */
export function PartnerLogos() {
  return (
    <div className="space-y-6 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <h3 className="sr-only">Partner hospitals</h3>
      {partnerRows.map((row, r) => (
        <div key={r} className="overflow-hidden">
          <ul className="flex w-max" style={{ animation: `logos 45s linear infinite${r === 1 ? " reverse" : ""}` }}>
            {[...row, ...row].map((p, i) => (
              <Logo key={i} p={p} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
