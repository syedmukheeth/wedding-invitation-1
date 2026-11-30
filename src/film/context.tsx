"use client";

/** Film playback state shared by every scene. Shared by every design: keep identical across sites. */
import { createContext, useContext } from "react";

export interface FilmState {
  /** Chapter ids already reached: their entrance has played and will not replay. */
  seen: ReadonlySet<string>;
  /** Stills only: reduced motion, or the large-text reading mode. */
  still: boolean;
  /** Jump to a chapter by id. */
  go: (id: string) => void;
  /** Back to the title screen. */
  replay: () => void;
}

export const FilmContext = createContext<FilmState>({ seen: new Set(), still: false, go: () => {}, replay: () => {} });

export function useFilm() {
  return useContext(FilmContext);
}
