import { HeroSection } from "@/components/tel-fb/HeroSection";
import { CourseLandingLayout } from "@/components/webinar/CourseLandingLayout";
import { teluguPageContent } from "@/config/course";

/** Telugu Facebook Ads landing page view. */
export function LandingSection() {
  return <CourseLandingLayout content={teluguPageContent} HeroComponent={HeroSection} />;
}
