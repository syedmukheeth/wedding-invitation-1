"use client";

/** Design 1 frames: the mauli-tied envelope, the Ganesh invocation, the families, the marigold welcome. */
import type { CSSProperties } from "react";
import { useLang } from "@/engine/lib/i18n";
import type { ResolvedWedding } from "@/engine/types";
import { callName, fill, useGuest } from "@/story/guest";
import { Reveal } from "@/story/Reveal";
import { S } from "./strings";

const cue = (i: number) => ({ "--i": i }) as CSSProperties;

/** A kumkum envelope with a haldi-kumkum tilak, tied with mauli. The guest pulls the thread off. */
export function RevealFrame({ w, onOpen }: { w: ResolvedWedding; onOpen: () => void }) {
  const { pick } = useLang();
  const g = useGuest();
  const name = g.name ? fill(pick(g.family ? S.withFamily : { en: "{name}" }), { name: g.name }) : pick(S.everyone);

  return (
    <Reveal
      axis="x"
      distance={200}
      hint={pick(S.pull)}
      label={pick(S.open)}
      onOpen={onOpen}
      art={
        <div className="env" aria-hidden>
          <div className="env-card">
            <span className="env-card-om">॥ श्री गणेशाय नमः ॥</span>
            <span className="env-card-names">
              {pick(w.couple.a.short)} <em>&</em> {pick(w.couple.b.short)}
            </span>
          </div>
          <div className="env-body">
            <span className="env-to">{pick(S.to)}</span>
            <span className="env-name">{name}</span>
          </div>
          <div className="env-flap">
            <span className="tilak" />
          </div>
          <div className="mauli" />
        </div>
      }
      handle={
        <span className="tassel" aria-hidden>
          <i />
          <i />
          <i />
        </span>
      }
    />
  );
}

export function InvocationFrame({ w }: { w: ResolvedWedding }) {
  const { pick } = useLang();
  return (
    <div className="fr-bottom fr-mid">
      {w.invocation ? (
        <>
          <p className="cue mantra" lang="hi" style={cue(0)}>
            {w.invocation.line}
          </p>
          {w.invocation.sub ? (
            <p className="cue shloka" lang="hi" style={cue(1)}>
              {w.invocation.sub}
            </p>
          ) : null}
        </>
      ) : null}
      <h1 className="cue display" style={cue(2)}>
        {pick(S.shubhVivah)}
      </h1>
      <p className="cue names-s" style={cue(3)}>
        <span className="foil">{pick(w.couple.a.short)}</span> <em>&</em> <span className="foil">{pick(w.couple.b.short)}</span>
      </p>
    </div>
  );
}

export function FamiliesFrame({ w }: { w: ResolvedWedding }) {
  const { pick } = useLang();
  const g = useGuest();
  const call = callName(g);
  const [groom, bride] = w.families;
  return (
    <div className="fr-centre titles">
      {w.blessings ? (
        <p className="cue small" style={cue(0)}>
          {pick(w.blessings)}
        </p>
      ) : null}
      <p className="cue line" style={cue(1)}>
        {pick(w.invitation)}
      </p>
      {groom ? (
        <div className="cue" style={cue(2)}>
          <p className="credit-name">{pick(groom.child)}</p>
          <p className="small">
            {pick(S.sonOf)} {pick(groom.parents)}
          </p>
        </div>
      ) : null}
      {bride ? (
        <div className="cue" style={cue(3)}>
          <p className="credit-name">{pick(bride.child)}</p>
          <p className="small">
            {pick(S.daughterOf)} {pick(bride.parents)}
          </p>
        </div>
      ) : null}
      <p className="cue personal" style={cue(4)}>
        {fill(pick(call ? S.requestCall : S.request), { call })}
      </p>
    </div>
  );
}

/** Fixed petal positions so server and browser agree. One shower, once. */
const PETALS = Array.from({ length: 26 }, (_, i) => ({
  x: (i * 37) % 100,
  delay: ((i * 53) % 50) / 100,
  drift: ((i * 29) % 60) - 30,
  spin: ((i * 71) % 300) + 120,
  tone: i % 3,
}));

/** The yes: a single shower of marigold petals, the way guests are welcomed at the door. */
export function ReplyMoment() {
  return (
    <div className="petals" aria-hidden>
      {PETALS.map((p, i) => (
        <span
          key={i}
          className={`petal t${p.tone}`}
          style={{ left: `${p.x}%`, animationDelay: `${p.delay}s`, "--drift": `${p.drift}px`, "--spin": `${p.spin}deg` } as CSSProperties}
        />
      ))}
    </div>
  );
}
