
"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import AddToCartButton from "./AddToCartButton";
import ProductActions from "./ProductActions";

export default function ProductDetailsClient({ product }) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  return (
    <div className="mt-8">

      <p className="mb-5 text-sm text-green-700">
        {product.stock > 0
          ? `${product.stock} items available`
          : "Out of Stock"}
      </p>

      <p className="mb-3 text-sm font-semibold">
        Quantity
      </p>

      <div className="mb-6 flex w-fit items-center rounded-lg border">

        <button
          type="button"
          onClick={() =>
            setQuantity((q) => Math.max(1, q - 1))
          }
          className="p-3"
          disabled={quantity <= 1}
        >
          <Minus size={16} />
        </button>

        <span className="min-w-12 text-center">
          {quantity}
        </span>

        <button
          type="button"
          onClick={() =>
            setQuantity((q) =>
              Math.min(product.stock, q + 1)
            )
          }
          className="p-3"
          disabled={quantity >= product.stock}
        >
          <Plus size={16} />
        </button>

      </div>

      <div className="flex items-center gap-3">

        <div className="flex-1">
          <AddToCartButton
            product={product}
            quantity={quantity}
          />
        </div>

        <div className="relative h-12 w-12 shrink-0">
          <ProductActions product={product} />
        </div>

      </div>

    </div>
  );
}
