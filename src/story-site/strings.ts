import type { ImageAsset, Lang, Localized } from "@/engine/types";
import type { CardTheme } from "@/story/ShareCard";

/**
 * Design 1 story wording (North Indian Hindu wedding, Udaipur).
 * Slots: {call} = what the family calls the guest ("Mama ji"), {name}, {seats}, {time}.
 * Every Hindi line needs a native-speaker proofread before client delivery.
 */
export const S = {
  largeText: { en: "Large text", hi: "बड़े अक्षर" },
  /** Label of the language switch, keyed by the language it switches TO. */
  switchTo: { en: "English", hi: "हिंदी" } as Partial<Record<Lang, string>>,

  // The reveal.
  to: { en: "To", hi: "सेवा में" },
  withFamily: { en: "{name} and family", hi: "{name} सपरिवार" },
  everyone: { en: "Our family and friends", hi: "समस्त स्वजन" },
  pull: { en: "Pull the mauli to open", hi: "मौली खींचकर खोलें" },
  open: { en: "Open your invitation", hi: "अपना निमंत्रण खोलें" },

  // Frame labels.
  f: {
    forYou: { en: "For you", hi: "आपके लिए" },
    elder: { en: "Dadi", hi: "दादी" },
    memory: { en: "You were there", hi: "आप थे" },
    story: { en: "Our story", hi: "हमारी कहानी" },
    invocation: { en: "Shubh Vivah", hi: "शुभ विवाह" },
    families: { en: "The families", hi: "परिवार" },
    role: { en: "Your role", hi: "आपकी भूमिका" },
    seat: { en: "Your seat", hi: "आपकी जगह" },
    card: { en: "Your card", hi: "आपका कार्ड" },
    blessing: { en: "Your blessing", hi: "आपका आशीर्वाद" },
    end: { en: "With love", hi: "सस्नेह" },
  },

  forYouCall: { en: "{call}, this one is for you.", hi: "{call}, यह निमंत्रण आपके लिए है।" },
  forYouPlain: { en: "This one is for you.", hi: "यह निमंत्रण आपके लिए है।" },
  forYouSub: { en: "Aditya and Ishita are getting married.", hi: "आदित्य और इशिता का शुभ विवाह है।" },

  // The eldest of the family. Replace `audio` with a real recording; never a synthetic voice.
  elder: {
    who: { en: "Dadi", hi: "दादी" },
    name: { en: "Smt. Shanti Devi Rathore", hi: "श्रीमती शांति देवी राठौड़" },
    line: {
      en: "Beta, our Aditya is getting married. Come, all of you. Without you the mandap will feel empty.",
      hi: "बेटा, अपने आदित्य की शादी है। सब ज़रूर आना। आपके बिना मंडप सूना लगेगा।",
    },
    audio: undefined as string | undefined,
  },

  memoryDefault: {
    en: "Every family photo of ours has you in it. The most important one is still to be taken.",
    hi: "हमारी हर पारिवारिक तस्वीर में आप हैं। सबसे ज़रूरी तस्वीर अभी बाकी है।",
  },
  memorySub: { en: "Come, be in it.", hi: "आइए, उसमें शामिल होइए।" },

  storyTitle: { en: "How it began", hi: "कैसे शुरू हुआ" },

  shubhVivah: { en: "Shubh Vivah", hi: "शुभ विवाह" },
  requestCall: { en: "and request your presence, {call}.", hi: "{call}, आपकी उपस्थिति प्रार्थनीय है।" },
  request: { en: "and request your presence.", hi: "आपकी उपस्थिति प्रार्थनीय है।" },
  sonOf: { en: "son of", hi: "सुपुत्र" },
  daughterOf: { en: "daughter of", hi: "सुपुत्री" },

  roleTitle: { en: "Your official title", hi: "आपकी आधिकारिक उपाधि" },
  roleSub: { en: "Duties begin on {date}. No leave sanctioned.", hi: "कार्यभार {date} से। कोई छुट्टी मंज़ूर नहीं।" },

  eventCall: { en: "{call}, we begin at {time}.", hi: "{call}, {time} से आपकी प्रतीक्षा रहेगी।" },
  eventPlain: { en: "We begin at {time}.", hi: "{time} से आपकी प्रतीक्षा रहेगी।" },

  seatsKept: { en: "{call}, we have kept {seats} seats for you.", hi: "{call}, आपके लिए {seats} स्थान रखे गए हैं।" },
  seatKept: { en: "{call}, we have kept a seat for you.", hi: "{call}, आपके लिए एक स्थान रखा गया है।" },
  seatsPlain: { en: "We have kept {seats} seats for you.", hi: "आपके लिए {seats} स्थान रखे गए हैं।" },
  seatYes: { en: "The marigolds are for you. See you in Udaipur.", hi: "ये गेंदे आपके स्वागत में। उदयपुर में मिलते हैं।" },

  cardTitle: { en: "We made this for you to post.", hi: "यह आपके लिए, सबको दिखाने के लिए।" },
  invited: { en: "I'M INVITED", hi: "मैं आमंत्रित हूँ" },
  share: { en: "Post to your status", hi: "स्टेटस पर लगाएँ" },
  save: { en: "Save image", hi: "तस्वीर सहेजें" },
  saved: { en: "Saved", hi: "सहेज ली" },

  blessingTitle: { en: "Leave them a blessing", hi: "आशीर्वाद दीजिए" },
  blessingPrompt: {
    en: "One thing you wish for Aditya and Ishita's home.",
    hi: "आदित्य और इशिता के नए घर के लिए आपकी एक दुआ।",
  },
  record: { en: "Record your voice", hi: "अपनी आवाज़ में" },
  stop: { en: "Stop", hi: "रोकें" },
  again: { en: "Record again", hi: "फिर से" },
  orType: { en: "Or write it", hi: "या लिखकर" },
  sendBlessing: { en: "Send blessing", hi: "आशीर्वाद भेजें" },
  blessingThanks: {
    en: "Thank you. Every blessing will play for them at the wedding.",
    hi: "धन्यवाद। हर आशीर्वाद शादी में उन्हें सुनाया जाएगा।",
  },

  replay: { en: "Watch again", hi: "फिर से देखें" },
  madeBy: { en: "Made with love by {brand}", hi: "{brand} द्वारा स्नेह से बनाया गया" },
} satisfies Record<string, unknown>;

