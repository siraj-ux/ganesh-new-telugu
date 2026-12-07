import { HeroSection } from "@/components/en-ga/HeroSection";
import { CourseLandingLayout } from "@/components/webinar/CourseLandingLayout";
import { englishPageContent } from "@/config/course";

/** English Google Ads landing page view. */
export function LandingSection() {
  return <CourseLandingLayout content={englishPageContent} HeroComponent={HeroSection} />;
}
