import type { ThankYouCopy } from "@/components/webinar/ThankYouSection";
import { PAGE_CODE_GA } from "@/config/funnel";

export const COUNTDOWN_DURATION_SECONDS = 5 * 60;

export const ATTENDEE_VIDEOS = ["lvwj4uiTD1E", "PBEcSJtt_gg", "L2YlJUvpXQQ", "8Z1fY36IkAg"];

export interface CourseLandingContent {
  tracking?: {
    pageName: string;
    productKey: "telugu" | "english";
  };
  topBanner: {
    badge: string;
    text: string;
  };
  hero: {
    audienceAlert: string;
    audienceAlertTag: string;
    headlineLead: string;
    headlineHighlight: string;
    subtitle: string;
    videoId: string;
    videoStartSeconds?: number | undefined;
    countdownLabel: string;
    scheduleLine: string;
    formatLine: string;
    registrationIntro: string;
    registrationHeading: string;
    registrationScarcity: string;
    registrationFee: string;
    submitLabel: string;
    whatsappNote: string;
  };
  highlights: {
    heading: string;
    lead?: string | undefined;
    points: string[];
    ctaLabel: string;
  };
  freebies: {
    heading: string;
    subheading: string;
    lead: string;
    ctaLabel: string;
    ctaMessage: string;
    items: Array<{
      badge: string;
      title: string;
      description: string;
    }>;
  };
  attendees: {
    heading: string;
    lead?: string | undefined;
    ctaLabel: string;
    ctaMessage: string;
  };
  process: {
    heading: string;
    steps: Array<{
      step: string;
      text: string;
    }>;
    ctaLabel: string;
  };
  strategy: {
    heading: string;
    ctaLabel: string;
  };
  questionBandText?: string | undefined;
  mentor: {
    label: string;
    name: string;
    role: string;
    paragraphs: string[];
    signoff: string;
    booksKicker: string;
    booksIntro: string;
  };
  offer: {
    kicker: string;
    heading: string;
    line: string;
    meta: string;
    ctaLabel: string;
  };
  faq: {
    heading: string;
    supportText: string;
    ctaLabel: string;
    items: Array<{
      question: string;
      paragraphs: string[];
      note?: string | undefined;
    }>;
  };
  footer: {
    disclaimer: string;
    ctaLabel: string;
    copyright: string;
  };
}

