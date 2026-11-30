import type { Lang, Localized } from "@/engine/types";

/**
 * Design 1 card wording: the North Indian Hindu patrika (see wedding-culture-guide, hindu.md, "Card anatomy").
 * Every Hindi line needs a native-speaker proofread before client delivery.
 */
export const CARD_LANGS = ["en", "hi"] as const satisfies readonly Lang[];

export const S = {
  leaves: [
    { en: "Invitation", hi: "निमंत्रण" },
    { en: "Functions", hi: "कार्यक्रम" },
    { en: "Saat phere", hi: "सात फेरे" },
    { en: "For you", hi: "आपके लिए" },
  ],
  to: { en: "To", hi: "सेवा में" },
  open: { en: "Open the invitation", hi: "निमंत्रण खोलें" },
  with: { en: "with", hi: "संग" },
  largeText: { en: "Large text", hi: "बड़े अक्षर" },
  travel: { en: "Travel and stay", hi: "यात्रा और ठहराव" },
  turn: { en: "Turn the page", hi: "पन्ना पलटें" },
  /** Label of the language switch, keyed by the language it switches TO. */
  switchTo: { en: "English", hi: "हिंदी" } as Partial<Record<Lang, string>>,

  shubhVivah: { en: "Shubh Vivah", hi: "शुभ विवाह" },
  sonOf: { en: "son of", hi: "सुपुत्र" },
  daughterOf: { en: "daughter of", hi: "सुपुत्री" },
  pheraTitle: { en: "The seven pheras", hi: "सात फेरे" },
  pheraIntro: {
    en: "Around the sacred fire, the bride and groom make seven promises. Tap each one to light its diya.",
    hi: "पवित्र अग्नि के सात फेरों में वर वधू सात वचन लेते हैं। हर वचन को छूकर उसका दीया जलाएँ।",
  },
  bound: { en: "Bound for seven lifetimes", hi: "सात जन्मों का बंधन" },
} satisfies Record<string, Localized | Localized[] | Partial<Record<Lang, string>>>;

/** "Ramesh Sharma ji and family" / "Ramesh Sharma ji सपरिवार". */
export function addressLine(name: string | null, family: boolean, lang: Lang) {
  if (!name) return lang === "hi" ? "समस्त स्वजन" : "Family and friends";
  if (!family) return name;
  return lang === "hi" ? `${name} सपरिवार` : `${name} and family`;
}
