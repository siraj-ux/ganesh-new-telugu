import {
  HeroSection as SharedHeroSection,
  type HeroSectionProps,
} from "@/components/webinar/HeroSection";
import {
  PAGE_CODE_FB,
  PAGE_CODE_TEL_FB,
  TELUGU_PABBLY_URL,
  THANKYOU_TELUGU_FB_URL,
} from "@/config/funnel";
import { trackFbLead } from "@/utils/gtm";
import { TELUGU_PRODUCT } from "@/utils/product-info";

/** Telugu Facebook Ads hero component. */
export function HeroSection(props: HeroSectionProps) {
  return (
    <SharedHeroSection
      {...props}
      funnel={{
        pageName: PAGE_CODE_FB,
        pageCode: PAGE_CODE_TEL_FB,
        language: "Telugu",
        source: "FB",
        intakeUrl: TELUGU_PABBLY_URL,
        defaultUtmSource: "fb",
        product: TELUGU_PRODUCT,
        thankYouUrl: THANKYOU_TELUGU_FB_URL,
        onTrackLead: (lead) => trackFbLead({ pageName: PAGE_CODE_FB, ...lead }),
      }}
    />
  );
}
