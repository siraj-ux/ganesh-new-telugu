import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { trackPageView } from "@/utils/gtm";
import {
  GA_PRODUCT,
  PRODUCT,
  TELUGU_GA_PRODUCT,
  TELUGU_PRODUCT,
  type Product,
} from "@/utils/product-info";

const ROUTE_PRODUCT_MAP: Record<string, Product> = {
  "/": TELUGU_GA_PRODUCT,
  "/tel-ga": TELUGU_GA_PRODUCT,
  "/tel-fb": TELUGU_PRODUCT,
  "/english": GA_PRODUCT,
  "/en-ga": GA_PRODUCT,
  "/en-fb": PRODUCT,
};

export const usePageViewGTM = () => {
  const location = useLocation();

  useEffect(() => {
    const product = ROUTE_PRODUCT_MAP[location.pathname];
    if (!product) return;

    trackPageView({
      location,
      title: document.title,
      product,
    });
  }, [location]);
};
