import { UI } from "@/engine/lib/ui-strings";
import { C } from "./strings";

const LANGS = ["en", "hi"] as const;

/**
 * The envelope address, written the way families write it by hand:
 * "सेवा में, Sharma ji सपरिवार". Server-safe; CSS shows the active language.
 */
export function GuestAddress({ name, family, pending = false }: { name: string | null; family: boolean; pending?: boolean }) {
  return (
    <span className={pending ? "addr opacity-0" : "addr"} aria-hidden={pending || undefined}>
      {LANGS.map((l) => (
        <span key={l} lang={l} className={`l l-${l}`}>
          <span className="addr-to">{C.to[l]}</span>
          <span className="addr-name">
            {name ?? UI.defaultGuest[l]}
            {name && family ? ` ${C.withFamily[l]}` : ""}
          </span>
        </span>
      ))}
    </span>
  );
}
