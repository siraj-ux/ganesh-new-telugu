import type { ThankYouCopy } from "@/components/webinar/ThankYouSection";
import { ThankYouPage } from "@/pages/ThankYouPage";
import { useDocumentHead } from "@/utils/head";
import { GA_ORDER, GA_PRODUCT } from "@/utils/product-info";

const englishThankYouCopy: ThankYouCopy = {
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

export function ThankYouEnglish() {
  useDocumentHead({
    title: "Registration Successful | Stock Market Masterclass",
    description: "Your registration is complete. Join the WhatsApp group for updates and bonuses.",
  });

  return <ThankYouPage copy={englishThankYouCopy} order={GA_ORDER} product={GA_PRODUCT} />;
}

export default ThankYouEnglish;