/** Titles by relation, for samples when the family has not chosen one. */
export function defaultRole(relation: string | null): Localized {
  const r = (relation ?? "").toLowerCase();
  if (/dada|dadi|nana|nani|दादा|दादी|नाना|नानी/.test(r)) return { en: "Chief Blessing Officer", hi: "मुख्य आशीर्वाद अधिकारी" };
  if (/mama|mami|chacha|chachi|bua|fufa|mausi|mausa|tau|tai|मामा|मामी|चाचा|चाची|बुआ|मौसी|ताऊ/.test(r))
    return { en: "VIP of the Baraat", hi: "बारात के ख़ास मेहमान" };
  if (/bhai|bhaiya|didi|behen|cousin|dost|friend|yaar|भाई|भैया|दीदी|बहन|दोस्त/.test(r))
    return { en: "Chief Naach Officer, Sangeet", hi: "संगीत के मुख्य नाच अधिकारी" };
  return { en: "Guest of Honour", hi: "सम्मानित अतिथि" };
}

const photo = (src: string, focus = "50% 50%", height = 1067): ImageAsset => ({
  src: `/photos/${src}`,
  alt: { en: "" },
  width: 1600,
  height,
  focus,
});

/** Pictures by frame. Event frames use each event's own photo. */
export const PICS = {
  forYou: photo("diyas.jpg", "55% 50%", 937),
  elder: photo("marigold-garlands.jpg", "50% 45%"),
  album: [photo("palace-night.webp", "50% 42%"), photo("sheesh-mahal.jpg", "50% 100%"), photo("marigold-garlands.jpg", "50% 45%")],
  story: [photo("kathputli.jpg", "50% 30%"), photo("sheesh-mahal.jpg", "50% 100%"), photo("palace-night.webp", "50% 42%"), photo("gate-rose.webp", "50% 40%")],
  invocation: photo("gate-rose.webp", "50% 40%"),
  blessing: photo("diyas.jpg", "55% 50%", 937),
  /** Fallbacks for functions without their own photo. */
  events: {} as Record<string, ImageAsset>,
  end: photo("palace-night.webp", "50% 42%"),
};

export const CARD_THEME: CardTheme = {
  bg: "#170a0d",
  ink: "#f3e9d8",
  ink2: "#d2c0a2",
  accent: "#cda453",
  display: "--font-cormorant",
  hand: "--font-kalam",
  local: "--font-tiro",
  photo: "/photos/palace-night.webp",
};

/** The card's top line: the invocation every patrika opens with. */
export const CARD_TOP = "॥ शुभ विवाह ॥";