export const teluguPageContent: CourseLandingContent = {
  tracking: {
    pageName: PAGE_CODE_GA,
    productKey: "telugu",
  },
  topBanner: {
    badge: "December Special Offer 🎁",
    text: "Free Live Stock Market Masterclass + 5 Special Festive Gifts",
  },
  hero: {
    audienceAlert:
      "🔺 Attention: Working Professionals, Retirees, Business Owners and Stock Market Enthusiasts!",
    audienceAlertTag: "(Not for Students)",
    headlineLead: "స్టాక్స్ కొనడం మాత్రమే కాదు...",
    headlineHighlight: "ఏ స్టాక్స్‌లో ఎందుకు పెట్టుబడి పెట్టాలో తెలుసుకోండి!",
    subtitle:
      "Learn how to identify strong businesses, evaluate stocks and make more informed investment decisions.",
    videoId: "ew7WqEDmF7E",
    countdownLabel: "ఉచిత రిజిస్ట్రేషన్ ముగియడానికి మిగిలిన సమయం",
    scheduleLine: "తేదీ: డిసెంబర్ 3, గురువారం | సమయం: సాయంత్రం 7:00 గంటలకు",
    formatLine: "భాష: తెలుగు | లైవ్ ఆన్‌లైన్ మాస్టర్‌క్లాస్",
    registrationIntro: "I'm Opening Free Registrations for a Few Hours Only!",
    registrationHeading: "Register Now",
    registrationScarcity:
      "To keep the learning experience focused, each batch is limited to 50 participants. Registrations are strictly on a first-come, first-served basis.",
    registrationFee: "Registration Fee: FREE",
    submitLabel: "SIGN UP FOR FREE NOW",
    whatsappNote:
      "🎁 Join our WhatsApp group to claim your 5 festive freebies and receive masterclass updates.",
  },
  highlights: {
    heading: "Here's What You'll Learn in This Masterclass",
    points: [
      "ఫండమెంటల్‌గా బలమైన కంపెనీలను ఎలా గుర్తించాలి?",
      "స్టాక్ కొనడానికి ముందు ఏ అంశాలను పరిశీలించాలి?",
      "కంపెనీ ఆర్థిక పనితీరును ఎలా అర్థం చేసుకోవాలి?",
      "స్టాక్స్ ఎంచుకునేటప్పుడు ఇన్వెస్టర్లు చేసే సాధారణ తప్పులు ఏమిటి?",
      "మీ ఇన్వెస్ట్‌మెంట్ పోర్ట్‌ఫోలియోను ఒక ప్రణాళికతో ఎలా నిర్మించుకోవాలి?",
    ],
    ctaLabel: "REGISTER NOW FOR FREE",
  },
  freebies: {
    heading: "What's December Without a Little Giveaway? 🎁",
    subheading: "5 Festive Freebies. Just for Our Masterclass Participants!",
    lead: "I'm making this December masterclass a little more special. Along with your live learning experience, I'm giving away five educational resources to help you continue learning beyond the session.",
    ctaLabel: "REGISTER NOW & CLAIM YOUR FREEBIES",
    ctaMessage: "One Registration. One Live Masterclass. Five Exciting Freebies. All for FREE!",
    items: [
      {
        badge: "🎁 FREEBIE 01",
        title: "Blueprint of Your Financial Statement",
        description: "మీ ఆదాయం, ఖర్చులు, ఆస్తులు మరియు అప్పులను అర్థం చేసుకోవడానికి ఉపయోగపడే ఫైనాన్షియల్ బ్లూప్రింట్.",
      },
      {
        badge: "🎁 FREEBIE 02",
        title: "Practice Worksheets Along With Exclusive Mindmaps",
        description:
          "ఫైనాన్స్ మరియు ఇన్వెస్ట్‌మెంట్ కాన్సెప్ట్‌లను సులభంగా అర్థం చేసుకోవడానికి ప్రాక్టికల్ వర్క్‌షీట్స్ మరియు ప్రత్యేక మైండ్‌మ్యాప్స్.",
      },
      {
        badge: "🎁 FREEBIE 03",
        title: "Gamifying the Whole Experience of Money",
        description:
          "డబ్బు నిర్వహణ మరియు ఫైనాన్షియల్ ప్లానింగ్‌ను ఆసక్తికరంగా, సులభంగా నేర్చుకోవడానికి ప్రత్యేకమైన లెర్నింగ్ రిసోర్స్.",
      },
      {
        badge: "🎁 FREEBIE 04",
        title: "Identifying Strength in Stocks",
        description:
          "స్టాక్స్‌ను విశ్లేషించేటప్పుడు పరిశీలించాల్సిన ముఖ్యమైన ఫైనాన్షియల్ ఇండికేటర్స్ మరియు ఫండమెంటల్స్‌ను అర్థం చేసుకోండి.",
      },
      {
        badge: "🎁 FREEBIE 05",
        title: "Financial Freedom Challenge Workbook",
        description:
          "మీ ఆర్థిక లక్ష్యాలను అర్థం చేసుకోవడానికి, ఫైనాన్షియల్ ప్లానింగ్‌ను ఒక క్రమపద్ధతిలో ప్రారంభించడానికి ఉపయోగపడే ప్రాక్టికల్ వర్క్‌బుక్.",
      },
    ],
  },
  attendees: {
    heading: "మా వెబ్నార్‌లో పాల్గొన్న వారి అనుభవాలు",
    lead: "మా మాస్టర్‌క్లాస్‌లో పాల్గొన్న వారు తమ లెర్నింగ్ అనుభవాల గురించి ఏమి చెబుతున్నారో చూడండి.",
    ctaLabel: "REGISTER NOW FOR FREE",
    ctaMessage: "ప్రతి బ్యాచ్‌కు కేవలం 50 మంది మాత్రమే. ముందుగా నమోదు చేసుకున్న వారికి ప్రాధాన్యం.",
  },
  process: {
    heading: "How Does the FFC Masterclass Work?",
    steps: [
      {
        step: "STEP 01",
        text: "Register for the free live masterclass.",
      },
      {
        step: "STEP 02",
        text: "Join our WhatsApp group for session updates and access to your festive freebies.",
      },
      {
        step: "STEP 03",
        text: "Attend the live masterclass with Ganesh Komma.",
      },
      {
        step: "STEP 04",
        text: "Continue your financial learning journey using the educational resources provided.",
      },
    ],
    ctaLabel: "REGISTER NOW FOR FREE",
  },
  strategy: {
    heading: "How can this FFC workshop help you?",
    ctaLabel: "REGISTER NOW FOR FREE",
  },
  questionBandText: "ఇంకా ఆలోచిస్తున్నారా?",
  mentor: {
    label: "Meet Your Mentor",
    name: "GANESH KOMMA",
    role: "Finance & Stock Investment Coach | Amazon Bestselling Author",
    paragraphs: [
      "With over 15 years of experience in finance and investment banking, I've helped more than 1.2 lakh individuals understand stock investing, financial planning and long-term investment strategies.",
      "I'm the author of two Amazon #1 bestselling books on financial planning and wealth creation.",
      "My mission is to help 10,00,000 working professionals develop a better understanding of money, investing and financial planning through practical frameworks and structured learning.",
      "I believe informed financial decisions begin with the right knowledge, not luck.",
      "Let's make understanding the stock market simpler.",
    ],
    signoff: "Learn. Analyse. Make Informed Decisions.",
    booksKicker: "#No 1 Amazon Best Selling Author",
    booksIntro: "I'm sure you'll have no problem getting value from me.",
  },
  offer: {
    kicker: "Live Learning. Practical Frameworks. Real-World Financial Concepts.",
    heading: "Free Registrations Are Open for a Few Hours Only!",
    line: "I'm keeping registrations open for a limited period for today's live masterclass. With only 50 participants per batch, registrations will close once the batch is full or the registration window ends.",
    meta: "Live Telugu Stock Market Masterclass · Registration: FREE · 🎁 Includes 5 Festive Freebies · 3rd December | Thursday | 7:00 PM IST",
    ctaLabel: "RESERVE YOUR FREE SEAT NOW",
  },
  faq: {
    heading: "Have Questions? We Have Answers.",
    supportText: "For additional questions, contact our support team at connect@ganeshkomma.com.",
    ctaLabel: "REGISTER NOW FOR FREE",
    items: [
      {
        question: "When does the masterclass begin?",
        paragraphs: ["The masterclass begins on 3rd December, Thursday, at 7:00 PM IST."],
      },
      {
        question: "Is this a live workshop or a pre-recorded workshop?",
        paragraphs: ["This is a live online workshop."],
      },
      {
        question: "Is this workshop suitable for beginners?",
        paragraphs: [
          "Absolutely! This workshop is designed for beginners as well as individuals who already have an interest in finance and stock market investing.",
        ],
        note: "You don't need prior financial knowledge to attend.",
      },
      {
        question: "I have a full-time job. Will recordings be available?",
        paragraphs: ["This masterclass has been designed with busy working professionals in mind."],
        note: "The session is scheduled after regular working hours. Please note that recordings of the live session will not be available.",
      },
      {
        question: "Will I get lifetime access to the videos?",
        paragraphs: [
          "This is a live workshop, not a recorded online course. Lifetime access to session videos is not included.",
        ],
      },
      {
        question: "How do I receive my five festive freebies?",
        paragraphs: [
          "Register for the masterclass and join our WhatsApp group to receive instructions for accessing your complimentary learning resources.",
        ],
      },
      {
        question: "Is registration really free?",
        paragraphs: ["Yes. Registration for this live masterclass is completely free."],
      },
    ],
  },
  footer: {
    disclaimer:
      "గమనిక: ఈ మాస్టర్‌క్లాస్ విద్యాపరమైన అవగాహన కోసం మాత్రమే రూపొందించబడింది. స్టాక్ మార్కెట్ పెట్టుబడులు మార్కెట్ రిస్క్‌కు లోబడి ఉంటాయి. పెట్టుబడులపై రాబడికి ఎటువంటి హామీ లేదు.",
    ctaLabel: "REGISTER NOW FOR FREE",
    copyright: "© GKCS 2026. All Rights Reserved.",
  },
};

