import type { CSSProperties, MouseEvent, ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { trackAddToCart } from "@/utils/gtm";
import { TELUGU_GA_PRODUCT, type Product } from "@/utils/product-info";

interface AddToCartButtonProps {
  product?: Product;
  label?: ReactNode;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  style?: CSSProperties;
}

export function AddToCartButton({
  product = TELUGU_GA_PRODUCT,
  label = "SIGN UP FOR FREE NOW",
  onClick,
  className = "",
  type = "button",
  disabled = false,
  style,
}: AddToCartButtonProps) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    trackAddToCart(product);
    onClick?.(e);
  };

  return (
    <Button
      type={type}
      style={style}
      disabled={disabled}
      onClick={handleClick}
      size="lg"
      className={className}
    >
      {label}
    </Button>
  );
}

export default AddToCartButton;
