"use client";

/** Design 1 scenes: the Ganesh invocation, the two families, and the saat phere. */
import { formatTime } from "@/engine/lib/dates";
import { useLang } from "@/engine/lib/i18n";
import type { ResolvedWedding } from "@/engine/types";
import { callName, fill, useGuest } from "@/film/guest";
import { cue } from "@/film/scenes";
import { Shot } from "@/film/Shot";
import { FOOTAGE, S } from "./strings";

export function OpeningScene({ w }: { w: ResolvedWedding }) {
  const { pick } = useLang();
  return (
    <Shot id="opening" footage={FOOTAGE.opening} scope priority>
      <div className="centre foot">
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
      </div>
    </Shot>
  );
}

export function FamiliesScene({ w }: { w: ResolvedWedding }) {
  const { pick } = useLang();
  const guest = useGuest();
  const call = callName(guest);
  const [groom, bride] = w.families;
  return (
    <Shot id="families" tone="title">
      <div className="sheet titles">
        {w.blessings ? (
          <p className="cue small" style={cue(0)}>
            {pick(w.blessings)}
          </p>
        ) : null}
        <p className="cue line" style={cue(1)}>
          {pick(w.invitation)}
        </p>
        <div className="pair">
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
        </div>
        <p className="cue personal" style={cue(4)}>
          {fill(pick(call ? S.requestCall : S.request), { call })}
        </p>
      </div>
    </Shot>
  );
}

export function RitualScene({ w }: { w: ResolvedWedding }) {
  const { pick, lang } = useLang();
  const vivah = w.events.find((e) => e.highlight) ?? w.events.find((e) => e.dayOffset === 0);
  const time = vivah?.highlight ? formatTime(vivah.highlight.time, lang) : vivah ? formatTime(vivah.start, lang) : "";
  return (
    <Shot id="ritual" footage={FOOTAGE.ritual} scope>
      <div className="lower ritual">
        <h2 className="cue ev-name" style={cue(0)}>
          {pick(S.ch.ritual)}
        </h2>
        <p className="cue line" style={cue(1)}>
          {fill(pick(S.ritualLine), { time })}
        </p>
        <ol className="vows">
          {(w.vows ?? []).map((v, i) => (
            <li key={i} className="cue" style={cue(2 + i * 0.5)}>
              <span className="vow-n">{i + 1}</span>
              <span>
                <span className="vow-t">{pick(v.title)}</span> {pick(v.text)}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </Shot>
  );
}
