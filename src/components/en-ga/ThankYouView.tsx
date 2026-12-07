import { englishThankYouCopy } from "@/config/course";
import { PAGE_CODE_GA } from "@/config/funnel";
import { ThankYouPage } from "@/components/webinar/ThankYouPage";
import { GA_ORDER, GA_PRODUCT } from "@/utils/product-info";

/** English Google Ads thank-you view. */
export function ThankYouView() {
  return (
    <ThankYouPage
      channel="ga"
      copy={englishThankYouCopy}
      order={GA_ORDER}
      product={GA_PRODUCT}
      programCode={PAGE_CODE_GA}
    />
  );
}
