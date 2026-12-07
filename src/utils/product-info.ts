export interface Product {
  item_id: string;
  item_name: string;
  item_category?: string;
  price: number;
  quantity: number;
  currency?: string;
}

export interface Order {
  transaction_id?: string;
  value: number;
  currency: string;
  tax?: number;
  shipping?: number;
  coupon?: string;
  items: Product[];
}

export const OG_PRICE = 0;
export const DISCOUNTED_PRICE = 0;
export const OTO_OG_PRICE = 99;
export const OTO_DISCOUNTED_PRICE = 99;
export const WEBINAR_NAME = "FFC English";
export const WEBINAR_NAME_TELUGU = "FFC Telugu";
export const CURRENCY = "INR";
export const CURRENCY_SYMBOL = "₹";

export const PRODUCT: Product = {
  item_id: "FFC English FB",
  item_name: WEBINAR_NAME,
  item_category: "Online Workshop",
  price: DISCOUNTED_PRICE,
  quantity: 1,
  currency: CURRENCY,
};

export const GA_PRODUCT: Product = {
  item_id: "FFC English GA",
  item_name: `${WEBINAR_NAME} GA`,
  item_category: "Online Workshop",
  price: DISCOUNTED_PRICE,
  quantity: 1,
  currency: CURRENCY,
};

export const TELUGU_PRODUCT: Product = {
  item_id: "FFC Telugu FB",
  item_name: WEBINAR_NAME_TELUGU,
  item_category: "Online Workshop",
  price: DISCOUNTED_PRICE,
  quantity: 1,
  currency: CURRENCY,
};

export const TELUGU_GA_PRODUCT: Product = {
  item_id: "FFC Telugu GA",
  item_name: `${WEBINAR_NAME_TELUGU} GA`,
  item_category: "Online Workshop",
  price: DISCOUNTED_PRICE,
  quantity: 1,
  currency: CURRENCY,
};

export const ORDER: Order = {
  value: DISCOUNTED_PRICE,
  currency: CURRENCY,
  items: [PRODUCT],
};

export const GA_ORDER: Order = {
  value: DISCOUNTED_PRICE,
  currency: CURRENCY,
  items: [GA_PRODUCT],
};

export const TELUGU_ORDER: Order = {
  value: DISCOUNTED_PRICE,
  currency: CURRENCY,
  items: [TELUGU_PRODUCT],
};

export const TELUGU_GA_ORDER: Order = {
  value: DISCOUNTED_PRICE,
  currency: CURRENCY,
  items: [TELUGU_GA_PRODUCT],
};
