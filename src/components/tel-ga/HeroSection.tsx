import {
  HeroSection as SharedHeroSection,
  type HeroSectionProps,
} from "@/components/webinar/HeroSection";
import {
  PAGE_CODE_GA,
  PAGE_CODE_TEL_GA,
  TELUGU_PABBLY_URL,
  THANKYOU_TELUGU_GA_URL,
} from "@/config/funnel";
import { trackGtagConversion } from "@/utils/gtm";
import { TELUGU_GA_PRODUCT } from "@/utils/product-info";

/** Telugu Google Ads hero component. */
export function HeroSection(props: HeroSectionProps) {
  return (
    <SharedHeroSection
      {...props}
      funnel={{
        pageName: PAGE_CODE_GA,
        pageCode: PAGE_CODE_TEL_GA,
        language: "Telugu",
        source: "GA",
        intakeUrl: TELUGU_PABBLY_URL,
        defaultUtmSource: "ga",
        product: TELUGU_GA_PRODUCT,
        thankYouUrl: THANKYOU_TELUGU_GA_URL,
        onTrackLead: trackGtagConversion,
      }}
    />
  );
}
