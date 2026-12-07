import { HeroSection } from "@/components/en-fb/HeroSection";
import { CourseLandingLayout } from "@/components/webinar/CourseLandingLayout";
import { englishPageContent } from "@/config/course";

/** English Facebook Ads landing page view. */
export function LandingSection() {
  return <CourseLandingLayout content={englishPageContent} HeroComponent={HeroSection} />;
}
