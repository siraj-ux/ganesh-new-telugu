import { createFileRoute } from "@tanstack/react-router";

import {
  CourseLandingPage,
  createCourseHead,
  type CourseLandingContent,
} from "@/components/course-landing-page";

const teluguPageContent: CourseLandingContent = {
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
    ctaMessage:
      "One Registration. One Live Masterclass. Five Exciting Freebies. All for FREE!",
    items: [
      {
        badge: "🎁 FREEBIE 01",
        title: "Blueprint of Your Financial Statement",
        description:
          "మీ ఆదాయం, ఖర్చులు, ఆస్తులు మరియు అప్పులను అర్థం చేసుకోవడానికి ఉపయోగపడే ఫైనాన్షియల్ బ్లూప్రింట్.",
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
    ctaMessage:
      "ప్రతి బ్యాచ్‌కు కేవలం 50 మంది మాత్రమే. ముందుగా నమోదు చేసుకున్న వారికి ప్రాధాన్యం.",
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
        paragraphs: [
          "This masterclass has been designed with busy working professionals in mind.",
        ],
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

export const Route = createFileRoute("/")({
  head: () =>
    createCourseHead({
      title: "Stock Market Webinar Telugu",
      description:
        "మంచి కంపెనీలను గుర్తించడం, స్టాక్స్‌ను విశ్లేషించడం మరియు అవగాహనతో పెట్టుబడి నిర్ణయాలు తీసుకోవడం నేర్చుకోండి.",
    }),
  component: Index,
});

function Index() {
  return <CourseLandingPage content={teluguPageContent} />;
}
