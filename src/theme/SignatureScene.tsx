"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/engine/lib/gsap";
import { useLang } from "@/engine/lib/i18n";
import type { ResolvedWedding } from "@/engine/types";

const ORBIT_R = 150;
const DIYA_R = 178;
const CIRC = 2 * Math.PI * ORBIT_R;
const START = 0.35;
const STEP = 1.2; // timeline units per phera

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/**
 * Saat Phere: a pinned scroll scene drawn like gold-foil stationery.
 * Each round of scrolling walks the couple once around the sacred fire,
 * lights the next diya and shows that phera's promise. Reduced motion: a static list.
 */
export function SignatureScene({ wedding: w }: { wedding: ResolvedWedding }) {
  const root = useRef<HTMLElement>(null);
  const { pick, lang } = useLang();
  const vows = w.vows ?? [];
  const L = (en: string, hi: string) => (lang === "hi" ? hi : en);

  useGSAP(
    () => {
      if (!vows.length) return;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MOTION, (ctx) => {
        const { reduce } = ctx.conditions as { reduce: boolean };
        if (reduce) return;

        const vowEls = q(".vow");
        const flames = q(".diya-flame");
        gsap.set(vowEls, { autoAlpha: 0, y: 22 });
        gsap.set(flames, { opacity: 0, scale: 0.2, transformOrigin: "50% 100%" });
        gsap.set(q(".finale"), { autoAlpha: 0, y: 18 });
        gsap.set(q(".agni-core"), { transformOrigin: "50% 92%" });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: q(".phere-pin")[0],
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 4.6)}`,
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onToggle: (self) => root.current?.classList.toggle("agni-live", self.isActive),
          },
        });

        tl.to(q(".phere-hint"), { autoAlpha: 0, duration: 0.25 }, 0.1);
        tl.to(q(".couple-orbit"), { rotation: 360 * vows.length, svgOrigin: "200 200", duration: STEP * vows.length }, START);

        vows.forEach((_, i) => {
          const at = START + i * STEP;
          const lit = at + STEP - 0.12;
          tl.to(vowEls[i], { autoAlpha: 1, y: 0, duration: 0.18, ease: "power2.out" }, at + 0.06);
          if (i < vows.length - 1) {
            tl.to(vowEls[i], { autoAlpha: 0, y: -22, duration: 0.18, ease: "power2.in" }, at + STEP - 0.2);
          }
          tl.to(flames[i], { opacity: 1, scale: 1, duration: 0.14, ease: "back.out(2.5)" }, lit);
          tl.to(q(".agni-core"), { scale: 1 + (i + 1) * 0.04, duration: 0.25, ease: "power1.out" }, lit);
        });

        const end = START + STEP * vows.length;
        tl.to(vowEls[vows.length - 1], { autoAlpha: 0, y: -22, duration: 0.2, ease: "power2.in" }, end + 0.02);
        tl.to(q(".finale"), { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" }, end + 0.15);
        tl.fromTo(
          q(".spark"),
          { attr: { cy: 132, r: 2.2 }, opacity: 1 },
          { attr: { cy: 40, r: 0.4 }, opacity: 0, duration: 0.6, ease: "power2.out" },
          end + 0.08,
        );
        tl.to({}, { duration: 0.45 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  if (!vows.length) return null;

  return (
    <section ref={root} className="phere relative" aria-labelledby="phere-title">
      <div className="phere-pin relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 py-14">
        {w.signatureImage ? (
          <Image
            src={w.signatureImage.src}
            alt=""
            fill
            sizes="100vw"
            className="phere-photo object-cover"
            style={{ objectPosition: w.signatureImage.focus }}
          />
        ) : null}
        <div className="phere-shade absolute inset-0" aria-hidden />

        <div className="relative z-10 text-center">
          <p className="font-caps text-[12px] tracking-[0.2em] text-gold">{L("Saat phere", "सात फेरे")}</p>
          <h2 id="phere-title" className="mt-3 pb-1 font-display text-[clamp(36px,8.5vw,56px)] italic leading-[1.1] text-ink">
            {L("Seven rounds, seven promises", "सात फेरे, सात वचन")}
          </h2>
          <p className="phere-hint mt-2 text-[15px] text-ink-3">
            {L("Keep scrolling to walk them with us", "आगे बढ़ते रहें, फेरों में साथ चलें")}
          </p>
        </div>

        <div className="relative z-10 mt-4 aspect-square w-[min(82vw,48svh,480px)]">
          <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible" aria-hidden>
            <defs>
              <radialGradient id="agni-warmth" cx="50%" cy="50%" r="50%">
                <stop offset="0" stopColor="#f0a045" stopOpacity="0.32" />
                <stop offset="1" stopColor="#f0a045" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle cx="200" cy="198" r="120" fill="url(#agni-warmth)" />
            <circle cx="200" cy="200" r={ORBIT_R} fill="none" stroke="#cda453" strokeOpacity="0.45" strokeWidth="0.8" strokeDasharray="1.5 6" />
            <circle cx="200" cy="200" r={ORBIT_R + 12} fill="none" stroke="#cda453" strokeOpacity="0.18" strokeWidth="0.6" />
            {range(12).map((i) => (
              <path key={i} transform={`rotate(${i * 30} 200 200)`} d="M200 126C210.5 141 210.5 152 200 162C189.5 152 189.5 141 200 126Z" fill="none" stroke="#cda453" strokeOpacity="0.34" strokeWidth="0.8" />
            ))}

            {vows.map((_, i) => {
              const deg = (360 / vows.length) * i;
              return (
                <g key={i} transform={`rotate(${deg.toFixed(3)} 200 200)`}>
                  <g transform={`translate(200 ${200 - DIYA_R}) rotate(${(-deg).toFixed(3)})`}>
                    <path className="diya-flame" d="M0-16C5-10 6-4 0 0.5C-6-4-5-10 0-16Z" fill="#f2b955" />
                    <path d="M-11 2H11C10 8.5 6 12 0 12S-10 8.5-11 2Z" fill="none" stroke="#cda453" strokeWidth="1.1" />
                  </g>
                </g>
              );
            })}

            <rect x="166" y="166" width="68" height="68" fill="none" stroke="#cda453" strokeWidth="1" />
            <rect x="175" y="175" width="50" height="50" fill="none" stroke="#cda453" strokeOpacity="0.7" strokeWidth="0.8" />
            <rect x="184" y="184" width="32" height="32" fill="#1a0b0e" stroke="#cda453" strokeOpacity="0.5" strokeWidth="0.8" />

            <g className="agni-core">
              <path className="flame flame-a" d="M200 140C217 159 225 175 219.5 191C216 202 208.5 207 200 207S184 202 180.5 191C175 175 183 159 200 140Z" fill="#d9752a" />
              <path className="flame flame-b" d="M200 156C211.5 169.5 216 182 211.5 193.5C209 201 205 204 200 204S191 201 188.5 193.5C184 182 188.5 169.5 200 156Z" fill="#efad45" />
              <path className="flame flame-c" d="M200 172C206.5 181 209 189 206 195.5C204 200 202 201.5 200 201.5S196 200 194 195.5C191 189 193.5 181 200 172Z" fill="#fbe3ad" />
            </g>

            {range(16).map((i) => (
              <g key={i} transform={`rotate(${i * 22.5} 200 200)`}>
                <circle className="spark" cx="200" cy="132" r="0" fill="#f6d58e" />
              </g>
            ))}

            <g className="couple-orbit">
              <circle
                cx="200"
                cy="200"
                r={ORBIT_R}
                fill="none"
                stroke="#e7cb8e"
                strokeOpacity="0.8"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeDasharray={`${(CIRC * 0.09).toFixed(1)} ${CIRC.toFixed(1)}`}
                strokeDashoffset={(CIRC * 0.09).toFixed(1)}
                transform="rotate(-90 200 200)"
              />
              <g transform={`translate(200 ${200 - ORBIT_R})`}>
                <path d="M-6 0C-2.5 5.5 2.5 5.5 6 0" stroke="#e7cb8e" strokeWidth="1.2" fill="none" />
                <circle cx="-6" cy="0" r="5" fill="#e7cb8e" />
                <circle cx="6" cy="0" r="5" fill="#b3262e" stroke="#e7cb8e" strokeWidth="0.8" />
              </g>
            </g>
          </svg>
        </div>

        <div className="phere-copy relative z-10 mt-6 w-full max-w-md text-center">
          {vows.map((v, i) => (
            <div key={i} className="vow">
              <p className="font-caps text-[12px] tracking-[0.16em] text-gold">
                {i + 1} / {vows.length}
              </p>
              <h3 className="mt-2 pb-1 font-display text-[clamp(26px,6.5vw,34px)] italic leading-[1.15] text-gold-2">{pick(v.title)}</h3>
              <p className="mt-1 text-[18px] leading-relaxed text-ink-2">{pick(v.text)}</p>
            </div>
          ))}
          <div className="finale">
            <p className="pb-1 font-display text-[clamp(32px,8vw,46px)] italic leading-[1.15] text-gold-2">
              {L("Bound for seven lifetimes", "सात जन्मों का बंधन")}
            </p>
            <p className="mt-2 text-ink-2">{L("Seven promises, one life together.", "सात वचन, जीवन भर का साथ।")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
