import type { ImageAsset, WeddingConfig } from "@/engine/types";

/*
 * Design 1 sample: a North Indian Hindu wedding in Udaipur.
 * Fictional couple and families; photographs from Unsplash (see CREDITS.md).
 * Hindi text needs a native-speaker proofread before this layout is sold to a client.
 */

const P = (src: string, en: string, hi: string, focus = "50% 30%", landscape = false): ImageAsset => ({
  src: `/photos/${src}`,
  alt: { en, hi },
  width: 1600,
  height: landscape ? 1067 : 2399,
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

  portraits: [
    {
      role: { en: "The bride", hi: "वधू" },
      name: { en: "Ishita", hi: "इशिता" },
      line: { en: "Architect in Bengaluru, born and raised in Jaipur.", hi: "बेंगलुरु में आर्किटेक्ट, जयपुर में जन्मी और पली-बढ़ीं।" },
      image: P("bride-portrait.jpg", "Ishita in her bridal lehenga", "विवाह के लहंगे में इशिता", "50% 24%"),
    },
    {
      role: { en: "The groom", hi: "वर" },
      name: { en: "Aditya", hi: "आदित्य" },
      line: { en: "Investment analyst in Mumbai, born and raised in Udaipur.", hi: "मुंबई में इन्वेस्टमेंट एनालिस्ट, उदयपुर में जन्मे और पले-बढ़े।" },
      image: P("groom-portrait.jpg", "Aditya in his sherwani and safa", "शेरवानी और साफ़े में आदित्य", "62% 26%"),
    },
  ],
  milestones: [
    { year: "2019", text: { en: "Met at a friend’s sangeet in Jaipur.", hi: "जयपुर में एक दोस्त के संगीत में मुलाक़ात।" } },
    { year: "2021", text: { en: "Mumbai and Bengaluru, and a lot of weekend flights.", hi: "मुंबई और बेंगलुरु, और ढेरों वीकेंड फ़्लाइट्स।" } },
    { year: "2025", text: { en: "He proposed at Ambrai Ghat while both families watched from the terrace.", hi: "अंबराई घाट पर प्रस्ताव, छत से दोनों परिवार देख रहे थे।" } },
    { year: "{wedding}", text: { en: "We get married in Udaipur, and we want you there.", hi: "उदयपुर में हमारा विवाह, और आपकी उपस्थिति के बिना यह अधूरा है।" } },
  ],

  vows: [
    { title: { en: "Nourishment", hi: "पहला फेरा, अन्न" }, text: { en: "We will nourish each other and our home.", hi: "हम एक-दूसरे और अपने घर का पोषण करेंगे।" } },
    { title: { en: "Strength", hi: "दूसरा फेरा, शक्ति" }, text: { en: "We will grow strong together in body, mind and spirit.", hi: "हम तन, मन और आत्मा से साथ-साथ सशक्त होंगे।" } },
    { title: { en: "Prosperity", hi: "तीसरा फेरा, समृद्धि" }, text: { en: "We will build our prosperity with honesty.", hi: "हम ईमानदारी से अपनी समृद्धि बनाएँगे।" } },
    { title: { en: "Family", hi: "चौथा फेरा, परिवार" }, text: { en: "We will honour both our families and fill our home with joy.", hi: "हम दोनों परिवारों का सम्मान करेंगे और घर को खुशियों से भर देंगे।" } },
    { title: { en: "Care", hi: "पाँचवाँ फेरा, करुणा" }, text: { en: "We will cherish every life we are blessed with.", hi: "हम हर उस जीवन को संजोएँगे जो हमें आशीर्वाद में मिलेगा।" } },
    { title: { en: "Seasons", hi: "छठा फेरा, ऋतुएँ" }, text: { en: "We will stand together through every season of life.", hi: "हम जीवन की हर ऋतु में साथ खड़े रहेंगे।" } },
    { title: { en: "Friendship", hi: "सातवाँ फेरा, मित्रता" }, text: { en: "We will be friends for life, bound for seven lifetimes.", hi: "हम सदा मित्र रहेंगे, सात जन्मों के बंधन में।" } },
  ],
  signatureImage: P("forehead-touch.jpg", "", "", "50% 30%"),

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
      image: P("mehendi-laughter.jpg", "Laughter and mehendi", "मेहंदी की रस्म और हँसी", "50% 35%"),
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
      image: P("couple-lights.jpg", "The couple under the string lights", "रोशनी के नीचे नवदंपति", "50% 40%", true),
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
      image: P("varmala.jpg", "The varmala", "वरमाला", "50% 35%", true),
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
      image: P("venue-evening.jpg", "The reception venue lit for the evening", "शाम के लिए सजा स्वागत स्थल", "50% 55%", true),
    },
  ],

  gallery: [
    P("couple-palace-arches.jpg", "Aditya and Ishita under the palace arches", "महल के मेहराबों के नीचे आदित्य और इशिता", "50% 35%"),
    P("forehead-touch.jpg", "A quiet moment before the pheras", "फेरों से पहले एक शांत पल", "50% 30%"),
    P("bride-closeup.jpg", "Ishita in her wedding jewellery", "विवाह के गहनों में इशिता", "50% 30%"),
    P("couple-close.jpg", "Ishita and Aditya on the wedding day", "विवाह के दिन इशिता और आदित्य", "50% 25%"),
    P("bride-window-light.jpg", "Ishita by the window", "खिड़की के पास इशिता", "50% 30%"),
    P("couple-hall.jpg", "The couple in the darbar hall", "दरबार हॉल में नवदंपति", "50% 40%"),
    P("bride-reading.jpg", "Ishita on the wedding morning", "विवाह की सुबह इशिता", "50% 30%"),
  ],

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
