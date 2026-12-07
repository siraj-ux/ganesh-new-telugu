import { CURRENCY, type Order, type Product } from "@/utils/product-info";

declare global {
  interface Window {
    dataLayer: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export const generateTxnId = () => `txn_${Date.now()}`;

export const pushEvent = (eventName: string, eventData: Record<string, unknown> = {}) => {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...eventData,
  });
};

export const getUTMParams = () => {
  if (typeof window === "undefined") {
    return {
      utm_source: "direct",
      utm_medium: "",
      utm_campaign: "",
      utm_term: "",
      utm_content: "",
      gclid: "",
      fbclid: "",
    };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source") || "direct",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    utm_term: params.get("utm_term") || "",
    utm_content: params.get("utm_content") || "",
    gclid: params.get("gclid") || "",
    fbclid: params.get("fbclid") || "",
  };
};

export const trackPageView = ({
  location,
  title,
  product,
}: {
  location: { pathname: string };
  title: string;
  product: Product;
}) => {
  pushEvent("view_item", {
    page_path: location.pathname,
    page_title: title,
    currency: CURRENCY,
    value: product.price,
    items: [
      {
        item_id: product.item_id,
        item_name: product.item_name,
        item_category: product.item_category,
        price: product.price,
        quantity: product.quantity || 1,
      },
    ],
    ...getUTMParams(),
  });
};

export const trackFormSubmit = ({
  formName,
  formData,
}: {
  formName: string;
  formData: Record<string, unknown>;
}) => {
  if (typeof window === "undefined") return;
  pushEvent("_form_submit", {
    form_name: formName,
    form_fields: Object.values(formData).join(", "),
    page_path: window.location.pathname,
    page_url: window.location.href,
    lead_email: typeof formData["email"] === "string" ? formData["email"] : "",
    ...getUTMParams(),
  });
};

export const trackFormError = ({
  formName,
  errorMessage,
}: {
  formName: string;
  errorMessage: string;
}) => {
  if (typeof window === "undefined") return;
  pushEvent("form_error", {
    form_name: formName,
    error_message: errorMessage,
    page_path: window.location.pathname,
    ...getUTMParams(),
  });
};

export const trackSubscribe = ({
  label,
  ctaLocation,
  price,
}: {
  label: string;
  ctaLocation: string;
  price?: string;
}) => {
  pushEvent("subscribe", {
    cta_label: label,
    cta_location: ctaLocation,
    ...(price !== undefined ? { price } : {}),
    ...getUTMParams(),
  });
};

export const trackAddToCart = (product: Product): void => {
  pushEvent("add_to_cart", {
    currency: CURRENCY,
    value: product.price,
    items: [
      {
        item_id: product.item_id,
        item_name: product.item_name,
        item_category: product.item_category,
        price: product.price,
        quantity: product.quantity || 1,
      },
    ],
    ...getUTMParams(),
  });
};

export const trackPurchase = (order: Order) => {
  pushEvent("purchase", {
    transaction_id: order.transaction_id,
    value: order.value,
    currency: CURRENCY,
    tax: order.tax || 0,
    shipping: order.shipping || 0,
    coupon: order.coupon || "",
    items: order.items.map((item) => ({
      item_id: item.item_id,
      item_name: item.item_name,
      item_category: item.item_category,
      price: item.price,
      quantity: item.quantity || 1,
    })),
    ...getUTMParams(),
  });
};

export const trackGtagConversion = () => {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: "AW-123456789/AbCdEfGhIjKlMnOpQrS",
      value: 0.0,
      currency: CURRENCY,
    });
  }
};

export const trackFbLead = ({
  pageName,
  email,
  phone,
  city,
}: {
  pageName: string;
  email: string;
  phone: string;
  city: string;
}) => {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", "Lead", {
      content_name: pageName,
      em: email.toLowerCase(),
      ph: phone,
      ct: city,
    });
  }
};
