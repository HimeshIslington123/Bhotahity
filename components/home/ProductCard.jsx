
import Image from "next/image";
import Link from "next/link";
import ProductActions, { AddToCartButton } from "./ProductActions";

export default function ProductCard({ product }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-[#E5E5DF] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Product Image */}
      <div className="relative aspect-[4/4.2] overflow-hidden bg-[#F0EFE9]">

        <Link href={`/product/${product.slug}`} className="block h-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 20vw"
            className="object-contain p-3 transition duration-500 group-hover:scale-105"
          />
        </Link>

        <span className="absolute left-3 top-3 rounded bg-[#FCE6E3] px-2 py-1 text-[10px] font-bold text-[#D45E5E]">
          -{product.discount}%
        </span>

        <ProductActions productName={product.name} />

        <div className="absolute bottom-3 left-3 right-3 translate-y-3 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
          <Link
            href={`/product/${product.slug}`}
            className="block rounded-md bg-white py-2.5 text-center text-xs font-medium shadow"
          >
            Quick View
          </Link>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-3 sm:p-4">

        <p className="text-[9px] font-medium tracking-widest text-[#8B918A]">
          {product.brand}
        </p>

        <Link href={`/product/${product.slug}`}>
          <h3 className="mt-2 min-h-9 text-xs font-medium leading-5 text-[#202923] hover:text-[#064333] sm:text-sm">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-2">
          <span className="tracking-tight text-[#D9A33E]">
            ★★★★★
          </span>

          <span className="text-[10px] text-gray-500">
            {product.rating} ({product.reviews})
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-[#064333]">
              ${product.price.toFixed(2)}
            </span>

            <span className="text-[10px] text-gray-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          </div>

          <AddToCartButton productName={product.name} />

        </div>
      </div>
    </article>
  );
}
