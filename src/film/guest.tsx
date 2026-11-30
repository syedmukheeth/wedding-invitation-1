"use client";

/**
 * The guest this film is made for. Comes from the link: `?to=&rel=&f=&s=&e=` on samples,
 * a stored guest record behind an unguessable token on client weddings.
 * Shared by every design: keep identical across sites.
 */
import { createContext, useContext, type ReactNode } from "react";

export interface FilmGuest {
  /** As the family writes it: "Ramesh Sharma ji". */
  name: string | null;
  /** How the family calls them: "Mama ji". Used in every personal line when present. */
  relation: string | null;
  /** Invited with their family. */
  family: boolean;
  /** Seats kept for this link; null shows the open reply form. */
  seats: number | null;
  /** Event ids on this link; null means every function. */
  events: string[] | null;
}

export const NO_GUEST: FilmGuest = { name: null, relation: null, family: false, seats: null, events: null };

const GuestContext = createContext<FilmGuest>(NO_GUEST);

export function GuestProvider({ guest, children }: { guest: FilmGuest; children: ReactNode }) {
  return <GuestContext.Provider value={guest}>{children}</GuestContext.Provider>;
}

export function useGuest() {
  return useContext(GuestContext);
}

/** What the family calls this guest in a sentence: the relation if given, else the name. */
export function callName(g: FilmGuest) {
  return g.relation ?? g.name;
}

/** Fills `{call}`, `{name}`, `{seats}`, `{time}` style slots. Missing values become empty. */
export function fill(template: string, vars: Record<string, string | number | null | undefined>) {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? "")).replace(/\s+([,.।])/g, "$1").trim();
}
