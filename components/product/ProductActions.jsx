
"use client";

import { Heart } from "lucide-react";

import { useWishlist } from "@/context/WishlistContext";

export default function ProductActions({ product }) {
  const {
    isWishlisted,
    toggleWishlist,
  } = useWishlist();

  const favourite = isWishlisted(product.id);

  return (
    <button
      type="button"
      onClick={() => toggleWishlist(product)}
      aria-label={
        favourite
          ? `Remove ${product.name} from wishlist`
          : `Add ${product.name} to wishlist`
      }
      title={
        favourite
          ? "Remove from Wishlist"
          : "Add to Wishlist"
      }
      className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110"
    >
      <Heart
        size={18}
        strokeWidth={1.8}
        className={
          favourite
            ? "fill-[#064333] text-[#064333]"
            : "text-[#064333]"
        }
      />
    </button>
  );
}
