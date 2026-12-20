
"use client";

import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function AddToCartButton({
  product,
  quantity = 1,
}) {
  const { addToCart } = useCart();

  const [added, setAdded] = useState(false);
  const [message, setMessage] = useState("");

  const handleAdd = () => {
    const result = addToCart(product, quantity);

    if (!result.success) {
      setMessage(result.message);
      return;
    }

    setMessage("");
    setAdded(true);

    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={handleAdd}
        disabled={!product?.id || Number(product.stock) <= 0}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#064333] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#033528] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {added ? (
          <Check size={18} />
        ) : (
          <ShoppingBag size={18} />
        )}

        {Number(product.stock) <= 0
          ? "Out of Stock"
          : added
            ? "Added to Cart"
            : "Add to Cart"}
      </button>

      {message && (
        <p className="mt-2 text-xs text-red-500">
          {message}
        </p>
      )}
    </div>
  );
}
