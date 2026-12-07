import {
  HeroSection as SharedHeroSection,
  type HeroSectionProps,
} from "@/components/webinar/HeroSection";
import { INTAKE_FB_URL, PAGE_CODE_FB, THANKYOU_TELUGU_FB_URL } from "@/config/funnel";
import { trackFbLead } from "@/utils/gtm";
import { TELUGU_PRODUCT } from "@/utils/product-info";

/** Telugu Facebook Ads hero component. */
export function HeroSection(props: HeroSectionProps) {
  return (
    <SharedHeroSection
      {...props}
      funnel={{
        pageName: PAGE_CODE_FB,
        intakeUrl: INTAKE_FB_URL,
        defaultUtmSource: "fb",
        product: TELUGU_PRODUCT,
        thankYouUrl: THANKYOU_TELUGU_FB_URL,
        onTrackLead: (lead) => trackFbLead({ pageName: PAGE_CODE_FB, ...lead }),
      }}
    />
  );
}
