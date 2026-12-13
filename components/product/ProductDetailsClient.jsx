
"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { AddToCartButton } from "./ProductActions";

export default function ProductDetailsClient({ product }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="mt-7">
      <p className="mb-3 text-sm font-semibold text-[#202923]">
        Quantity
      </p>

      <div className="flex h-12 w-fit items-center rounded-lg border border-[#E5E5DF]">
        <button
          type="button"
          disabled={quantity <= 1}
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          className="flex h-full w-12 items-center justify-center hover:bg-[#F4F2EC] disabled:opacity-40"
        >
          <Minus size={16} />
        </button>

        <span className="w-12 text-center font-semibold">
          {quantity}
        </span>

        <button
          type="button"
          disabled={quantity >= product.stock}
          onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
          className="flex h-full w-12 items-center justify-center hover:bg-[#F4F2EC] disabled:opacity-40"
        >
          <Plus size={16} />
        </button>
      </div>

      <div className="mt-5">
        <AddToCartButton
          productName={product.name}
          quantity={quantity}
        />
      </div>
    </div>
  );
}
