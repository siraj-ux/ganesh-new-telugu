import type { ThankYouCopy } from "@/components/webinar/ThankYouSection";
import { ThankYouPage } from "@/pages/ThankYouPage";
import { useDocumentHead } from "@/utils/head";
import { TELUGU_GA_ORDER, TELUGU_GA_PRODUCT } from "@/utils/product-info";

const teluguThankYouCopy: ThankYouCopy = {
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

export function ThankYouTelugu() {
  useDocumentHead({
    title: "Registration Successful | Stock Market Webinar Telugu",
    description: "Your registration is complete. Join the WhatsApp group for updates and bonuses.",
  });

  return (
    <ThankYouPage copy={teluguThankYouCopy} order={TELUGU_GA_ORDER} product={TELUGU_GA_PRODUCT} />
  );
}

export default ThankYouTelugu;
