import {
  HeroSection as SharedHeroSection,
  type HeroSectionProps,
} from "@/components/webinar/HeroSection";
import { INTAKE_GA_URL, PAGE_CODE_GA, THANKYOU_ENGLISH_GA_URL } from "@/config/funnel";
import { trackGtagConversion } from "@/utils/gtm";
import { GA_PRODUCT } from "@/utils/product-info";

/** English Google Ads hero component. */
export function HeroSection(props: HeroSectionProps) {
  return (
    <SharedHeroSection
      {...props}
      funnel={{
        pageName: PAGE_CODE_GA,
        intakeUrl: INTAKE_GA_URL,
        defaultUtmSource: "ga",
        product: GA_PRODUCT,
        thankYouUrl: THANKYOU_ENGLISH_GA_URL,
        onTrackLead: trackGtagConversion,
      }}
    />
  );
}
