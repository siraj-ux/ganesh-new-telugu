import { englishThankYouCopy } from "@/config/course";
import { PAGE_CODE_FB } from "@/config/funnel";
import { ThankYouPage } from "@/components/webinar/ThankYouPage";
import { ORDER, PRODUCT } from "@/utils/product-info";

/** English Facebook Ads thank-you view. */
export function ThankYouView() {
  return (
    <ThankYouPage
      channel="fb"
      copy={englishThankYouCopy}
      order={ORDER}
      product={PRODUCT}
      programCode={PAGE_CODE_FB}
    />
  );
}
