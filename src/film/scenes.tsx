"use client";

/**
 * Scenes every design shares: the couple, one scene per function, getting here, your seat, credits.
 * Culture-specific scenes (opening, families, ritual) live in `@/film-site/scenes`.
 * Shared by every design: keep identical across sites.
 */
import { useState, type CSSProperties, type FormEvent } from "react";
import { FOOTAGE, S } from "@/film-site/strings";
import { formatDate, formatTime, formatTimeRange, googleCalendarUrl } from "@/engine/lib/dates";
import { useLang } from "@/engine/lib/i18n";
import type { ResolvedEvent, ResolvedWedding } from "@/engine/types";
import { useFilm } from "./context";
import { callName, fill, useGuest } from "./guest";
import { Shot } from "./Shot";

/** Stagger index for a line's entrance. */
export const cue = (i: number) => ({ "--i": i }) as CSSProperties;

export function CoupleScene({ w }: { w: ResolvedWedding }) {
  const { pick, lang, t } = useLang();
  return (
    <Shot id="couple" footage={FOOTAGE.couple} scope>
      <div className="centre">
        <h2 className="names">
          <span className="cue foil" style={cue(0)}>
            {pick(w.couple.a.short)}
          </span>
          <span className="cue amp" style={cue(1)}>
            {t("amp")}
          </span>
          <span className="cue foil" style={cue(2)}>
            {pick(w.couple.b.short)}
          </span>
        </h2>
        <p className="cue caps" style={cue(3)}>
          {formatDate(w.weddingDate, lang, { weekday: true })}
        </p>
        <p className="cue line" style={cue(4)}>
          {pick(w.city)}
        </p>
      </div>
    </Shot>
  );
}

const prefersIcs = () => /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent);

export function EventScene({ w, e }: { w: ResolvedWedding; e: ResolvedEvent }) {
  const { pick, t, lang, languages } = useLang();
  const guest = useGuest();
  const call = callName(guest);
  const other = languages.find((l) => l !== lang);
  const footage = FOOTAGE[e.id] ?? (e.image ? { still: e.image } : undefined);
  const personal = fill(pick(call ? S.eventCall : S.eventPlain), { call, time: formatTime(e.start, lang) });

  const addToCalendar = () => {
    if (prefersIcs()) window.location.href = `/api/ics?event=${encodeURIComponent(e.id)}`;
    else window.open(googleCalendarUrl(w, e), "_blank", "noopener,noreferrer");
  };

  return (
    <Shot id={e.id} footage={footage} scope>
      <div className="lower">
        <h2 className="cue ev-name" style={cue(0)}>
          {pick(e.name)}
        </h2>
        {other && e.name[other] && e.name[other] !== pick(e.name) ? (
          <p className="cue ev-alt" lang={other} style={cue(1)}>
            {e.name[other]}
          </p>
        ) : null}
        <p className="cue ev-when" style={cue(2)}>
          {formatDate(e.date, lang, { weekday: true })}
          <br />
          {formatTimeRange(e.start, e.end, lang)}
        </p>
        {e.highlight ? (
          <p className="cue ev-high" style={cue(3)}>
            {pick(e.highlight.label)}, {formatTime(e.highlight.time, lang)}
          </p>
        ) : null}
        <p className="cue ev-venue" style={cue(3)}>
          {pick(e.venue.name)}
        </p>
        {e.dressCode ? (
          <p className="cue ev-dress" style={cue(4)}>
            {e.swatch ? <span className="swatch" style={{ background: e.swatch }} aria-hidden /> : null}
            {t("dressCode")}: {pick(e.dressCode)}
          </p>
        ) : null}
        {e.note ? (
          <p className="cue ev-note" style={cue(4)}>
            {pick(e.note)}
          </p>
        ) : null}
        <p className="cue personal" style={cue(5)}>
          {personal}
        </p>
        <p className="cue actions" style={cue(6)}>
          <button type="button" onClick={addToCalendar}>
            {t("addToCalendar")}
          </button>
          <a href={e.venue.mapsUrl} target="_blank" rel="noopener noreferrer">
            {t("directions")}
          </a>
        </p>
      </div>
    </Shot>
  );
}

