import { englishPageContent } from "@/config/course";
import { CourseLandingPage } from "@/pages/CourseLandingPage";
import { useDocumentHead } from "@/utils/head";

export function English() {
  useDocumentHead({
    title: "Stock Market Masterclass",
    description:
      "Learn how to identify strong businesses, evaluate stocks and make more informed investment decisions.",
  });

  return <CourseLandingPage content={englishPageContent} />;
}

export default English;
