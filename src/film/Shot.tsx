"use client";

/**
 * One full-screen scene. Its picture is a still with a slow push-in, or a short clip
 * that plays once when the scene is reached and holds on its last frame (no loops).
 * Shared by every design: keep identical across sites.
 */
import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import type { Footage } from "@/film-site/strings";
import { useLang } from "@/engine/lib/i18n";
import { useFilm } from "./context";

export function Shot({
  id,
  footage,
  scope = false,
  tone = "dark",
  priority = false,
  children,
}: {
  id: string;
  footage?: Footage;
  /** Widescreen letterbox on PC, for picture scenes. */
  scope?: boolean;
  /** "dark" scrims the picture for light type; "title" is a title card on black. */
  tone?: "dark" | "title";
  priority?: boolean;
  children: ReactNode;
}) {
  const { pick } = useLang();
  const { seen, still: stillOnly } = useFilm();
  const video = useRef<HTMLVideoElement>(null);
  const isSeen = seen.has(id);
  const clip = !stillOnly ? footage?.video : undefined;

  useEffect(() => {
    if (isSeen && video.current && video.current.paused && !video.current.ended) {
      video.current.play().catch(() => {});
    }
  }, [isSeen]);

  return (
    <section
      id={`ch-${id}`}
      data-ch={id}
      className={`shot shot-${tone}${scope ? " scope" : ""}`}
      data-seen={isSeen || undefined}
    >
      {footage?.still || clip ? (
        <div className="footage" aria-hidden={!footage?.still?.alt.en || undefined}>
          {footage?.still ? (
            <Image
              src={footage.still.src}
              alt={pick(footage.still.alt)}
              fill
              priority={priority}
              sizes="100vw"
              className="still"
              style={{ objectPosition: footage.still.focus }}
            />
          ) : null}
          {clip ? (
            <video
              ref={video}
              className="clip"
              src={isSeen ? clip.src : undefined}
              poster={clip.poster}
              muted
              playsInline
              preload="none"
            />
          ) : null}
        </div>
      ) : null}
      <div className="frame">{children}</div>
    </section>
  );
}
