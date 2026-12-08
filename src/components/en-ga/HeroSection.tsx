import {
  HeroSection as SharedHeroSection,
  type HeroSectionProps,
} from "@/components/webinar/HeroSection";
import {
  ENGLISH_PABBLY_URL,
  PAGE_CODE_EN_GA,
  PAGE_CODE_GA,
  THANKYOU_ENGLISH_GA_URL,
} from "@/config/funnel";
import { trackGtagConversion } from "@/utils/gtm";
import { GA_PRODUCT } from "@/utils/product-info";

/** English Google Ads hero component. */
export function HeroSection(props: HeroSectionProps) {
  return (
    <SharedHeroSection
      {...props}
      funnel={{
        pageName: PAGE_CODE_GA,
        pageCode: PAGE_CODE_EN_GA,
        language: "Telugu",
        source: "GA",
        intakeUrl: ENGLISH_PABBLY_URL,
        defaultUtmSource: "ga",
        product: GA_PRODUCT,
        thankYouUrl: THANKYOU_ENGLISH_GA_URL,
        onTrackLead: trackGtagConversion,
      }}
    />
  );
}
