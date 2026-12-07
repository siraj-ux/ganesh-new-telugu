import type { CSSProperties, ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { trackSubscribe } from "@/utils/gtm";
import { CURRENCY_SYMBOL, DISCOUNTED_PRICE } from "@/utils/product-info";

interface SubscribeButtonProps {
  price?: string;
  label?: ReactNode;
  ctaLocation?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  style?: CSSProperties;
}

export function SubscribeButton({
  price = `${CURRENCY_SYMBOL}${DISCOUNTED_PRICE}`,
  label = "REGISTER NOW FOR FREE",
  ctaLocation = "unknown",
  href = "#hero-3",
  onClick,
  className = "",
  style,
}: SubscribeButtonProps) {
  const handleClick = () => {
    const trackingLabel = typeof label === "string" ? label : "REGISTER NOW FOR FREE";
    trackSubscribe({
      label: trackingLabel,
      ctaLocation,
      price,
    });
    onClick?.();
  };

  return (
    <Button asChild className={className} size="lg" style={style}>
      <a href={href} onClick={handleClick}>
        {label}
      </a>
    </Button>
  );
}

export default SubscribeButton;
