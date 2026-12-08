import {
  HeroSection as SharedHeroSection,
  type HeroSectionProps,
} from "@/components/webinar/HeroSection";
import {
  ENGLISH_PABBLY_URL,
  PAGE_CODE_EN_FB,
  PAGE_CODE_FB,
  THANKYOU_ENGLISH_FB_URL,
} from "@/config/funnel";
import { trackFbLead } from "@/utils/gtm";
import { PRODUCT } from "@/utils/product-info";

/** English Facebook Ads hero component. */
export function HeroSection(props: HeroSectionProps) {
  return (
    <SharedHeroSection
      {...props}
      funnel={{
        pageName: PAGE_CODE_FB,
        pageCode: PAGE_CODE_EN_FB,
        language: "Telugu",
        source: "FB",
        intakeUrl: ENGLISH_PABBLY_URL,
        defaultUtmSource: "fb",
        product: PRODUCT,
        thankYouUrl: THANKYOU_ENGLISH_FB_URL,
        onTrackLead: (lead) => trackFbLead({ pageName: PAGE_CODE_FB, ...lead }),
      }}
    />
  );
}
