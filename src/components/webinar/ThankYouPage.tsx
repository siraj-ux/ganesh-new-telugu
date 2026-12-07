import { useEffect, useRef, useState } from "react";

import { ThankYouSection, type ThankYouCopy } from "@/components/webinar/ThankYouSection";
import { dateServiceUrl, PAGE_CODE_FB, PAGE_CODE_GA } from "@/config/funnel";
import { useWhatsAppRedirect } from "@/hooks/useWhatsAppRedirect";
import { trackPurchase } from "@/utils/gtm";
import { DISCOUNTED_PRICE, type Order, type Product } from "@/utils/product-info";

interface ThankYouPageProps {
  product: Product;
  order: Order;
  copy: ThankYouCopy;
  programCode?: string;
  channel?: "ga" | "fb";
}

export function ThankYouPage({
  product,
  order,
  copy,
  channel = "ga",
  programCode = channel === "fb" ? PAGE_CODE_FB : PAGE_CODE_GA,
}: ThankYouPageProps) {
  const [waLink, setWaLink] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const secondsLeft = useWhatsAppRedirect(waLink);
  const purchaseFired = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined" || purchaseFired.current) return;

    const params = new URLSearchParams(window.location.search);
    const paymentId =
      params.get("payment_id") || params.get("razorpay_payment_id") || `txn_${Date.now()}`;

    try {
      const alreadyTrackedGTM = window.localStorage?.getItem(`gtm_tracked_${paymentId}`);
      if (!alreadyTrackedGTM) {
        trackPurchase({
          ...order,
          value: DISCOUNTED_PRICE,
          transaction_id: paymentId,
          items: [{ ...product }],
        });
        window.localStorage?.setItem(`gtm_tracked_${paymentId}`, "true");
      }
    } catch {
      trackPurchase({
        ...order,
        value: DISCOUNTED_PRICE,
        transaction_id: paymentId,
        items: [{ ...product }],
      });
    }

    if (channel === "fb" && typeof window.fbq === "function") {
      try {
        const alreadyTrackedFB = window.localStorage?.getItem(`fb_tracked_${paymentId}`);
        if (!alreadyTrackedFB) {
          window.fbq("track", "CompleteRegistration", {
            content_name: programCode,
            currency: order.currency,
            value: DISCOUNTED_PRICE,
          });
          window.localStorage?.setItem(`fb_tracked_${paymentId}`, "true");
        }
      } catch {
        /* storage unavailable */
      }
    }

    purchaseFired.current = true;
  }, [channel, order, product, programCode]);

  useEffect(() => {
    let ignore = false;
    const syncUrl = dateServiceUrl(programCode);

    async function fetchWaLink() {
      try {
        const res = await fetch(syncUrl);
        const json = (await res.json()) as { data?: { wAGroupJoiningLink?: string } };
        const link = json?.data?.wAGroupJoiningLink || "";

        if (!ignore) {
          setWaLink(link);
          setLoading(false);
        }
      } catch {
        if (!ignore) {
          setWaLink("");
          setLoading(false);
        }
      }
    }

    void fetchWaLink();
    return () => {
      ignore = true;
    };
  }, [programCode]);

  return (
    <ThankYouSection copy={copy} loading={loading} secondsLeft={secondsLeft} waLink={waLink} />
  );
}

export default ThankYouPage;
