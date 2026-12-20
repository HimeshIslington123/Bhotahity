
"use client";

import Link from "next/link";
import Image from "next/image";

import {
  Search,
  UserRound,
  Heart,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";

import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export default function Header() {
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <header className="border-b border-[#E8E8E2] bg-[#F7F6F2]">

      {/* Main Header */}
      <div className="viva-container flex min-h-[105px] items-center gap-8">

        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center"
        >
          <div className="relative h-[82px] w-[82px] overflow-hidden rounded-full">
            <Image
              src="/logo.png"
              alt="Bhothahiti"
              fill
              priority
              sizes="82px"
              className="object-cover"
            />
          </div>
        </Link>

        {/* Desktop Search */}
        <form
          action="/shop"
          className="hidden h-[50px] flex-1 items-center rounded-xl border border-[#E2E2DC] bg-white px-4 transition focus-within:border-[#064333] md:flex"
        >
          <Search
            size={20}
            className="shrink-0 text-gray-500"
          />

          <input
            name="search"
            type="search"
            placeholder="Search products, brands and more..."
            className="h-full flex-1 bg-transparent px-4 text-sm outline-none"
          />

          <button type="submit" aria-label="Search">
            <ArrowRight
              size={21}
              className="text-[#064333]"
            />
          </button>
        </form>

        {/* Header Actions */}
        <div className="ml-auto flex shrink-0 items-center gap-5 sm:gap-7">

          {/* Account */}
          <Link
            href="/account"
            className="flex items-center gap-2 text-sm hover:text-[#064333]"
          >
            <UserRound size={23} strokeWidth={1.6} />
            <span className="hidden lg:block">
              Sign in
            </span>
          </Link>

          {/* Wishlist */}
          <Link
            href="/wishlist"
            aria-label={`Wishlist with ${wishlistCount} products`}
            className="relative"
          >
            <Heart
              size={24}
              strokeWidth={1.6}
            />

            {wishlistCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#064333] px-1 text-[9px] font-semibold text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Shopping Cart */}
          <Link
            href="/cart"
            aria-label={`Shopping cart with ${itemCount} items`}
            className="relative"
          >
            <ShoppingBag
              size={24}
              strokeWidth={1.6}
            />

            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#064333] px-1 text-[9px] font-semibold text-white">
                {itemCount}
              </span>
            )}
          </Link>

        </div>
      </div>

      {/* Mobile Search */}
      <div className="viva-container pb-4 md:hidden">
        <form
          action="/shop"
          className="flex h-11 items-center rounded-lg border border-[#E2E2DC] bg-white px-3"
        >
          <Search
            size={18}
            className="text-gray-500"
          />

          <input
            name="search"
            type="search"
            placeholder="Search products and brands..."
            className="w-full bg-transparent px-3 text-sm outline-none"
          />
        </form>
      </div>

    </header>
  );
}
