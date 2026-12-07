import { LandingSection } from "@/components/en-ga/LandingSection";
import { useDocumentHead } from "@/utils/head";

export function EnglishGa() {
  useDocumentHead({
    title: "Stock Market Masterclass",
    description:
      "Learn how to identify strong businesses, evaluate stocks and make more informed investment decisions.",
  });

  return <LandingSection />;
}

export default EnglishGa;
