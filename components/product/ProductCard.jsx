
import Image from "next/image";
import ProductQuickView from "./ProductQuickView";
import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";

export default function ProductCard({ product }) {
  const {
    id,
    slug,
    name,
    image,
    price,
    originalPrice,
    rating = 0,
    reviews = 0,
    badge,
  } = product;

  return (
    <article className="group min-w-0">
      {/* Product Image */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#F0F0EC]">
      <Link href={`/product/${product.slug}`} className="block h-full">
  <Image
    src={product.image}
    alt={product.name}
    fill
    sizes="(max-width: 768px) 50vw, 20vw"
    className="object-contain p-3 transition duration-500 group-hover:scale-105"
  />
</Link>

        {badge && (
          <span className="absolute left-3 top-3 rounded-full bg-[#064333] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
            {badge}
          </span>
        )}

        <button
          type="button"
          aria-label={`Add ${name} to wishlist`}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#064333] shadow-sm transition hover:bg-[#064333] hover:text-white"
        >
          <Heart size={17} />
        </button>

        <button
          type="button"
          aria-label={`Add ${name} to cart`}
          className="absolute bottom-3 left-3 right-3 flex translate-y-2 items-center justify-center gap-2 rounded-lg bg-white py-3 text-xs font-semibold text-[#064333] opacity-0 shadow-sm transition-all duration-300 hover:bg-[#064333] hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ShoppingBag size={15} />
          Add to Cart
        </button>
      </div>

      {/* Product Details */}
      <div className="pt-3">
        <Link href={`/products/${slug || id}`}>
          <h3 className="line-clamp-2 text-sm font-medium text-[#202923] transition hover:text-[#064333]">
            {name}
          </h3>
        </Link>

        {rating > 0 && (
          <div className="mt-2 flex items-center gap-1 text-xs text-[#777D76]">
            <Star size={13} className="fill-[#D6A84F] text-[#D6A84F]" />
            <span>{rating}</span>
            <span>({reviews} reviews)</span>
          </div>
        )}

        <div className="mt-2 flex items-center gap-2">
          <span className="text-sm font-bold text-[#064333]">
            Rs. {Number(price).toLocaleString("en-IN")}
          </span>

          {originalPrice && (
            <span className="text-xs text-gray-400 line-through">
              Rs. {Number(originalPrice).toLocaleString("en-IN")}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
