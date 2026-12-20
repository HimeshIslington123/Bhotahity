
import Image from "next/image";
import Link from "next/link";

import ProductActions from "./ProductActions";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-[#E5E5DF] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Product Image */}
      <div className="relative aspect-[4/4.2] overflow-hidden bg-[#F0EFE9]">

        <Link
          href={`/product/${product.slug}`}
          className="block h-full"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 20vw"
            className="object-contain p-3 transition duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Discount */}
        {Number(product.discount) > 0 && (
          <span className="absolute left-3 top-3 rounded bg-[#FCE6E3] px-2 py-1 text-[10px] font-bold text-[#D45E5E]">
            -{product.discount}%
          </span>
        )}

        {/* Wishlist Heart */}
        <ProductActions product={product} />

        {/* Quick View */}
        <div className="absolute bottom-3 left-3 right-3 translate-y-3 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
          <Link
            href={`/product/${product.slug}`}
            className="block rounded-md bg-white py-2.5 text-center text-xs font-medium text-[#064333] shadow hover:bg-[#064333] hover:text-white"
          >
            Quick View
          </Link>
        </div>

      </div>

      {/* Product Information */}
      <div className="p-3 sm:p-4">

        <p className="text-[9px] font-medium tracking-widest text-[#8B918A]">
          {product.brand}
        </p>

        <Link href={`/product/${product.slug}`}>
          <h3 className="mt-2 min-h-9 text-xs font-medium leading-5 text-[#202923] hover:text-[#064333] sm:text-sm">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-2">
          <span className="tracking-tight text-[#D9A33E]">
            ★★★★★
          </span>

          <span className="text-[10px] text-gray-500">
            {product.rating} ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="mt-3 flex flex-wrap items-center gap-2">

          <span className="text-sm font-bold text-[#064333]">
            Rs. {Number(product.price).toLocaleString()}
          </span>

          {Number(product.originalPrice) > Number(product.price) && (
            <span className="text-[10px] text-gray-400 line-through">
              Rs. {Number(product.originalPrice).toLocaleString()}
            </span>
          )}

        </div>

        {/* Add to Cart */}
        <div className="mt-3">
          <AddToCartButton
            product={product}
            quantity={1}
          />
        </div>

      </div>
    </article>
  );
}
