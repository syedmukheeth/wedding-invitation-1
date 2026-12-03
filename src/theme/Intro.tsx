"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { preload } from "react-dom";
import { formatDate } from "@/engine/lib/dates";
import { gsap, useGSAP } from "@/engine/lib/gsap";
import { useLang } from "@/engine/lib/i18n";
import type { ResolvedWedding } from "@/engine/types";

export interface IntroProps {
  wedding: ResolvedWedding;
  guestLine: ReactNode;
  /** Runs inside the tap gesture: start music here. */
  onOpenStart: () => void;
  /** Petal burst at a screen point (the doorway). */
  onBurst: (x: number, y: number) => void;
  /** The doorway fills the screen: unlock scroll, start the hero. */
  onReveal: () => void;
  /** Gate fully faded: unmount it. */
  onDone: () => void;
}

/**
 * Photo: Rose Gate, City Palace Jaipur (Unsplash). The brass doors were measured on the
 * photo as fractions of its width and height; the two leaves are cut from the same image,
 * so at rest they are pixel-identical to the photograph.
 */
const GATE_RATIO = "1400 / 1755";
const DOOR = { x: 0.326, y: 0.483, w: 0.352, h: 0.432 };

const pct = (n: number) => `${(n * 100).toFixed(3)}%`;

/** Background that shows exactly the photo region [x, x + w] by [y, y + h] in an element covering it. */
function crop(x: number, y: number, w: number, h: number): CSSProperties {
  return {
    backgroundSize: `${(100 / w).toFixed(3)}% ${(100 / h).toFixed(3)}%`,
    backgroundPosition: `${((x / (1 - w)) * 100).toFixed(3)}% ${((y / (1 - h)) * 100).toFixed(3)}%`,
  };
}

const DOOR_BOX: CSSProperties = { left: pct(DOOR.x), top: pct(DOOR.y), width: pct(DOOR.w), height: pct(DOOR.h) };
const LEAF_L = crop(DOOR.x, DOOR.y, DOOR.w / 2, DOOR.h);
const LEAF_R = crop(DOOR.x + DOOR.w / 2, DOOR.y, DOOR.w / 2, DOOR.h);

/**
 * Royal Palace Night intro. Tap: the brass doors of the palace gate swing inward,
 * lamplight and the lit palace appear through the doorway, and the camera walks through.
 */
export function Intro({ wedding: w, guestLine, onOpenStart, onBurst, onReveal, onDone }: IntroProps) {
  const root = useRef<HTMLDivElement>(null);
  const opening = useRef(false);
  const { t, pick, lang } = useLang();
  const { contextSafe } = useGSAP({ scope: root });

  // The gate is the first paint and the night view must be ready before the doors part.
  preload("/photos/gate-rose.avif", { as: "image", type: "image/avif", fetchPriority: "high" });
  preload("/photos/palace-night.avif", { as: "image", type: "image/avif" });

  // contextSafe only wraps the handler; the refs are read when the gate is tapped, not during render.
  // eslint-disable-next-line react-hooks/refs
  const open = contextSafe(() => {
    const el = root.current;
    if (!el || opening.current) return;
    opening.current = true;
    onOpenStart();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onReveal();
      gsap.to(el, { autoAlpha: 0, duration: 0.5, onComplete: onDone });
      return;
    }

    const door = el.querySelector<HTMLElement>(".gate-door")?.getBoundingClientRect();
    const box = el.querySelector<HTMLElement>(".gate-box")?.getBoundingClientRect();
    if (!door || !box) return;
    const cx = door.left + door.width / 2;
    const cy = door.top + door.height / 2;
    const scale = Math.max(window.innerWidth / door.width, window.innerHeight / door.height) * 1.12;
    gsap.set(".gate-box", { transformOrigin: `${cx - box.left}px ${cy - box.top}px` });

    const tl = gsap.timeline({ onComplete: onDone });
    tl.to(".gate-ui", { autoAlpha: 0, y: -12, duration: 0.45, ease: "power2.in" }, 0)
      .to(".gate-cta", { autoAlpha: 0, duration: 0.3 }, 0)
      .to(".gate-scrim", { autoAlpha: 0, duration: 0.9 }, 0.1)
      .to(".leaf-l", { rotationY: 104, duration: 2.2, ease: "power3.inOut" }, 0.35)
      .to(".leaf-r", { rotationY: -104, duration: 2.2, ease: "power3.inOut" }, 0.35)
      .to(".leaf-dim", { autoAlpha: 0.58, duration: 2.2, ease: "power3.inOut" }, 0.35)
      .fromTo(".gate-night", { scale: 1.14 }, { scale: 1, duration: 3, ease: "power2.out" }, 0.35)
      .fromTo(".gate-light", { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4, ease: "power2.out" }, 0.5)
      .call(() => onBurst(cx, cy), [], 0.8)
      .to(
        ".gate-box",
        { x: window.innerWidth / 2 - cx, y: window.innerHeight / 2 - cy, scale, duration: 1.7, ease: "power2.inOut" },
        1.35,
      )
      .to(".gate-fill", { autoAlpha: 0, duration: 1 }, 1.35)
      .call(onReveal, [], 2.6)
      .to(el, { autoAlpha: 0, duration: 0.7, ease: "power1.inOut" }, 2.75);
  });

  const names = `${pick(w.couple.a.short)} ${t("amp")} ${pick(w.couple.b.short)}`;

  return (
    <div ref={root} className="gate fixed inset-0 z-[60] flex justify-center overflow-hidden bg-bg" style={{ touchAction: "none" }}>
      <div className="gate-fill absolute inset-0" aria-hidden />
      <div className="gate-box relative h-svh flex-none" style={{ aspectRatio: GATE_RATIO }} aria-hidden>
        <div className="gate-photo absolute inset-0" />
        <div className="gate-door absolute" style={DOOR_BOX}>
          <div className="gate-doorway absolute inset-0 overflow-hidden">
            <div className="gate-night absolute inset-0" />
            <div className="gate-light absolute inset-0" />
          </div>
          <div className="gate-leaves absolute inset-0">
            <div className="leaf leaf-l gate-photo-src" style={LEAF_L}>
              <span className="leaf-dim absolute inset-0" />
            </div>
            <div className="leaf leaf-r gate-photo-src" style={LEAF_R}>
              <span className="leaf-dim absolute inset-0" />
            </div>
          </div>
        </div>
        <div className="gate-vignette absolute inset-0" />
      </div>
      <div className="gate-scrim absolute inset-0" aria-hidden />

      <button
        type="button"
        onClick={open}
        className="gate-hit absolute inset-0 text-center"
        aria-label={`${t("openInvite")}: ${names}`}
      >
        <span className="gate-ui absolute inset-x-0 top-0 flex flex-col items-center px-6 pt-[max(7svh,28px)]">
          {w.invocation ? <span className="block font-local text-[15px] text-gold-2">{w.invocation.line}</span> : null}
          <span className="mt-4 block display text-[24px] text-ink">{guestLine}</span>
          <span className="mt-1 block text-[15px] text-ink-2">{t("invitedTo")}</span>
          <span className="foil mt-2 block pb-1 display text-[clamp(48px,13vw,76px)] leading-[1.05]">
            {names}
          </span>
          <span className="mt-2 block text-[15px] text-ink-2">
            {formatDate(w.weddingDate, lang)}{t("comma")}{pick(w.city)}
          </span>
        </span>
        <span className="gate-cta absolute left-1/2 top-[74%] -translate-x-1/2">
          <span className="cta-pill">{t("tapToOpen")}</span>
        </span>
      </button>
    </div>
  );
}
