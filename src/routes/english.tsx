import { createFileRoute } from "@tanstack/react-router";

import {
  CourseLandingPage,
  createCourseHead,
  type CourseLandingContent,
} from "@/components/course-landing-page";

const englishPageContent: CourseLandingContent = {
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
      "This masterclass is intended for educational purposes. Stock market investments are subject to market risks. Investment returns are not guaranteed.",
    ctaLabel: "REGISTER NOW FOR FREE",
    copyright: "© GKCS 2026. All Rights Reserved.",
  },
};

export const Route = createFileRoute("/english")({
  head: () =>
    createCourseHead({
      title: "Stock Market Masterclass",
      description:
        "Learn how to identify strong businesses, evaluate stocks and make more informed investment decisions.",
    }),
  component: EnglishPage,
});

function EnglishPage() {
  return <CourseLandingPage content={englishPageContent} />;
}
