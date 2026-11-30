"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { LangProvider, useLang } from "@/engine/lib/i18n";
import type { ResolvedWedding } from "@/engine/types";
import { ForYouLeaf, FunctionsLeaf, InvitationLeaf, PheraLeaf } from "./leaves";
import { C } from "./strings";

type Stage = "closed" | "opening" | "open";

/**
 * Card-first invitation: an addressed envelope tied with mauli, then the patrika as leaves.
 * Phone: one leaf at a time, swiped like a booklet. PC (1024px and up): two leaves side by side, like an opened gatefold.
 */
export function CardApp({ wedding, address }: { wedding: ResolvedWedding; address: ReactNode }) {
  return (
    <LangProvider languages={wedding.languages}>
      <Card w={wedding} address={address} />
    </LangProvider>
  );
}

function Card({ w, address }: { w: ResolvedWedding; address: ReactNode }) {
  const { lang, languages, setLang, pick } = useLang();
  const [stage, setStage] = useState<Stage>("closed");
  const [elder, setElder] = useState(false);
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  const open = () => {
    if (stage !== "closed") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return setStage("open");
    setStage("opening");
    window.setTimeout(() => setStage("open"), 1700);
  };

  const leaves = () => Array.from(track.current?.querySelectorAll<HTMLElement>(".pk-leaf") ?? []);
  const isWide = () => window.matchMedia("(min-width: 1024px)").matches;

  const go = useCallback((i: number) => {
    const el = track.current;
    const list = leaves();
    if (!el || !list.length) return;
    const idx = Math.max(0, Math.min(list.length - 1, i));
    const wide = isWide();
    const target = list[wide ? idx - (idx % 2) : idx];
    const left = target.offsetLeft - (wide ? (el.clientWidth - 2 * target.offsetWidth) / 2 : (el.clientWidth - target.offsetWidth) / 2);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  }, []);

  // Which leaf is in front: the one whose centre is nearest the middle of the track.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const mid = el.scrollLeft + el.clientWidth / 2;
        let best = 0;
        let dist = Infinity;
        leaves().forEach((leaf, i) => {
          const d = Math.abs(leaf.offsetLeft + leaf.offsetWidth / 2 - mid);
          if (d < dist) {
            dist = d;
            best = i;
          }
        });
        setActive(isWide() ? best - (best % 2) : best);
      });
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [stage]);

  // Arrow keys turn the leaves on any device with a keyboard.
  useEffect(() => {
    if (stage !== "open") return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea")) return;
      const step = isWide() ? 2 : 1;
      if (e.key === "ArrowRight") go(active + step);
      if (e.key === "ArrowLeft") go(active - step);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [stage, active, go]);

  const other = languages.find((l) => l !== lang);

  return (
    <div className={`card-root${elder ? " elder" : ""}`} data-lang={lang} data-stage={stage}>
      {stage !== "open" ? (
        <div className="env-stage">
          <button type="button" className="envelope" onClick={open} aria-label={pick(C.open)}>
            <span className="env-flap" aria-hidden />
            <span className="env-tilak" aria-hidden />
            <span className="env-border" aria-hidden />
            <span className="env-front">
              <span className="env-title" lang="hi">
                ॥ शुभ विवाह ॥
              </span>
              {address}
              <span className="env-from">
                {pick(w.couple.a.short)} {pick(C.with)} {pick(w.couple.b.short)}
              </span>
            </span>
            <span className="mauli" aria-hidden>
              <span className="mauli-knot" />
            </span>
          </button>
          <p className="env-hint">{pick(C.open)}</p>
        </div>
      ) : null}

      <div className="card-stage" aria-hidden={stage === "closed" || undefined}>
        <header className="card-bar">
          <span className="card-mono" lang="hi">
            {pick(w.couple.a.short)} {pick(C.with)} {pick(w.couple.b.short)}
          </span>
          <span className="card-tools">
            {other ? (
              <button type="button" onClick={() => setLang(other)} lang={other}>
                {C.switchTo[lang === "hi" ? "hi" : "en"]}
              </button>
            ) : null}
            <button type="button" aria-pressed={elder} onClick={() => setElder((v) => !v)}>
              <span aria-hidden className="aa">Aa</span> {pick(C.largeText)}
            </button>
          </span>
        </header>

        <div className="leaf-track" ref={track}>
          <section className="pk-leaf" aria-label={pick(C.leaves[0])}>
            <InvitationLeaf w={w} />
          </section>
          <section className="pk-leaf" aria-label={pick(C.leaves[1])}>
            <FunctionsLeaf w={w} />
          </section>
          <section className="pk-leaf" aria-label={pick(C.leaves[2])}>
            <PheraLeaf w={w} />
          </section>
          <section className="pk-leaf" aria-label={pick(C.leaves[3])}>
            <ForYouLeaf w={w} />
          </section>
        </div>

        <nav className="leaf-tabs" aria-label={pick(C.turn)}>
          {C.leaves.map((label, i) => (
            <button
              key={label.en}
              type="button"
              onClick={() => go(i)}
              aria-current={active === i ? "page" : undefined}
              className={active === i ? "on" : i === active + 1 && active % 2 === 0 ? "on-wide" : undefined}
            >
              {pick(label)}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
