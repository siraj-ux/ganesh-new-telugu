import { teluguThankYouCopy } from "@/config/course";
import { PAGE_CODE_FB } from "@/config/funnel";
import { ThankYouPage } from "@/components/webinar/ThankYouPage";
import { TELUGU_ORDER, TELUGU_PRODUCT } from "@/utils/product-info";

/** Telugu Facebook Ads thank-you view. */
export function ThankYouView() {
  return (
    <ThankYouPage
      channel="fb"
      copy={teluguThankYouCopy}
      order={TELUGU_ORDER}
      product={TELUGU_PRODUCT}
      programCode={PAGE_CODE_FB}
    />
  );
}
