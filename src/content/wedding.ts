import type { ImageAsset, WeddingConfig } from "@/engine/types";

/*
 * Design 1 sample: a North Indian Hindu wedding in Udaipur.
 * Fictional couple and families; photographs from Unsplash (see CREDITS.md).
 * The photos show places and ritual objects only: no posed couple shots on a sample.
 * Hindi text needs a native-speaker proofread before this layout is sold to a client.
 */

const P = (src: string, en: string, hi: string, focus = "50% 50%", height = 1067): ImageAsset => ({
  src: `/photos/${src}`,
  alt: { en, hi },
  width: 1600,
  height,
  focus,
});

const VENUE_MAPS = "https://www.google.com/maps/search/?api=1&query=Lake+Pichola+Udaipur";
const ADDRESS = { en: "Near Lake Pichola, Udaipur, Rajasthan", hi: "पिछोला झील के पास, उदयपुर, राजस्थान" };

export const wedding: WeddingConfig = {
  id: "aditya-weds-ishita",
  sample: true,
  languages: ["en", "hi"],
  timeZone: "Asia/Kolkata",
  utcOffset: "+05:30",
  tzLabel: "IST",
  weddingDate: "2027-02-10",

  couple: {
    a: { short: { en: "Aditya", hi: "आदित्य" }, full: { en: "Chi. Aditya Singh Rathore", hi: "चि. आदित्य सिंह राठौड़" } },
    b: { short: { en: "Ishita", hi: "इशिता" }, full: { en: "Ishita Agarwal", hi: "सौ.कां. इशिता अग्रवाल" } },
    hashtag: "#AdityaWedsIshita",
  },

  invocation: {
    line: "॥ श्री गणेशाय नमः ॥",
    sub: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
  },

  heroImage: {
    src: "/photos/palace-night.webp",
    alt: { en: "City Palace, Udaipur, lit up at night over Lake Pichola", hi: "रात में रोशन उदयपुर का सिटी पैलेस, पिछोला झील पर" },
    width: 1600,
    height: 1067,
    focus: "50% 42%",
  },
  preludeClip: { src: "/clips/diyas.mp4", poster: "/clips/diyas.webp", focus: "50% 50%" },
  city: { en: "Udaipur, Rajasthan", hi: "उदयपुर, राजस्थान" },

  invitation: {
    en: "With the blessings of our elders, the Rathore and Agarwal families invite you to the wedding of their children.",
    hi: "बड़ों के आशीर्वाद से, राठौड़ एवं अग्रवाल परिवार आपको अपने बच्चों के शुभ विवाह में सादर आमंत्रित करते हैं।",
  },
  blessings: {
    en: "With the blessings of Smt. Shanti Devi and Late Shri Prithvi Singh Rathore, and Smt. Kamla Devi and Shri Mohan Lal Agarwal",
    hi: "श्रीमती शांति देवी एवं स्व. श्री पृथ्वी सिंह राठौड़ तथा श्रीमती कमला देवी एवं श्री मोहन लाल अग्रवाल के शुभाशीर्वाद से",
  },
  families: [
    {
      label: { en: "The groom’s family", hi: "वर पक्ष" },
      parents: { en: "Smt. Kavita and Shri Vikram Singh Rathore", hi: "श्रीमती कविता एवं श्री विक्रम सिंह राठौड़" },
      child: { en: "Chi. Aditya Singh Rathore", hi: "चि. आदित्य सिंह राठौड़" },
    },
    {
      label: { en: "The bride’s family", hi: "वधू पक्ष" },
      parents: { en: "Smt. Sunita and Shri Rajesh Agarwal", hi: "श्रीमती सुनीता एवं श्री राजेश अग्रवाल" },
      child: { en: "Ishita Agarwal", hi: "सौ.कां. इशिता अग्रवाल" },
    },
  ],
  hosts: {
    label: { en: "Eagerly awaiting you", hi: "दर्शनाभिलाषी" },
    names: {
      en: "All members of the Rathore and Agarwal families, with relatives and friends",
      hi: "समस्त राठौड़ एवं अग्रवाल परिवार, सगे-संबंधी एवं मित्रगण",
    },
  },
  kidsLine: {
    en: "“Mere chacha ki shaadi mein zaroor aana!” from little Aarav and Pihu",
    hi: "बाल मनुहार: “मेरे चाचा की शादी में ज़रूर आना!” आरव एवं पीहू",
  },

  portraits: [],
  milestones: [],

  vows: [
    { title: { en: "Nourishment", hi: "पहला फेरा, अन्न" }, text: { en: "We will nourish each other and our home.", hi: "हम एक-दूसरे और अपने घर का पोषण करेंगे।" } },
    { title: { en: "Strength", hi: "दूसरा फेरा, शक्ति" }, text: { en: "We will grow strong together in body, mind and spirit.", hi: "हम तन, मन और आत्मा से साथ-साथ सशक्त होंगे।" } },
    { title: { en: "Prosperity", hi: "तीसरा फेरा, समृद्धि" }, text: { en: "We will build our prosperity with honesty.", hi: "हम ईमानदारी से अपनी समृद्धि बनाएँगे।" } },
    { title: { en: "Family", hi: "चौथा फेरा, परिवार" }, text: { en: "We will honour both our families and fill our home with joy.", hi: "हम दोनों परिवारों का सम्मान करेंगे और घर को खुशियों से भर देंगे।" } },
    { title: { en: "Care", hi: "पाँचवाँ फेरा, करुणा" }, text: { en: "We will cherish every life we are blessed with.", hi: "हम हर उस जीवन को संजोएँगे जो हमें आशीर्वाद में मिलेगा।" } },
    { title: { en: "Seasons", hi: "छठा फेरा, ऋतुएँ" }, text: { en: "We will stand together through every season of life.", hi: "हम जीवन की हर ऋतु में साथ खड़े रहेंगे।" } },
    { title: { en: "Friendship", hi: "सातवाँ फेरा, मित्रता" }, text: { en: "We will be friends for life, bound for seven lifetimes.", hi: "हम सदा मित्र रहेंगे, सात जन्मों के बंधन में।" } },
  ],
  signatureImage: P("diyas.jpg", "", "", "55% 50%", 937),

  events: [
    {
      id: "haldi",
      name: { en: "Haldi", hi: "हल्दी" },
      dayOffset: -2,
      start: "11:00",
      end: "13:30",
      venue: { name: { en: "The Courtyard, Amrit Vilas", hi: "आँगन, अमृत विलास" }, address: ADDRESS, mapsUrl: VENUE_MAPS },
      dressCode: { en: "Shades of yellow", hi: "पीले रंग के परिधान" },
      swatch: "#E3B23C",
      icon: "haldi",
      image: P("marigold-garlands.jpg", "Marigold and jasmine garlands", "गेंदे और मोगरे की लड़ियाँ", "50% 45%"),
      what: {
        en: "The morning before the wedding, family smear turmeric paste on the bride and groom for blessing, health and the famous haldi glow. Expect songs, marigolds and a lot of laughter.",
        hi: "विवाह से पहले की सुबह, परिवारजन वर और वधू को हल्दी लगाते हैं, आशीर्वाद, सेहत और निखार के लिए। गीत, गेंदे के फूल और ढेर सारी हँसी।",
      },
      yourPart: {
        en: "Wear yellow you don’t mind staining. You will be invited to put haldi on the groom too.",
        hi: "ऐसे पीले कपड़े पहनें जिन पर दाग़ लगने से आपको फ़र्क़ न पड़े। आप भी दूल्हे को हल्दी लगाएँगे।",
      },
    },
    {
      id: "mehendi",
      name: { en: "Mehendi", hi: "मेहंदी" },
      dayOffset: -2,
      start: "16:00",
      end: "20:00",
      venue: { name: { en: "Rose Garden, Amrit Vilas", hi: "गुलाब बाग़, अमृत विलास" }, address: ADDRESS, mapsUrl: VENUE_MAPS },
      dressCode: { en: "Greens and florals", hi: "हरे और फूलों वाले परिधान" },
      swatch: "#5F7F4A",
      icon: "mehendi",
      image: P("henna.jpg", "Mehendi being drawn on a hand with a henna cone", "हाथों पर रची जाती मेहंदी", "50% 62%"),
      what: {
        en: "Henna is drawn on the bride’s hands and feet while the family sings. Tradition says the darker the colour, the deeper the love, and the groom’s initials hide somewhere in the design.",
        hi: "परिवार के गीतों के बीच दुल्हन के हाथों और पैरों पर मेहंदी रची जाती है। कहते हैं जितना गहरा रंग, उतना गहरा प्यार, और डिज़ाइन में कहीं दूल्हे का नाम छिपा होता है।",
      },
      yourPart: {
        en: "Mehendi artists are here for every guest. Come early if you want yours done, and help the groom find his initials.",
        hi: "हर मेहमान के लिए मेहंदी कलाकार मौजूद हैं। अपनी मेहंदी लगवानी हो तो जल्दी आएँ, और दूल्हे को अपना नाम ढूँढने में मदद करें।",
      },
    },
    {
      id: "sangeet",
      name: { en: "Sangeet", hi: "संगीत" },
      dayOffset: -1,
      start: "20:00",
      end: "00:30",
      venue: { name: { en: "Darbar Hall, Amrit Vilas", hi: "दरबार हॉल, अमृत विलास" }, address: ADDRESS, mapsUrl: VENUE_MAPS },
      dressCode: { en: "Indo-western", hi: "इंडो-वेस्टर्न" },
      swatch: "#8E3B5E",
      icon: "sangeet",
      image: P("kathputli.jpg", "Rajasthani kathputli puppets", "राजस्थानी कठपुतलियाँ", "50% 30%"),
      what: {
        en: "The two families meet on the dance floor. Cousins, parents and grandparents perform songs they have rehearsed for weeks, and the night ends with everyone dancing together.",
        hi: "दोनों परिवार नृत्य मंच पर मिलते हैं। भाई बहन, माता पिता और दादा दादी हफ़्तों से तैयार किए गीतों पर प्रस्तुति देते हैं, और रात सबके साथ नाचने पर ख़त्म होती है।",
      },
      yourPart: {
        en: "Bring your dancing shoes. If you would like to perform, message the family a week before.",
        hi: "नाचने के लिए तैयार होकर आएँ। प्रस्तुति देनी हो तो एक हफ़्ता पहले परिवार को संदेश भेजें।",
      },
      clip: { src: "/clips/sparklers.mp4", poster: "/clips/sparklers.webp", focus: "50% 50%" },
    },
    {
      id: "vivah",
      name: { en: "Shubh Vivah", hi: "शुभ विवाह" },
      dayOffset: 0,
      start: "19:30",
      end: "01:00",
      highlight: { label: { en: "Phera muhurat", hi: "फेरों का शुभ मुहूर्त" }, time: "21:41" },
      venue: { name: { en: "Lakeside Lawns, Amrit Vilas", hi: "झील किनारे लॉन, अमृत विलास" }, address: ADDRESS, mapsUrl: VENUE_MAPS },
      dressCode: { en: "Traditional", hi: "पारंपरिक" },
      swatch: "#B3262E",
      icon: "wedding",
      note: { en: "Baraat welcome at 7:30 PM, dinner through the evening.", hi: "बारात स्वागत शाम 7:30 बजे, भोजन पूरी शाम।" },
      image: P("havan.jpg", "The sacred fire, lit for the pheras", "फेरों के लिए प्रज्वलित पवित्र अग्नि", "45% 50%"),
      what: {
        en: "The groom arrives with his baraat, the couple exchange garlands, and under the mandap they walk seven rounds of the sacred fire. With the seventh round they are married.",
        hi: "दूल्हा बारात के साथ आता है, वरमाला होती है, और मंडप में अग्नि के सात फेरे लिए जाते हैं। सातवें फेरे के साथ विवाह संपन्न होता है।",
      },
      yourPart: {
        en: "Dance in the baraat, then find a seat near the mandap before the pheras. Rose petals are handed out for the end.",
        hi: "बारात में नाचें, फिर फेरों से पहले मंडप के पास बैठ जाएँ। अंत में बरसाने के लिए गुलाब की पंखुड़ियाँ दी जाएँगी।",
      },
      clip: { src: "/clips/fire.mp4", poster: "/clips/fire.webp", focus: "50% 50%" },
      signature: true,
      steps: [
        { name: { en: "Baraat", hi: "बारात" }, time: "19:30", what: { en: "The groom rides in on a horse with the band and his family dancing ahead.", hi: "दूल्हा घोड़ी पर, आगे बैंड और नाचते परिजन।" } },
        { name: { en: "Varmala", hi: "वरमाला" }, time: "20:30", what: { en: "Bride and groom exchange flower garlands.", hi: "वर और वधू एक दूसरे को फूलों की माला पहनाते हैं।" } },
        { name: { en: "Kanyadaan", hi: "कन्यादान" }, time: "21:15", what: { en: "The bride’s parents place her hand in the groom’s.", hi: "वधू के माता पिता उसका हाथ वर के हाथ में देते हैं।" } },
        { name: { en: "Saat Phere", hi: "सात फेरे" }, time: "21:41", what: { en: "Seven rounds of the fire, one promise with each.", hi: "अग्नि के सात फेरे, हर फेरे के साथ एक वचन।" } },
        { name: { en: "Sindoor and Mangalsutra", hi: "सिंदूर और मंगलसूत्र" }, what: { en: "The groom fills the parting of her hair with sindoor and ties the mangalsutra.", hi: "वर वधू की माँग में सिंदूर भरता है और मंगलसूत्र पहनाता है।" } },
        { name: { en: "Vidaai", hi: "विदाई" }, what: { en: "Near dawn the bride says goodbye to her family, throwing rice back over her shoulder.", hi: "भोर के पास वधू अपने परिवार से विदा लेती है, पीछे की ओर चावल फेंकते हुए।" } },
      ],
    },
    {
      id: "reception",
      name: { en: "Reception", hi: "स्वागत समारोह" },
      dayOffset: 1,
      start: "20:00",
      end: "23:30",
      venue: { name: { en: "Sheesh Mahal, Amrit Vilas", hi: "शीश महल, अमृत विलास" }, address: ADDRESS, mapsUrl: VENUE_MAPS },
      dressCode: { en: "Royal formal", hi: "शाही औपचारिक" },
      swatch: "#CDA453",
      icon: "reception",
      image: P("sheesh-mahal.jpg", "Mirror-work ceiling and cusped arches of a palace hall", "शीशे की नक्काशी वाली छत और मेहराबें", "50% 100%"),
      what: {
        en: "The first evening of the couple as husband and wife: dinner, music and blessings in the mirrored hall of Sheesh Mahal.",
        hi: "पति पत्नी के रूप में दंपति की पहली शाम: शीश महल में भोजन, संगीत और आशीर्वाद।",
      },
      yourPart: {
        en: "Come say hello to the newlyweds on stage, and stay for the fireworks over the lake at 10 PM.",
        hi: "मंच पर नवदंपति से मिलें, और रात 10 बजे झील पर आतिशबाज़ी देखने ज़रूर रुकें।",
      },
      clip: { src: "/clips/fireworks.mp4", poster: "/clips/fireworks.webp", focus: "50% 50%" },
    },
  ],

  // Experience first: no photo collage. Photos live in the gate, hero, Saat Phere backdrop and event cards only.
  gallery: [],

  info: [
    {
      icon: "plane",
      title: { en: "Getting there", hi: "कैसे पहुँचें" },
      body: {
        en: "Maharana Pratap Airport (UDR) is about 25 km from the venue. Send us your flight details and we will send a car.",
        hi: "महाराणा प्रताप हवाई अड्डा (UDR) स्थल से लगभग 25 किमी दूर है। अपनी उड़ान की जानकारी भेजें, हम गाड़ी भेज देंगे।",
      },
    },
    {
      icon: "hotel",
      title: { en: "Where to stay", hi: "ठहरने की व्यवस्था" },
      body: {
        en: "Rooms are reserved for our guests at Amrit Vilas and two lake-view hotels nearby. Tell us your dates and we will confirm.",
        hi: "अमृत विलास और पास के दो झील किनारे होटलों में मेहमानों के लिए कमरे आरक्षित हैं। अपनी तिथियाँ बताएँ, हम पुष्टि कर देंगे।",
      },
    },
    {
      icon: "weather",
      title: { en: "Weather", hi: "मौसम" },
      body: {
        en: "February days are around 25°C and nights drop to about 10°C. Bring a shawl for the evening functions.",
        hi: "फ़रवरी में दिन लगभग 25°C और रातें 10°C के आसपास रहती हैं। शाम के कार्यक्रमों के लिए शॉल साथ रखें।",
      },
    },
    {
      icon: "gift",
      title: { en: "Gifts", hi: "उपहार" },
      body: { en: "Your blessings are the only gift we ask for.", hi: "आपका आशीर्वाद ही हमारा उपहार है।" },
    },
  ],

  rsvp: { enabled: true, deadlineDaysBefore: 21, maxGuests: 8 },
  closing: { en: "We await your gracious presence", hi: "आपकी गरिमामयी उपस्थिति प्रार्थनीय है" },
  signOff: { en: "With love, the Rathore and Agarwal families", hi: "सस्नेह, राठौड़ एवं अग्रवाल परिवार" },
};
