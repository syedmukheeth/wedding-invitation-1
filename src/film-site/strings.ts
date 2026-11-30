import type { ImageAsset, Lang, Localized } from "@/engine/types";

/**
 * Design 1 film wording (North Indian Hindu wedding, Udaipur).
 * Slots: {call} = what the family calls the guest ("Mama ji"), {name}, {seats}, {time}.
 * Every Hindi line needs a native-speaker proofread before client delivery.
 */
export const S = {
  present: { en: "The Rathore and Agarwal families present", hi: "राठौड़ एवं अग्रवाल परिवार प्रस्तुत करते हैं" },
  filmFor: { en: "A film made for", hi: "यह फ़िल्म बनी है" },
  filmForAfter: { en: "", hi: "के लिए" },
  everyone: { en: "our family and friends", hi: "हमारे स्वजनों" },
  withFamily: { en: "{name} and family", hi: "{name} सपरिवार" },
  play: { en: "Play", hi: "शुरू करें" },
  playHint: { en: "Best with sound", hi: "आवाज़ के साथ देखें" },
  silent: { en: "Watch without sound", hi: "बिना आवाज़ के देखें" },
  largeText: { en: "Large text", hi: "बड़े अक्षर" },
  /** Label of the language switch, keyed by the language it switches TO. */
  switchTo: { en: "English", hi: "हिंदी" } as Partial<Record<Lang, string>>,
  chapters: { en: "Chapters", hi: "अध्याय" },

  ch: {
    opening: { en: "Opening", hi: "आरंभ" },
    families: { en: "The families", hi: "परिवार" },
    couple: { en: "Aditya and Ishita", hi: "आदित्य और इशिता" },
    ritual: { en: "Saat phere", hi: "सात फेरे" },
    journey: { en: "Getting here", hi: "यात्रा" },
    seat: { en: "Your seat", hi: "आपकी जगह" },
    credits: { en: "Credits", hi: "आभार" },
  },

  // Opening.
  shubhVivah: { en: "Shubh Vivah", hi: "शुभ विवाह" },

  // The families.
  requestCall: { en: "and request your presence, {call}.", hi: "{call}, आपकी उपस्थिति प्रार्थनीय है।" },
  request: { en: "and request your presence.", hi: "आपकी उपस्थिति प्रार्थनीय है।" },
  sonOf: { en: "son of", hi: "सुपुत्र" },
  daughterOf: { en: "daughter of", hi: "सुपुत्री" },

  // Each function.
  eventCall: { en: "{call}, we begin at {time}.", hi: "{call}, {time} से आपकी प्रतीक्षा रहेगी।" },
  eventPlain: { en: "We begin at {time}.", hi: "{time} से आपकी प्रतीक्षा रहेगी।" },

  // Saat phere.
  ritualLine: {
    en: "At {time}, around the sacred fire, Aditya and Ishita take seven pheras. With each one, a promise.",
    hi: "{time}, पवित्र अग्नि के चारों ओर आदित्य और इशिता सात फेरे लेंगे। हर फेरे के साथ एक वचन।",
  },

  // Your seat.
  seatsKept: { en: "{call}, we have kept {seats} seats for you.", hi: "{call}, आपके लिए {seats} स्थान रखे गए हैं।" },
  seatKept: { en: "{call}, we have kept a seat for you.", hi: "{call}, आपके लिए एक स्थान रखा गया है।" },
  seatsPlain: { en: "We have kept {seats} seats for you.", hi: "आपके लिए {seats} स्थान रखे गए हैं।" },

  // Credits.
  thanks: { en: "Special thanks", hi: "विशेष आभार" },
  replay: { en: "Watch again", hi: "फिर से देखें" },
} satisfies Record<string, unknown>;

export type FilmStrings = typeof S;

/** A scene's picture: a still today, a short clip later (plays once, holds its last frame). */
export interface Footage {
  still?: ImageAsset;
  video?: { src: string; poster?: string };
}

const still = (src: string, en: string, hi: string, focus = "50% 50%", height = 1067): Footage => ({
  still: { src: `/photos/${src}`, alt: { en, hi } as Localized, width: 1600, height, focus },
});

/** Scene pictures by chapter id. Event chapters fall back to the event's own photo. */
export const FOOTAGE: Record<string, Footage> = {
  opening: still("gate-rose.webp", "A rose-pink palace gate in Udaipur", "उदयपुर का गुलाबी महल द्वार", "50% 40%"),
  couple: still("palace-night.webp", "City Palace, Udaipur, lit up at night", "रात में रोशन उदयपुर का सिटी पैलेस", "50% 42%"),
  ritual: still("diyas.jpg", "Rows of lit diyas", "जलते दीयों की कतारें", "55% 50%", 937),
  seat: still("gate-rose.webp", "", "", "50% 40%"),
};
