
"use client";

import { useEffect, useState } from "react";
import { ShoppingBag, Heart, Check } from "lucide-react";

export function AddToCartButton({
  productName,
  product,
  quantity = 1,
}) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("viva-cart") || "[]");

    const existingIndex = cart.findIndex(
      (item) => item.id === product.id
    );

    if (existingIndex >= 0) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({
        ...product,
        quantity,
      });
    }

    localStorage.setItem("viva-cart", JSON.stringify(cart));

    setAdded(true);
    window.dispatchEvent(new Event("cart-updated"));

    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#064333] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#033528]"
    >
      {added ? <Check size={18} /> : <ShoppingBag size={18} />}
      {added ? "Added to Cart" : `Add to Cart${quantity > 1 ? ` (${quantity})` : ""}`}
    </button>
  );
}

export default function ProductActions({ productName, product }) {
  const [wishlist, setWishlist] = useState(false);

  useEffect(() => {
    const items = JSON.parse(
      localStorage.getItem("viva-wishlist") || "[]"
    );

    setWishlist(items.some((item) => item.id === product?.id));
  }, [product]);

  const toggleWishlist = () => {
    const items = JSON.parse(
      localStorage.getItem("viva-wishlist") || "[]"
    );

    const exists = items.some((item) => item.id === product.id);

    const updated = exists
      ? items.filter((item) => item.id !== product.id)
      : [...items, product];

    localStorage.setItem("viva-wishlist", JSON.stringify(updated));
    setWishlist(!exists);
    window.dispatchEvent(new Event("wishlist-updated"));
  };

  return (
    <button
      type="button"
      onClick={toggleWishlist}
      aria-label="Toggle wishlist"
      className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow transition hover:text-red-500"
    >
      <Heart
        size={18}
        fill={wishlist ? "currentColor" : "none"}
        className={wishlist ? "text-red-500" : "text-gray-600"}
      />
    </button>
  );
}
