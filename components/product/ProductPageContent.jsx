
import Link from "next/link";
import { notFound } from "next/navigation";

import { getProductBySlug } from "@/data/products";
import ProductDetailsClient from "@/components/product/ProductDetailsClient";
import ProductGallery from "@/components/product/ProductGallery";

export default async function ProductPageContent({ params }) {
  const { slug } = await params;

  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <div className="viva-container py-8">

        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-xs text-gray-500">
          <Link href="/" className="hover:text-[#064333]">
            Home
          </Link>

          <span>/</span>

          <Link href="/shop" className="hover:text-[#064333]">
            Shop
          </Link>

          <span>/</span>

          <span className="text-[#064333]">
            {product.name}
          </span>
        </div>

        {/* Product Main Section */}
        <div className="grid gap-10 rounded-2xl bg-white p-5 md:grid-cols-2 md:p-10">

          <ProductGallery product={product} />

          <div className="flex flex-col justify-center py-3">

            <p className="text-xs font-bold tracking-[0.2em] text-[#8B918A]">
              {product.brand}
            </p>

            <h1 className="mt-3 text-3xl font-semibold text-[#202923] md:text-4xl">
              {product.name}
            </h1>

            {/* Rating */}
            <p className="mt-5 text-sm text-gray-500">
              ★ {product.rating} ({product.reviews} reviews)
            </p>

            {/* Price */}
            <div className="mt-7 flex flex-wrap items-center gap-3">

              <span className="text-3xl font-bold text-[#064333]">
                Rs. {Number(product.price).toLocaleString()}
              </span>

              {product.originalPrice > product.price && (
                <span className="text-lg text-gray-400 line-through">
                  Rs. {Number(product.originalPrice).toLocaleString()}
                </span>
              )}

              {product.discount > 0 && (
                <span className="rounded-md bg-red-50 px-2 py-1 text-xs font-semibold text-red-600">
                  {product.discount}% OFF
                </span>
              )}

            </div>

            {/* Description */}
            <p className="mt-6 text-sm leading-7 text-gray-500">
              {product.description}
            </p>

            {/* Quantity and Add to Cart */}
            <ProductDetailsClient product={product} />

          </div>
        </div>

        {/* Product Details */}
        <section className="mt-10 rounded-2xl bg-white p-6 md:p-10">

          <h2 className="text-xl font-semibold text-[#064333]">
            Product Details
          </h2>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-500">
            {product.description}
          </p>

          <h3 className="mt-8 font-semibold text-[#202923]">
            Key Features
          </h3>

          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {(product.features || []).map((feature) => (
              <li
                key={feature}
                className="text-sm text-gray-600"
              >
                ✓ {feature}
              </li>
            ))}
          </ul>

        </section>

        <Link
          href="/shop"
          className="mt-8 inline-flex text-sm font-semibold text-[#064333] hover:underline"
        >
          ← Continue Shopping
        </Link>

      </div>
    </main>
  );
}
