import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { trackPageView } from "@/utils/gtm";
import { GA_PRODUCT, TELUGU_GA_PRODUCT } from "@/utils/product-info";

export const usePageViewGTM = () => {
  const location = useLocation();

  useEffect(() => {
    const isTelugu = location.pathname === "/";
    const isEnglish = location.pathname === "/english";

    if (isTelugu || isEnglish) {
      const product = isEnglish ? GA_PRODUCT : TELUGU_GA_PRODUCT;
      trackPageView({
        location,
        title: document.title,
        product,
      });
    }
  }, [location]);
};