export const englishPageContent: CourseLandingContent = {
  tracking: {
    pageName: PAGE_CODE_GA,
    productKey: "english",
  },
  topBanner: {
    badge: "DECEMBER SPECIAL 🎁",
    text: "FREE LIVE MASTERCLASS + 5 FESTIVE FREEBIES",
  },
  hero: {
    audienceAlert:
      "🔺 Attention: Working Professionals, Retirees, Business Owners and Stock Market Enthusiasts!",
    audienceAlertTag: "(Not for Students)",
    headlineLead: "Don't Just Buy Stocks.",
    headlineHighlight: "Understand What You're Investing In.",
    subtitle:
      "Learn how to identify strong businesses, evaluate stocks and make more informed investment decisions.",
    videoId: "eNUfnbzLr7M",
    videoStartSeconds: 4,
    countdownLabel: "FREE REGISTRATION CLOSES IN",
    scheduleLine: "Date: 3rd December, Thursday | Time: 7:00 PM IST",
    formatLine: "Language: Telugu | Format: Live Online Masterclass",
    registrationIntro: "I'm Opening Free Registrations for a Few Hours Only!",
    registrationHeading: "Register Now",
    registrationScarcity:
      "To keep the learning experience focused, each batch is limited to 50 participants. Registrations are strictly on a first-come, first-served basis.",
    registrationFee: "Registration Fee: FREE",
    submitLabel: "SIGN UP FOR FREE NOW",
    whatsappNote:
      "🎁 Join our WhatsApp group to claim your 5 festive freebies and receive masterclass updates.",
  },
  highlights: {
    heading: "Here's What You'll Learn in This Masterclass",
    lead: "Learn the fundamentals behind stock selection, financial planning and investment analysis.",
    points: [
      "How to identify fundamentally strong businesses.",
      "What to look for before investing in a stock.",
      "How to understand a company's financial performance.",
      "Common mistakes investors make while selecting stocks.",
      "How to approach portfolio planning with a structured framework.",
    ],
    ctaLabel: "REGISTER NOW FOR FREE",
  },
  freebies: {
    heading: "What's December Without a Little Giveaway? 🎁",
    subheading: "5 Festive Freebies. Just for Our Masterclass Participants!",
    lead: "I'm making this December masterclass a little more special. Along with your live learning experience, I'm giving away five educational resources to help you continue learning beyond the session.",
    ctaLabel: "REGISTER NOW & CLAIM YOUR FREEBIES",
    ctaMessage:
      "One Registration. One Live Masterclass. Five Exciting Freebies. And you don't have to pay anything to register! Available with registration for this December masterclass.",
    items: [
      {
        badge: "🎁 FREEBIE #1",
        title: "Blueprint of Your Financial Statement",
        description:
          "A structured blueprint to help you understand your income, expenses, assets and liabilities.",
      },
      {
        badge: "🎁 FREEBIE #2",
        title: "Practice Worksheets Along With Exclusive Mindmaps",
        description:
          "Simplify financial concepts with practical worksheets and easy-to-understand visual mindmaps.",
      },
      {
        badge: "🎁 FREEBIE #3",
        title: "Gamifying the Whole Experience of Money",
        description:
          "Make understanding money and financial planning a more interactive and engaging experience.",
      },
      {
        badge: "🎁 FREEBIE #4",
        title: "Identifying Strength in Stocks",
        description:
          "Understand the key indicators and fundamentals to consider when evaluating stocks.",
      },
      {
        badge: "🎁 FREEBIE #5",
        title: "Financial Freedom Challenge Workbook",
        description:
          "A practical workbook designed to help you understand your financial goals and organise your financial planning journey.",
      },
    ],
  },
  attendees: {
    heading: "Here's What Our Webinar Participants Have to Say!",
    ctaLabel: "REGISTER NOW FOR FREE",
    ctaMessage: "50 participants per batch. First-come, first-served registration.",
  },
  process: {
    heading: "How Does the FFC Webinar Work?",
    steps: [
      {
        step: "STEP 01",
        text: "Register for the free live masterclass.",
      },
      {
        step: "STEP 02",
        text: "Join our WhatsApp group for session updates and access to your festive freebies.",
      },
      {
        step: "STEP 03",
        text: "Attend the live masterclass with Ganesh Komma.",
      },
      {
        step: "STEP 04",
        text: "Continue your financial learning journey using the educational resources provided.",
      },
    ],
    ctaLabel: "REGISTER NOW FOR FREE",
  },
  strategy: {
    heading: "How can this FFC workshop help you?",
    ctaLabel: "REGISTER NOW FOR FREE",
  },
  mentor: {
    label: "Meet Your Mentor",
    name: "GANESH KOMMA",
    role: "Finance & Stock Investment Coach | Amazon Bestselling Author",
    paragraphs: [
      "With over 15 years of experience in finance and investment banking, I've helped more than 1.2 lakh individuals understand stock investing, financial planning and long-term investment strategies.",
      "I'm the author of two Amazon #1 bestselling books on financial planning and wealth creation.",
      "My mission is to help 10,00,000 working professionals develop a better understanding of money, investing and financial planning through practical frameworks and structured learning.",
      "I believe informed financial decisions begin with the right knowledge, not luck.",
      "Let's make understanding the stock market simpler.",
    ],
    signoff: "Learn. Analyse. Make Informed Decisions.",
    booksKicker: "#No 1 Amazon Best Selling Author",
    booksIntro: "I'm sure you'll have no problem getting value from me.",
  },
  offer: {
    kicker: "Live Learning. Practical Frameworks. Real-World Financial Concepts.",
    heading: "Free Registrations Are Open for a Few Hours Only!",
    line: "I'm keeping registrations open for a limited period for today's live masterclass. With only 50 participants per batch, registrations will close once the batch is full or the registration window ends.",
    meta: "Live Telugu Stock Market Masterclass · Registration: FREE · 🎁 Includes 5 Festive Freebies · 3rd December | Thursday | 7:00 PM IST",
    ctaLabel: "RESERVE YOUR FREE SEAT NOW",
  },
  faq: {
    heading: "Have Questions? We Have Answers.",
    supportText: "For additional questions, contact our support team at connect@ganeshkomma.com.",
    ctaLabel: "REGISTER NOW FOR FREE",
    items: [
      {
        question: "When does the masterclass begin?",
        paragraphs: ["The masterclass begins on 3rd December, Thursday, at 7:00 PM IST."],
      },
      {
        question: "Is this a live workshop or a pre-recorded workshop?",
        paragraphs: ["This is a live online workshop."],
      },
      {
        question: "Is this workshop suitable for beginners?",
        paragraphs: [
          "Absolutely! This workshop is designed for beginners as well as individuals who already have an interest in finance and stock market investing.",
        ],
        note: "You don't need prior financial knowledge to attend.",
      },
      {
        question: "I have a full-time job. Will recordings be available?",
        paragraphs: ["This masterclass has been designed with busy working professionals in mind."],
        note: "The session is scheduled after regular working hours. Please note that recordings of the live session will not be available.",
      },
      {
        question: "Will I get lifetime access to the videos?",
        paragraphs: [
          "This is a live workshop, not a recorded online course. Lifetime access to session videos is not included.",
        ],
      },
      {
        question: "How do I receive my five festive freebies?",
        paragraphs: [
          "Register for the masterclass and join our WhatsApp group to receive instructions for accessing your complimentary learning resources.",
        ],
      },
      {
        question: "Is registration really free?",
        paragraphs: ["Yes. Registration for this live masterclass is completely free."],
      },
    ],
  },
  footer: {
    disclaimer:
      "This masterclass is intended for educational purposes. Stock market investments are subject to market risks. Investment returns are not guaranteed.",
    ctaLabel: "REGISTER NOW FOR FREE",
    copyright: "© GKCS 2026. All Rights Reserved.",
  },
};

