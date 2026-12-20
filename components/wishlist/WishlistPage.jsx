
"use client";

import Link from "next/link";

import {
  Heart,
  ArrowLeft,
  Trash2,
} from "lucide-react";

import { useWishlist } from "@/context/WishlistContext";

import ProductCard from "@/components/product/ProductCard";

export default function WishlistPage() {
  const {
    wishlist,
    loaded,
    clearWishlist,
  } = useWishlist();

  // Loading
  if (!loaded) {
    return (
      <main className="min-h-screen bg-[#F7F6F2]">
        <div className="viva-container py-24 text-center text-sm text-[#777D76]">
          Loading your wishlist...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F6F2]">

      <div className="viva-container py-10 md:py-14">

        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-xs text-[#777D76]">
          <Link
            href="/"
            className="hover:text-[#064333]"
          >
            Home
          </Link>

          <span>/</span>

          <span className="font-medium text-[#064333]">
            My Wishlist
          </span>
        </div>

        {/* Heading */}
        <div className="mb-10 border-b border-[#EAEAE5] pb-8">

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#064333]">
            YOUR COLLECTION
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4">

            <h1 className="viva-heading flex items-center gap-3 text-3xl md:text-5xl">
              My Wishlist

              <Heart
                size={30}
                className="fill-[#064333] text-[#064333]"
              />
            </h1>

            {wishlist.length > 0 && (
              <button
                type="button"
                onClick={clearWishlist}
                className="flex items-center gap-2 text-sm font-medium text-red-500 transition hover:text-red-700"
              >
                <Trash2 size={16} />
                Clear Wishlist
              </button>
            )}

          </div>

          <p className="mt-4 text-sm text-[#777D76]">
            {wishlist.length} favourite{" "}
            {wishlist.length === 1
              ? "product"
              : "products"} saved
          </p>

        </div>

        {/* Wishlist Products */}
        {wishlist.length > 0 ? (

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">

            {wishlist.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

        ) : (

          /* Empty Wishlist */
          <div className="py-20 text-center">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#EAEDE7]">
              <Heart
                size={34}
                strokeWidth={1.5}
                className="text-[#064333]"
              />
            </div>

            <h2 className="viva-heading mt-6 text-2xl text-[#064333]">
              Your Wishlist is Empty
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#777D76]">
              You haven't saved any favourite products yet.
              Explore our collection and tap the heart icon
              to save products you love.
            </p>

            <Link
              href="/categories"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#064333] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#033528]"
            >
              <ArrowLeft size={16} />
              Explore Products
            </Link>

          </div>

        )}

      </div>

    </main>
  );
}
