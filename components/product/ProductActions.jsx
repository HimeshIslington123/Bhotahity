
"use client";

import { useEffect, useState } from "react";
import { ShoppingBag, Heart, Check } from "lucide-react";

// ADD TO CART
export function AddToCartButton({ product, quantity = 1 }) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!product?.id) {
      console.error("Product is missing from AddToCartButton");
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

      localStorage.setItem("viva-cart", JSON.stringify(cart));

      window.dispatchEvent(new Event("cart-updated"));

      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (error) {
      console.error("Cart error:", error);
    }
  };

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      disabled={!product?.id}
      className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#064333] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#033528] disabled:opacity-50"
    >
      {added ? <Check size={18} /> : <ShoppingBag size={18} />}
      {added ? "Added to Cart" : "Add to Cart"}
    </button>
  );
}

// WISHLIST
export default function ProductActions({ product }) {
  const [wishlist, setWishlist] = useState(false);

  useEffect(() => {
    if (!product?.id) return;

    const items = JSON.parse(
      localStorage.getItem("viva-wishlist") || "[]"
    );

    setWishlist(
      items.some((item) => item?.id === product.id)
    );
  }, [product]);

  const toggleWishlist = () => {
    if (!product?.id) return;

    const items = JSON.parse(
      localStorage.getItem("viva-wishlist") || "[]"
    );

    const exists = items.some(
      (item) => item?.id === product.id
    );

    const updated = exists
      ? items.filter((item) => item?.id !== product.id)
      : [...items, product];

    localStorage.setItem(
      "viva-wishlist",
      JSON.stringify(updated)
    );

    setWishlist(!exists);
    window.dispatchEvent(new Event("wishlist-updated"));
  };

  return (
    <button
      type="button"
      onClick={toggleWishlist}
      disabled={!product?.id}
      aria-label="Toggle wishlist"
      className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow transition hover:text-red-500"
    >
      <Heart
        size={19}
        fill={wishlist ? "currentColor" : "none"}
        className={wishlist ? "text-red-500" : "text-gray-600"}
      />
    </button>
  );
}