export const teluguThankYouCopy: ThankYouCopy = {
  step1Label: "Step 1: Registered",
  step2Label: "Step 2: Join WhatsApp",
  title: "Registration Successful",
  subtitle: "మీ రిజిస్ట్రేషన్ పూర్తయింది. తదుపరి అప్‌డేట్స్ కోసం దయచేసి WhatsApp గ్రూప్‌లో చేరండి.",
  infoTitle: "All important updates, reminders, and access links will be shared on WhatsApp.",
  infoDetail: "లైవ్ మాస్టర్‌క్లాస్ లింక్ మరియు 5 ఫెస్టివ్ ఫ్రీబీస్ కోసం WhatsApp గ్రూప్‌లో తప్పకుండా చేరండి.",
  badgeSession: "Live Session Link",
  badgeFreebies: "5 Festive Freebies",
  ctaLabel: "Join WhatsApp Group",
  loadingLabel: "Loading WhatsApp Link...",
  unavailableMessage:
    "WhatsApp link not available right now. Please refresh this page in a moment.",
  redirectCountdownPrefix: "Redirecting you to the WhatsApp group in",
  redirectOpeningLabel: "Opening WhatsApp group...",
  fallbackHint: "If the button doesn’t open, please check WhatsApp is installed on your device.",
};

export const englishThankYouCopy: ThankYouCopy = {
  step1Label: "Step 1: Registered",
  step2Label: "Step 2: Join WhatsApp",
  title: "Registration Successful",
  subtitle: "You’re all set. Please join WhatsApp for further updates.",
  infoTitle: "All important updates, reminders, and access links will be shared on WhatsApp.",
  infoDetail: "Please make sure to join the WhatsApp group to stay informed.",
  badgeSession: "Live Session Link",
  badgeFreebies: "5 Festive Freebies",
  ctaLabel: "Join WhatsApp Group",
  loadingLabel: "Loading WhatsApp Link...",
  unavailableMessage:
    "WhatsApp link not available right now. Please refresh this page in a moment.",
  redirectCountdownPrefix: "Redirecting you to the WhatsApp group in",
  redirectOpeningLabel: "Opening WhatsApp group...",
  fallbackHint: "If the button doesn’t open, please check WhatsApp is installed on your device.",
};
