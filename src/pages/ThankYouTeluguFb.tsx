import { ThankYouView } from "@/components/tel-fb/ThankYouView";
import { useDocumentHead } from "@/utils/head";

export function ThankYouTeluguFb() {
  useDocumentHead({
    title: "Registration Successful | Stock Market Webinar Telugu",
    description: "Your registration is complete. Join the WhatsApp group for updates and bonuses.",
  });

  return <ThankYouView />;
}

export default ThankYouTeluguFb;
