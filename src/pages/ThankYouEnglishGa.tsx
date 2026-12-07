import { ThankYouView } from "@/components/en-ga/ThankYouView";
import { useDocumentHead } from "@/utils/head";

export function ThankYouEnglishGa() {
  useDocumentHead({
    title: "Registration Successful | Stock Market Masterclass",
    description: "Your registration is complete. Join the WhatsApp group for updates and bonuses.",
  });

  return <ThankYouView />;
}

export default ThankYouEnglishGa;
