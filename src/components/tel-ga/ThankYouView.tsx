import { teluguThankYouCopy } from "@/config/course";
import { PAGE_CODE_GA } from "@/config/funnel";
import { ThankYouPage } from "@/components/webinar/ThankYouPage";
import { TELUGU_GA_ORDER, TELUGU_GA_PRODUCT } from "@/utils/product-info";

/** Telugu Google Ads thank-you view. */
export function ThankYouView() {
  return (
    <ThankYouPage
      channel="ga"
      copy={teluguThankYouCopy}
      order={TELUGU_GA_ORDER}
      product={TELUGU_GA_PRODUCT}
      programCode={PAGE_CODE_GA}
    />
  );
}
