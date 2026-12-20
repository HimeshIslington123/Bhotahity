
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";

export default function FeaturedProducts() {
  return (
    <section className="viva-container py-10">
      <div className="mb-7 flex items-end justify-between">
        <div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#858A82]">
            Good Finds. Great Prices.
          </p>

          <h2 className="viva-heading flex items-center gap-2 text-2xl md:text-3xl">
            Top Picks For You
            <Sparkles size={20} className="text-[#064333]" />
          </h2>
        </div>

        <Link
          href="/deals"
          className="flex items-center gap-2 text-xs font-semibold text-[#064333] hover:underline"
        >
          See All Deals <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
