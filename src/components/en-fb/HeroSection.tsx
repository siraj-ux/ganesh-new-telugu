import {
  HeroSection as SharedHeroSection,
  type HeroSectionProps,
} from "@/components/webinar/HeroSection";
import { INTAKE_FB_URL, PAGE_CODE_FB, THANKYOU_ENGLISH_FB_URL } from "@/config/funnel";
import { trackFbLead } from "@/utils/gtm";
import { PRODUCT } from "@/utils/product-info";

/** English Facebook Ads hero component. */
export function HeroSection(props: HeroSectionProps) {
  return (
    <SharedHeroSection
      {...props}
      funnel={{
        pageName: PAGE_CODE_FB,
        intakeUrl: INTAKE_FB_URL,
        defaultUtmSource: "fb",
        product: PRODUCT,
        thankYouUrl: THANKYOU_ENGLISH_FB_URL,
        onTrackLead: (lead) => trackFbLead({ pageName: PAGE_CODE_FB, ...lead }),
      }}
    />
  );
}
