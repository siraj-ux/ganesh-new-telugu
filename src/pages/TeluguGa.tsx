import { LandingSection } from "@/components/tel-ga/LandingSection";
import { useDocumentHead } from "@/utils/head";

export function TeluguGa() {
  useDocumentHead({
    title: "Stock Market Webinar Telugu",
    description:
      "మంచి కంపెనీలను గుర్తించడం, స్టాక్స్‌ను విశ్లేషించడం మరియు అవగాహనతో పెట్టుబడి నిర్ణయాలు తీసుకోవడం నేర్చుకోండి.",
  });

  return <LandingSection />;
}

export default TeluguGa;
