
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { categories } from "@/data/categories";
import { products } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";

export const instant = false;

export function generateStaticParams() {
  return categories
    .filter((category) => category.slug !== "categories")
    .map((category) => ({
      slug: category.slug,
    }));
}

// Match category names with product data
const categoryAliases = {
  fashion: ["Fashion", "Clothing"],
  "home-living": ["Home & Living", "Home & Kitchen"],
};

export default async function CategoryPage({ params }) {
  const { slug } = await params;

  const category = categories.find(
    (item) => item.slug === slug && item.slug !== "categories"
  );

  if (!category) {
    notFound();
  }

  const matchingNames = categoryAliases[slug] || [
    category.name,
  ];

  const categoryProducts = products.filter((product) =>
    matchingNames.some(
      (name) =>
        product.category?.toLowerCase() === name.toLowerCase()
    )
  );

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <div className="viva-container py-10 md:py-14">

        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-xs text-[#777D76]">
          <Link href="/" className="hover:text-[#064333]">
            Home
          </Link>

          <span>/</span>

          <Link href="/categories" className="hover:text-[#064333]">
            Categories
          </Link>

          <span>/</span>

          <span className="font-medium text-[#064333]">
            {category.name}
          </span>
        </div>

        {/* Category Heading */}
        <div className="mb-10 border-b border-[#EAEAE5] pb-8">

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#064333]">
            BHOTAHITI COLLECTION
          </p>

          <h1 className="viva-heading text-3xl md:text-5xl">
            {category.name}
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[#777D76]">
            Explore our carefully selected{" "}
            {category.name.toLowerCase()} collection and discover
            products made for your lifestyle.
          </p>

          <p className="mt-5 text-xs text-[#777D76]">
            Showing {categoryProducts.length} products
          </p>

        </div>

        {/* Product Grid Using ProductCard */}
        {categoryProducts.length > 0 ? (

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">

            {categoryProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

        ) : (

          /* Empty Category */
          <div className="py-24 text-center">

            <h2 className="viva-heading text-2xl text-[#064333]">
              No Products Yet
            </h2>

            <p className="mt-3 text-sm text-[#777D76]">
              We are adding products to this collection soon.
            </p>

            <Link
              href="/categories"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#064333] hover:underline"
            >
              <ArrowLeft size={16} />
              Explore Other Categories
            </Link>

          </div>

        )}

      </div>
    </main>
  );
}