export function JourneyScene({ w }: { w: ResolvedWedding }) {
  const { pick } = useLang();
  return (
    <Shot id="journey" footage={FOOTAGE.journey} tone="title">
      <div className="sheet">
        <h2 className="cue title" style={cue(0)}>
          {pick(S.ch.journey)}
        </h2>
        <dl className="notes">
          {w.info.map((n, i) => (
            <div key={n.title.en} className="cue" style={cue(i + 1)}>
              <dt>{pick(n.title)}</dt>
              <dd>
                {pick(n.body)}
                {n.link ? (
                  <>
                    {" "}
                    <a href={n.link.href} target="_blank" rel="noopener noreferrer">
                      {pick(n.link.label)}
                    </a>
                  </>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Shot>
  );
}

type Status = "idle" | "sending" | "done" | "error";

export function SeatScene({ w, events }: { w: ResolvedWedding; events: ResolvedEvent[] }) {
  const { t, pick, lang } = useLang();
  const guest = useGuest();
  const call = callName(guest);
  const max = Math.max(1, Math.min(guest.seats ?? w.rsvp.maxGuests, 20));
  const [name, setName] = useState(guest.name ?? "");
  const [attending, setAttending] = useState<boolean | null>(null);
  const [count, setCount] = useState(Math.min(guest.seats ?? 1, max));
  const [chosen, setChosen] = useState<string[]>(events.map((e) => e.id));
  const [status, setStatus] = useState<Status>("idle");

  const heading = guest.seats
    ? fill(pick(call ? (guest.seats === 1 ? S.seatKept : S.seatsKept) : S.seatsPlain), { call, seats: guest.seats })
    : t("rsvpTitle");

  const toggle = (id: string) => setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  const submit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (attending === null || !name.trim() || status === "sending") return;
    const form = new FormData(ev.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          attending,
          guests: attending ? count : 0,
          events: attending ? chosen : [],
          message: String(form.get("message") ?? "").trim(),
          website: String(form.get("website") ?? ""),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Shot id="seat" footage={FOOTAGE.seat} tone="title">
      <div className="sheet seat">
        <h2 className="cue title" style={cue(0)}>
          {heading}
        </h2>
        {w.rsvpDeadline ? (
          <p className="cue caps" style={cue(1)}>
            {t("rsvpBy")} {formatDate(w.rsvpDeadline, lang)}
          </p>
        ) : null}

        {status === "done" ? (
          <p className="cue done" style={cue(2)}>
            {attending ? t("thanksYes") : t("thanksNo")}
          </p>
        ) : (
          <form className="cue reply" style={cue(2)} onSubmit={submit}>
            {guest.name ? null : (
              <label className="field">
                <span>{t("yourName")}</span>
                <input value={name} onChange={(e) => setName(e.target.value)} maxLength={80} autoComplete="name" required />
              </label>
            )}
            <div className="choice" role="radiogroup" aria-label={t("rsvpTitle")}>
              <button type="button" role="radio" aria-checked={attending === true} onClick={() => setAttending(true)}>
                {t("accept")}
              </button>
              <button type="button" role="radio" aria-checked={attending === false} onClick={() => setAttending(false)}>
                {t("decline")}
              </button>
            </div>
            {attending ? (
              <>
                <div className="count">
                  <span>{t("guests")}</span>
                  <span className="stepper">
                    <button type="button" onClick={() => setCount((c) => Math.max(1, c - 1))} aria-label={t("fewer")}>
                      −
                    </button>
                    <output aria-live="polite">{count}</output>
                    <button type="button" onClick={() => setCount((c) => Math.min(max, c + 1))} aria-label={t("more")}>
                      +
                    </button>
                  </span>
                </div>
                {events.length > 1 ? (
                  <fieldset className="which">
                    <legend>{t("attending")}</legend>
                    {events.map((e) => (
                      <label key={e.id} className={chosen.includes(e.id) ? "on" : undefined}>
                        <input type="checkbox" checked={chosen.includes(e.id)} onChange={() => toggle(e.id)} />
                        {pick(e.name)}
                      </label>
                    ))}
                  </fieldset>
                ) : null}
              </>
            ) : null}
            <label className="field">
              <span>{t("message")}</span>
              <textarea name="message" rows={2} maxLength={500} />
            </label>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden />
            <button type="submit" className="send" disabled={attending === null || !name.trim() || status === "sending"}>
              {status === "sending" ? t("sending") : t("send")}
            </button>
            {status === "error" ? (
              <p className="small" role="alert">
                {t("error")}
              </p>
            ) : null}
            {w.sample ? <p className="small muted">{t("demoNote")}</p> : null}
          </form>
        )}
      </div>
    </Shot>
  );
}

export function CreditsScene({ w }: { w: ResolvedWedding }) {
  const { pick, t } = useLang();
  const guest = useGuest();
  const { replay } = useFilm();
  const [copied, setCopied] = useState(false);
  const thanked = guest.name ? fill(pick(guest.family ? S.withFamily : { en: "{name}" }), { name: guest.name }) : null;

  const share = async () => {
    const url = window.location.origin + window.location.pathname;
    try {
      if (navigator.share) await navigator.share({ url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
      }
    } catch {
      /* dismissed */
    }
  };

  let i = 0;
  return (
    <Shot id="credits" tone="title">
      <div className="credits">
        {thanked ? (
          <div className="cue role" style={cue(i++)}>
            <p className="caps">{pick(S.thanks)}</p>
            <p className="credit-name">{thanked}</p>
          </div>
        ) : null}
        {w.families.map((f) => (
          <div key={f.label.en} className="cue role" style={cue(i++)}>
            <p className="caps">{pick(f.label)}</p>
            <p>{pick(f.parents)}</p>
          </div>
        ))}
        {w.hosts ? (
          <div className="cue role" style={cue(i++)}>
            <p className="caps">{pick(w.hosts.label)}</p>
            <p>{pick(w.hosts.names)}</p>
          </div>
        ) : null}
        {w.kidsLine ? (
          <p className="cue kids" style={cue(i++)}>
            {pick(w.kidsLine)}
          </p>
        ) : null}
        <p className="cue closing" style={cue(i++)}>
          {pick(w.closing)}
        </p>
        <p className="cue line" style={cue(i++)}>
          {pick(w.signOff)}
        </p>
        <p className="cue actions" style={cue(i++)}>
          <button type="button" onClick={replay}>
            {pick(S.replay)}
          </button>
          <button type="button" onClick={share}>
            {copied ? "✓" : t("share")}
          </button>
        </p>
        {w.sample ? (
          <p className="cue small muted" style={cue(i++)}>
            {t("sampleNote")}
          </p>
        ) : null}
      </div>
    </Shot>
  );
}
