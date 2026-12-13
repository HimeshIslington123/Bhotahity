
"use client";

import { useState } from "react";
import { Heart, Plus, Check } from "lucide-react";

export default function ProductActions({ productName }) {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  return (
    <div className="absolute right-3 top-3 flex flex-col gap-2">

      {/* Wishlist */}
      <button
        type="button"
        aria-label="Add to wishlist"
        onClick={() => setLiked(!liked)}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm hover:bg-[#E5EDE3]"
      >
        <Heart
          size={18}
          fill={liked ? "#064333" : "none"}
          color="#064333"
        />
      </button>

    </div>
  );
}

export function AddToCartButton({ productName }) {
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      aria-label={`Add ${productName} to cart`}
      onClick={() => {
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
      }}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E5E5DF] text-[#064333] transition hover:bg-[#064333] hover:text-white"
    >
      {added ? <Check size={18} /> : <Plus size={19} />}
    </button>
  );
}
