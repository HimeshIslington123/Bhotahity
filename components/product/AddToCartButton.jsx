
"use client";

import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";

export default function AddToCartButton({
  product,
  quantity = 1,
}) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!product?.id || !product?.slug) {
      console.error("Invalid product:", product);
      return;
    }

    try {
      const cart = JSON.parse(
        localStorage.getItem("viva-cart") || "[]"
      );

      const existingIndex = cart.findIndex(
        (item) => item?.id === product.id
      );

      if (existingIndex !== -1) {
        cart[existingIndex].quantity =
          (cart[existingIndex].quantity || 0) + quantity;
      } else {
        cart.push({
          ...product,
          quantity,
        });
      }

      localStorage.setItem(
        "viva-cart",
        JSON.stringify(cart)
      );

      window.dispatchEvent(new Event("cart-updated"));

      setAdded(true);

      setTimeout(() => {
        setAdded(false);
      }, 2000);

    } catch (error) {
      console.error("Unable to add product to cart:", error);
    }
  };

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      disabled={!product?.id || product.stock <= 0}
      className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#064333] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#033528] disabled:cursor-not-allowed disabled:opacity-50"
    >
      {added ? (
        <Check size={18} />
      ) : (
        <ShoppingBag size={18} />
      )}

      {product?.stock <= 0
        ? "Out of Stock"
        : added
          ? "Added to Cart"
          : "Add to Cart"}
    </button>
  );
}
