
"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

import AddToCartButton from "./AddToCartButton";

export default function ProductDetailsClient({ product }) {
  const [quantity, setQuantity] = useState(1);

  const stock = Number(product.stock) || 0;

  const increase = () => {
    setQuantity((prev) =>
      Math.min(prev + 1, stock)
    );
  };

  const decrease = () => {
    setQuantity((prev) =>
      Math.max(1, prev - 1)
    );
  };

  return (
    <div className="mt-8 space-y-5">

      {/* Stock */}
      <div className="flex items-center gap-2 text-sm">
        <span
          className={`h-2 w-2 rounded-full ${
            stock > 0 ? "bg-green-500" : "bg-red-500"
          }`}
        />

        <span className="text-gray-500">
          {stock > 0
            ? `${stock} items available`
            : "Out of stock"}
        </span>
      </div>

      {/* Quantity */}
      <div>
        <p className="mb-3 text-sm font-semibold text-[#202923]">
          Quantity
        </p>

        <div className="flex w-fit items-center overflow-hidden rounded-lg border border-gray-200 bg-white">

          <button
            type="button"
            onClick={decrease}
            disabled={quantity <= 1 || stock <= 0}
            className="p-3 hover:bg-gray-50 disabled:opacity-40"
            aria-label="Decrease quantity"
          >
            <Minus size={16} />
          </button>

          <span className="min-w-10 text-center text-sm font-semibold">
            {quantity}
          </span>

          <button
            type="button"
            onClick={increase}
            disabled={quantity >= stock || stock <= 0}
            className="p-3 hover:bg-gray-50 disabled:opacity-40"
            aria-label="Increase quantity"
          >
            <Plus size={16} />
          </button>

        </div>
      </div>

      {/* Add to Cart */}
      <AddToCartButton
        product={product}
        quantity={quantity}
      />

    </div>
  );
}
