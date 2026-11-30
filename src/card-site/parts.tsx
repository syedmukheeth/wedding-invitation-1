"use client";

/** Design 1 (North Indian Hindu): envelope, the patrika page and the Saat Phere page. */
import { useState, type ReactNode } from "react";
import { formatDate, formatTime } from "@/engine/lib/dates";
import { useLang } from "@/engine/lib/i18n";
import type { ResolvedWedding } from "@/engine/types";
import { S } from "./strings";

/** Red envelope, haldi and kumkum pressed on the corner, tied with a mauli thread. */
export function EnvelopeFront({ w, address }: { w: ResolvedWedding; address: ReactNode }) {
  const { pick } = useLang();
  return (
    <>
      <span className="ev-flap" aria-hidden />
      <span className="ev-tilak" aria-hidden />
      <span className="ev-border" aria-hidden />
      <span className="ev-front">
        <span className="ev-title" lang="hi">
          ॥ शुभ विवाह ॥
        </span>
        {address}
        <span className="ev-from">
          {pick(w.couple.a.short)} {pick(S.with)} {pick(w.couple.b.short)}
        </span>
      </span>
      <span className="mauli" aria-hidden>
        <span className="mauli-knot" />
      </span>
    </>
  );
}

/** The patrika: invocation, blessings, the couple with their parents, the muhurat. */
export function InvitationLeaf({ w }: { w: ResolvedWedding }) {
  const { pick, lang } = useLang();
  const main = w.events.find((e) => e.highlight) ?? w.events.find((e) => e.dayOffset === 0) ?? w.events[0];
  const [groom, bride] = w.families;

  return (
    <div className="patrika">
      {w.invocation ? (
        <header lang="hi">
          <p className="pk-mantra">{w.invocation.line}</p>
          {w.invocation.sub ? <p className="pk-shloka">{w.invocation.sub}</p> : null}
        </header>
      ) : null}

      <h1 className="pk-title">{pick(S.shubhVivah)}</h1>

      {w.blessings ? <p className="pk-small">{pick(w.blessings)}</p> : null}
      <p className="pk-body">{pick(w.invitation)}</p>

      <div className="pk-couple">
        {groom ? (
          <>
            <p className="pk-name">{pick(groom.child)}</p>
            <p className="pk-small">
              {pick(S.sonOf)} {pick(groom.parents)}
            </p>
          </>
        ) : null}
        <p className="pk-with">{pick(S.with)}</p>
        {bride ? (
          <>
            <p className="pk-name">{pick(bride.child)}</p>
            <p className="pk-small">
              {pick(S.daughterOf)} {pick(bride.parents)}
            </p>
          </>
        ) : null}
      </div>

      <div className="pk-rule" aria-hidden />

      <p className="pk-date">{formatDate(main.date, lang, { weekday: true })}</p>
      {main.highlight ? (
        <p className="pk-muhurat">
          {pick(main.highlight.label)}, {formatTime(main.highlight.time, lang)}
        </p>
      ) : null}
      <p className="pk-small">
        {pick(main.venue.name)}, {pick(w.city)}
      </p>
    </div>
  );
}

function Diya({ lit }: { lit: boolean }) {
  return (
    <svg viewBox="-14 -18 28 32" className={lit ? "diya lit" : "diya"} aria-hidden>
      <path className="diya-flame" d="M0-16C5-10 6-4 0 0.5C-6-4-5-10 0-16Z" />
      <path className="diya-bowl" d="M-11 2H11C10 8.5 6 12 0 12S-10 8.5-11 2Z" />
    </svg>
  );
}

/** Saat Phere: the guest lights one diya per promise. */
export function RitualLeaf({ w }: { w: ResolvedWedding }) {
  const { pick } = useLang();
  const vows = w.vows ?? [];
  const [lit, setLit] = useState<boolean[]>(() => vows.map(() => false));
  const all = lit.length > 0 && lit.every(Boolean);

  return (
    <div className="pk-inner">
      <h2 className="pk-heading">{pick(S.pheraTitle)}</h2>
      <p className="pk-body pk-center">{pick(S.pheraIntro)}</p>
      <ol className="vows">
        {vows.map((v, i) => (
          <li key={i}>
            <button
              type="button"
              className="vow-btn"
              aria-pressed={lit[i]}
              onClick={() => setLit((s) => s.map((x, j) => (j === i ? true : x)))}
            >
              <Diya lit={lit[i]} />
              <span>
                <span className="vow-title">{pick(v.title)}</span>
                <span className="vow-line">{pick(v.text)}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <p className={all ? "vow-finale shown" : "vow-finale"} aria-live="polite">
        {all ? pick(S.bound) : ""}
      </p>
    </div>
  );
}
