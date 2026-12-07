import { teluguPageContent } from "@/config/course";
import { CourseLandingPage } from "@/pages/CourseLandingPage";
import { useDocumentHead } from "@/utils/head";

export function Index() {
  useDocumentHead({
    title: "Stock Market Webinar Telugu",
    description:
      "మంచి కంపెనీలను గుర్తించడం, స్టాక్స్‌ను విశ్లేషించడం మరియు అవగాహనతో పెట్టుబడి నిర్ణయాలు తీసుకోవడం నేర్చుకోండి.",
  });

  return <CourseLandingPage content={teluguPageContent} />;
}

export default Index;
