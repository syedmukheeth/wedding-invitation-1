"use client";

/**
 * The invitation as a short film made for one guest.
 * A title screen ("a film made for Mama ji"), then one full-screen scene per chapter.
 * Phone: vertical scenes, swipe or scroll one at a time. PC: widescreen letterbox, arrow keys and space.
 * Every entrance plays once. No loops, no autoplay sound.
 * Shared by every design: keep identical across sites.
 */
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { FamiliesScene, OpeningScene, RitualScene } from "@/film-site/scenes";
import { S } from "@/film-site/strings";
import { AudioProvider, useAudio } from "@/engine/lib/audio";
import { LangProvider, useLang } from "@/engine/lib/i18n";
import type { Localized, ResolvedWedding } from "@/engine/types";
import { FilmContext } from "./context";
import { GuestProvider, fill, useGuest, type FilmGuest } from "./guest";
import { CoupleScene, CreditsScene, EventScene, JourneyScene, SeatScene } from "./scenes";

export function FilmApp({ wedding, guest }: { wedding: ResolvedWedding; guest: FilmGuest }) {
  return (
    <LangProvider languages={wedding.languages}>
      <AudioProvider src={wedding.music?.src}>
        <GuestProvider guest={guest}>
          <Film w={wedding} />
        </GuestProvider>
      </AudioProvider>
    </LangProvider>
  );
}

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const reducedMotion = () => window.matchMedia(MOTION_QUERY).matches;
const subscribeMotion = (cb: () => void) => {
  const mq = window.matchMedia(MOTION_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

interface Chapter {
  id: string;
  label: Localized;
  node: ReactNode;
}

function Film({ w }: { w: ResolvedWedding }) {
  const { lang, languages, setLang, pick, dir, t } = useLang();
  const guest = useGuest();
  const audio = useAudio();
  const [stage, setStage] = useState<"title" | "leaving" | "film">("title");
  const [elder, setElder] = useState(false);
  const reduced = useSyncExternalStore(subscribeMotion, reducedMotion, () => false);
  const [seen, setSeen] = useState<Set<string>>(() => new Set());
  const [active, setActive] = useState(0);
  const reel = useRef<HTMLDivElement>(null);

  const events = useMemo(
    () => (guest.events ? w.events.filter((e) => guest.events!.includes(e.id)) : w.events),
    [w.events, guest.events],
  );

  const chapters: Chapter[] = useMemo(
    () => [
      { id: "opening", label: S.ch.opening, node: <OpeningScene key="opening" w={w} /> },
      { id: "families", label: S.ch.families, node: <FamiliesScene key="families" w={w} /> },
      { id: "couple", label: S.ch.couple, node: <CoupleScene key="couple" w={w} /> },
      ...events.map((e) => ({ id: e.id, label: e.name, node: <EventScene key={e.id} w={w} e={e} /> })),
      ...(w.vows?.length ? [{ id: "ritual", label: S.ch.ritual, node: <RitualScene key="ritual" w={w} /> }] : []),
      ...(w.info.length ? [{ id: "journey", label: S.ch.journey, node: <JourneyScene key="journey" w={w} /> }] : []),
      ...(w.rsvp.enabled ? [{ id: "seat", label: S.ch.seat, node: <SeatScene key="seat" w={w} events={events} /> }] : []),
      { id: "credits", label: S.ch.credits, node: <CreditsScene key="credits" w={w} /> },
    ],
    [w, events],
  );

  const go = useCallback((id: string) => {
    document.getElementById(`ch-${id}`)?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
  }, []);

  const roll = (withSound: boolean) => {
    if (withSound) audio.start();
    if (reducedMotion()) return setStage("film");
    setStage("leaving");
    window.setTimeout(() => setStage("film"), 900);
  };

  const replay = useCallback(() => {
    reel.current?.scrollTo({ top: 0 });
    setSeen(new Set());
    setStage("title");
  }, []);

  // A chapter counts as reached when most of it is on screen; its entrance then plays once.
  useEffect(() => {
    if (stage === "title") return;
    const root = reel.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          const id = (en.target as HTMLElement).dataset.ch!;
          setSeen((s) => (s.has(id) ? s : new Set(s).add(id)));
          setActive(chapters.findIndex((c) => c.id === id));
        }
      },
      { root, threshold: 0.55 },
    );
    root.querySelectorAll<HTMLElement>("[data-ch]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [stage, chapters]);

  // Keyboard: arrows, space and page keys move one scene.
  useEffect(() => {
    if (stage !== "film") return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea, button, a, select")) return;
      const next = ["ArrowDown", "ArrowRight", "PageDown", " "].includes(e.key);
      const prev = ["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key);
      if (!next && !prev) return;
      e.preventDefault();
      const i = Math.max(0, Math.min(chapters.length - 1, active + (next ? 1 : -1)));
      go(chapters[i].id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [stage, active, chapters, go]);

  const other = languages.find((l) => l !== lang);
  const film = useMemo(() => ({ seen, still: reduced || elder, go, replay }), [seen, reduced, elder, go, replay]);

  return (
    <FilmContext.Provider value={film}>
      <div className={`film${elder ? " elder" : ""}`} data-lang={lang} data-stage={stage} lang={lang} dir={dir}>
        {stage !== "film" ? <TitleScreen onPlay={roll} /> : null}

        <header className="bar" inert={stage === "title"}>
          <span className="mono">
            {pick(w.couple.a.short)} <span aria-hidden>&</span> {pick(w.couple.b.short)}
          </span>
          <span className="tools">
            {other ? (
              <button type="button" onClick={() => setLang(other)} lang={other}>
                {S.switchTo[other] ?? other.toUpperCase()}
              </button>
            ) : null}
            <button type="button" aria-pressed={elder} onClick={() => setElder((v) => !v)}>
              <span aria-hidden className="aa">
                Aa
              </span>
              <span className="sr-only-sm"> {pick(S.largeText)}</span>
            </button>
            {audio.available ? (
              <button type="button" aria-pressed={audio.playing} onClick={audio.toggle} aria-label={t(audio.playing ? "pauseMusic" : "playMusic")}>
                <span aria-hidden>♪</span>
              </button>
            ) : null}
          </span>
        </header>

        <div className="reel" ref={reel} inert={stage === "title"}>
          {chapters.map((c) => c.node)}
        </div>

        <nav className="chapters" aria-label={pick(S.chapters)} inert={stage === "title"}>
          <p className="now" aria-live="polite">
            {pick(chapters[active]?.label)}
          </p>
          <ol>
            {chapters.map((c, i) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => go(c.id)}
                  aria-label={pick(c.label)}
                  aria-current={i === active ? "step" : undefined}
                  className={i < active ? "past" : i === active ? "on" : undefined}
                />
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </FilmContext.Provider>
  );
}

/** The studio card: who presents it, and who it is made for. The tap starts the music. */
function TitleScreen({ onPlay }: { onPlay: (withSound: boolean) => void }) {
  const { pick } = useLang();
  const guest = useGuest();
  const audio = useAudio();
  const after = pick(S.filmForAfter);
  const who = guest.name ? fill(pick(guest.family ? S.withFamily : { en: "{name}" }), { name: guest.name }) : pick(S.everyone);

  return (
    <div className="title-screen">
      <p className="present">{pick(S.present)}</p>
      <div className="for">
        <p className="caps">{pick(S.filmFor)}</p>
        {guest.relation ? <p className="relation">{guest.relation}</p> : null}
        <p className="guest">{who}</p>
        {after ? <p className="caps">{after}</p> : null}
      </div>
      <div className="play-row">
        <button type="button" className="play" onClick={() => onPlay(true)}>
          <span className="tri" aria-hidden />
          {pick(S.play)}
        </button>
        {audio.available ? <p className="small">{pick(S.playHint)}</p> : null}
        {audio.available ? (
          <button type="button" className="quiet" onClick={() => onPlay(false)}>
            {pick(S.silent)}
          </button>
        ) : null}
      </div>
    </div>
  );
}
