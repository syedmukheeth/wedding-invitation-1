import type { Localized } from "@/engine/types";

/**
 * Card-first strings for the Hindu (North Indian) patrika.
 * Every Hindi line needs a native-speaker proofread before client delivery.
 */
export const C = {
  leaves: [
    { en: "Invitation", hi: "निमंत्रण" },
    { en: "Functions", hi: "कार्यक्रम" },
    { en: "Saat phere", hi: "सात फेरे" },
    { en: "For you", hi: "आपके लिए" },
  ],
  to: { en: "To", hi: "सेवा में" },
  withFamily: { en: "and family", hi: "सपरिवार" },
  shubhVivah: { en: "Shubh Vivah", hi: "शुभ विवाह" },
  open: { en: "Open the invitation", hi: "निमंत्रण खोलें" },
  sonOf: { en: "son of", hi: "सुपुत्र" },
  daughterOf: { en: "daughter of", hi: "सुपुत्री" },
  with: { en: "with", hi: "संग" },
  largeText: { en: "Large text", hi: "बड़े अक्षर" },
  switchTo: { en: "हिंदी", hi: "English" },
  pheraTitle: { en: "The seven pheras", hi: "सात फेरे" },
  pheraIntro: {
    en: "Around the sacred fire, the bride and groom make seven promises. Tap each one to light its diya.",
    hi: "पवित्र अग्नि के सात फेरों में वर वधू सात वचन लेते हैं। हर वचन को छूकर उसका दीया जलाएँ।",
  },
  bound: { en: "Bound for seven lifetimes", hi: "सात जन्मों का बंधन" },
  details: { en: "Details", hi: "विवरण" },
  travel: { en: "Travel and stay", hi: "यात्रा और ठहराव" },
  venue: { en: "Venue", hi: "स्थान" },
  muhurat: { en: "Phera muhurat", hi: "फेरों का शुभ मुहूर्त" },
  turn: { en: "Turn the page", hi: "पन्ना पलटें" },
} satisfies Record<string, Localized | Localized[]>;
