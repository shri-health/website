import type { SVGProps } from "react";

/**
 * One inline icon set, drawn on a 24px grid with a 1.75 stroke.
 * Inline SVG means zero requests and icons inherit `currentColor`.
 * Add new icons to `paths` only; keep the same grid and stroke.
 */
const paths = {
  headset: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="14" width="4" height="6" rx="1.5" />
      <rect x="17" y="14" width="4" height="6" rx="1.5" />
      <path d="M19 20c0 1.1-1.8 2-5 2" />
    </>
  ),
  nurse: (
    <>
      <path d="M7 7.5V5.2L12 3l5 2.2v2.3" />
      <path d="M11 5h2M12 4v2" />
      <circle cx="12" cy="10.5" r="3.5" />
      <path d="M5 21c.6-3.6 3.4-6 7-6s6.4 2.4 7 6" />
    </>
  ),
  stethoscope: (
    <>
      <path d="M6 3v5a4 4 0 0 0 8 0V3" />
      <path d="M10 12v2.5a5.5 5.5 0 0 0 11 0V13" />
      <circle cx="21" cy="11" r="2" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" />
      <path d="M5 19 13 11" />
    </>
  ),
  walk: (
    <>
      <circle cx="13" cy="4" r="2" />
      <path d="m9 21 2.5-6L14 17v4" />
      <path d="M6 12.5 9 9l4-1 2.5 3.5H19" />
      <path d="m11.5 15 1-6" />
    </>
  ),
  chat: (
    <>
      <path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4A8 8 0 1 1 20 12Z" />
      <path d="M9 12h.01M12 12h.01M15 12h.01" />
    </>
  ),
  heart: <path d="M12 20s-7.5-4.4-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.6 12 20 12 20Z" />,
  pulse: <path d="M3 12h4l2-5 4 10 2-5h6" />,
  moon: <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />,
  drop: <path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11Z" />,
  bell: (
    <>
      <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z" />
      <path d="M10 21h4" />
    </>
  ),
  chart: (
    <>
      <path d="M4 4v16h16" />
      <path d="m7 15 4-4 3 3 5-6" />
    </>
  ),
  phone: (
    <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5L16 14l4 1.5V19a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  cross: <path d="M7 7l10 10M17 7 7 17" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.5" />
    </>
  ),
  home: (
    <>
      <path d="M4 11 12 4l8 7" />
      <path d="M6 9.5V20h12V9.5" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  flask: (
    <>
      <path d="M9 3h6M10 3v6L5 18a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3" />
      <path d="M7.5 14h9" />
    </>
  ),
  watch: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="3" />
      <path d="M9 6V2.5h6V6M9 18v3.5h6V18" />
      <path d="M12 9.5V12l1.5 1.5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5c0 5 3 8.5 7 10 4-1.5 7-5 7-10V6Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12Z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a3.6 3.6 0 0 1-1.8-1.8l.8-1-1-2Z" />
    </>
  ),
  apple: (
    <path
      d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5a4.3 4.3 0 0 0-3.4-1.8c-1.4-.2-2.8.8-3.5.8s-1.9-.8-3.1-.8A4.6 4.6 0 0 0 4.5 9.7c-1.7 2.9-.4 7.2 1.2 9.6.8 1.2 1.8 2.5 3 2.4s1.7-.8 3.1-.8 1.8.8 3.1.8 2.1-1.2 2.9-2.4a10 10 0 0 0 1.3-2.7 4.2 4.2 0 0 1-2.7-4ZM14.2 5.6A4.1 4.1 0 0 0 15.1 2.6a4.3 4.3 0 0 0-2.8 1.4 4 4 0 0 0-1 2.9 3.6 3.6 0 0 0 2.9-1.3Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  play: (
    <>
      <path d="M5 3.5v17l9-8.5Z" fill="currentColor" stroke="none" opacity=".55" />
      <path d="M5 3.5 14 12l3-3L6.2 2.9a1 1 0 0 0-1.2.6Z" fill="currentColor" stroke="none" opacity=".85" />
      <path d="M5 20.5 14 12l3 3-10.8 6.1a1 1 0 0 1-1.2-.6Z" fill="currentColor" stroke="none" opacity=".7" />
      <path d="m17 9 3.3 1.9a1.3 1.3 0 0 1 0 2.2L17 15l-3-3Z" fill="currentColor" stroke="none" />
    </>
  ),
  textSize: (
    <>
      <path d="M3 19 8 6l5 13M4.8 15h6.4" />
      <path d="M15 19l3-7.5 3 7.5M16 16.5h4" />
    </>
  ),
} as const;

export type IconName = keyof typeof paths;

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  name: IconName;
  /** Accessible label. Omit for decorative icons (they get aria-hidden). */
  label?: string;
};

export function Icon({ name, label, className, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
