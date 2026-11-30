import type { CSSProperties, ReactNode } from "react";
import type { EventIconName, InfoIconName } from "@/engine/types";

/** Pointed Rajput arch in a 0 to 100 box. Same outline as the --arch-mask in globals.css. */
export const ARCH_D =
  "M0 100 L0 34 C0 17 20 9 36 5.5 C44 3.7 48 2 50 0 C52 2 56 3.7 64 5.5 C80 9 100 17 100 34 L100 100 Z";
const ARCH_INNER_D =
  "M3.5 100 L3.5 35.5 C3.5 20 22 12.5 37.5 9.2 C45 7.6 48.5 5.8 50 4.2 C51.5 5.8 55 7.6 62.5 9.2 C78 12.5 96.5 20 96.5 35.5 L96.5 100";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

type Svg = { className?: string; style?: CSSProperties };

/** Thin double gold line that follows the arch mask, like a foil border on a card. */
export function ArchFrame({ className }: Svg) {
  return (
    <svg className={className} viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden>
      <path d={ARCH_D} stroke="currentColor" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      <path d={ARCH_INNER_D} stroke="currentColor" strokeOpacity="0.4" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Divider({ className }: Svg) {
  return (
    <svg className={className} viewBox="0 0 240 24" fill="none" stroke="currentColor" aria-hidden>
      <path d="M2 12H92" strokeWidth="0.7" />
      <path d="M148 12H238" strokeWidth="0.7" />
      <circle cx="98" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="142" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <path d="M120 3C126.5 7.5 126.5 16 120 21C113.5 16 113.5 7.5 120 3Z" strokeWidth="0.9" />
      <path d="M120 8.5C110 5 105 10.5 107 15.5C110.5 15.5 115.5 14 120 21" strokeWidth="0.7" />
      <path d="M120 8.5C130 5 135 10.5 133 15.5C129.5 15.5 124.5 14 120 21" strokeWidth="0.7" />
    </svg>
  );
}

/** Line-art mandala used once, very faint, behind the closing words. */
export function Mandala({ className }: Svg) {
  return (
    <svg className={className} viewBox="0 0 400 400" fill="none" stroke="currentColor" aria-hidden>
      <g strokeWidth="0.6" strokeLinecap="round">
        <circle cx="200" cy="200" r="196" />
        <circle cx="200" cy="200" r="150" />
        <circle cx="200" cy="200" r="104" />
        <circle cx="200" cy="200" r="58" />
        {range(32).map((i) => (
          <path key={`o${i}`} transform={`rotate(${i * 11.25} 200 200)`} d="M200 12C208 22 208 32 200 38C192 32 192 22 200 12Z" />
        ))}
        {range(16).map((i) => (
          <path key={`m${i}`} transform={`rotate(${i * 22.5} 200 200)`} d="M200 50C218 78 220 104 200 140C180 104 182 78 200 50Z" />
        ))}
        {range(8).map((i) => (
          <path key={`i${i}`} transform={`rotate(${i * 45} 200 200)`} d="M200 96C226 112 228 138 200 168C172 138 174 112 200 96Z" />
        ))}
      </g>
    </svg>
  );
}

/* ---------- Event icons (48 grid, stroke = currentColor) ---------- */

const EVENT_ICONS: Partial<Record<EventIconName, ReactNode>> = {
  haldi: (
    <>
      <path d="M8 24h32c-1.5 9-8 15-16 15S9.5 33 8 24Z" />
      <path d="M14 24c2-5 6-7.5 10-7.5S32 19 34 24" />
      <path d="M31 15c2.5-6 8.5-7.5 12-6.5-1 4.5-5.5 8-11 8" />
      <path d="M17 41h14" />
    </>
  ),
  mehendi: (
    <>
      <path d="M31 6l9 9-18 18-7 2.5 2.5-7Z" />
      <path d="M17.5 28.5l-6 9" />
      <path d="M9 13c2-4 7-4 8 0s-3 6-5 4" />
      <circle cx="33" cy="39" r="1.6" />
      <circle cx="40" cy="33" r="1.6" />
    </>
  ),
  sangeet: (
    <>
      <ellipse cx="14" cy="26" rx="5" ry="10" />
      <ellipse cx="34" cy="26" rx="5" ry="10" />
      <path d="M14 16h20M14 36h20" />
      <path d="M17 17l3.5 18M24 17l-3.5 18M24 17l3.5 18M31 17l-3.5 18" />
    </>
  ),
  wedding: (
    <>
      <path d="M5 42h38" />
      <path d="M10 42V19M38 42V19" />
      <path d="M6 19 24 8l18 11" />
      <path d="M24 37c-4 0-6-3-6-6.2 0-4 4-6.3 6-11 2 4.7 6 7 6 11 0 3.2-2 6.2-6 6.2Z" />
    </>
  ),
  reception: (
    <>
      <path d="M24 4v8" />
      <path d="M9 18c0 6 6.5 9.5 15 9.5S39 24 39 18" />
      <path d="M9 18h30" />
      <path d="M14 27.5v6M24 28v8.5M34 27.5v6" />
    </>
  ),
};

const FALLBACK_ICON = (
  <>
    <circle cx="19" cy="26" r="9" />
    <circle cx="29" cy="26" r="9" />
  </>
);

export function EventIcon({ name, className }: Svg & { name: EventIconName }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {EVENT_ICONS[name] ?? FALLBACK_ICON}
    </svg>
  );
}

/* ---------- Info icons (24 grid) ---------- */

const INFO_ICONS: Record<InfoIconName, ReactNode> = {
  plane: <path d="M10.2 21.5 13 14.2l6.6-1.3a1.7 1.7 0 0 0 0-3.4L13 8.3 10.2 1.5H8.4l1.2 6.8-4.9.9-2-2.2H1.5L2.8 12l-1.3 4.5h1.2l2-2.2 4.9.9-1.2 6.8z" />,
  hotel: (
    <>
      <path d="M4 21V5.5L12 3l8 2.5V21" />
      <path d="M2.5 21h19M9 21v-4h6v4M8 8h2M14 8h2M8 12h2M14 12h2" />
    </>
  ),
  weather: (
    <>
      <circle cx="8.5" cy="8.5" r="3.5" />
      <path d="M8.5 1.5v1.6M1.5 8.5h1.6M2.6 3.6l1.1 1.1M13.3 3.6l-1.1 1.1" />
      <path d="M9 20.5h9.5a3.5 3.5 0 0 0 .3-7 5 5 0 0 0-9.6 1.4A2.8 2.8 0 0 0 9 20.5Z" />
    </>
  ),
  dress: (
    <>
      <path d="M12 3.5a2 2 0 1 1 2 2c-1 0-2 .7-2 1.7" />
      <path d="M12 7.2 3 13h18z" />
      <path d="M7 13l-1.5 8h13L17 13" />
    </>
  ),
  gift: (
    <>
      <rect x="3" y="9" width="18" height="12" rx="1" />
      <path d="M2.5 9h19M12 9v12" />
      <path d="M12 9C10 5 6.5 4.5 6.5 6.8 6.5 8.6 9.5 9 12 9ZM12 9c2-4 5.5-4.5 5.5-2.2 0 1.8-3 2.2-5.5 2.2Z" />
    </>
  ),
  car: (
    <>
      <path d="M3 16.5v-4l2.2-5.2A2 2 0 0 1 7 6h10a2 2 0 0 1 1.8 1.3L21 12.5v4" />
      <path d="M2.5 16.5h19M6.5 19.5v-3M17.5 19.5v-3M3 12.5h18" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 11v6M12 7.5v.5" />
    </>
  ),
};

export function InfoIcon({ name, className }: Svg & { name: InfoIconName }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {INFO_ICONS[name]}
    </svg>
  );
}
