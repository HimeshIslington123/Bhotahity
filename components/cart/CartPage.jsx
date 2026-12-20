
"use client";

import Link from "next/link";
import Image from "next/image";

import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";

import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    cart,
    loaded,
    subtotal,
    itemCount,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  if (!loaded) {
    return (
      <main className="viva-container py-20 text-center text-gray-500">
        Loading cart...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <div className="viva-container py-12">

        {/* Heading */}
        <div className="mb-10">

          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#858A82]">
            YOUR SHOPPING BAG
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4">

            <h1 className="viva-heading text-3xl md:text-4xl">
              Shopping Cart
            </h1>

            {cart.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="text-xs font-semibold text-red-500 hover:underline"
              >
                Clear Cart
              </button>
            )}

          </div>

          <p className="mt-2 text-sm text-gray-500">
            {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
          </p>

        </div>

        {/* Empty Cart */}
        {cart.length === 0 ? (

          <div className="rounded-xl bg-white px-6 py-24 text-center">

            <ShoppingBag
              size={48}
              className="mx-auto text-[#064333]"
            />

            <h2 className="mt-5 text-xl font-semibold text-[#202923]">
              Your cart is empty
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Discover something you love.
            </p>

            <Link
              href="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#064333] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#033528]"
            >
              Continue Shopping
              <ArrowRight size={16} />
            </Link>

          </div>

        ) : (

          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_350px]">

            {/* Products */}
            <div className="space-y-5">

              {cart.map((item) => (

                <div
                  key={item.id}
                  className="flex gap-4 rounded-xl bg-white p-4 sm:gap-5 sm:p-5"
                >

                  {/* Image */}
                  <Link
                    href={`/product/${item.slug}`}
                    className="relative h-28 w-24 shrink-0 overflow-hidden rounded-lg bg-[#F7F6F2] sm:h-32 sm:w-28"
                  >
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="112px"
                        className="object-contain p-2"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <ShoppingBag className="text-gray-300" />
                      </div>
                    )}
                  </Link>

                  {/* Product Information */}
                  <div className="flex min-w-0 flex-1 flex-col">

                    <p className="text-[10px] font-medium tracking-widest text-gray-400">
                      {item.brand}
                    </p>

                    <Link
                      href={`/product/${item.slug}`}
                      className="mt-1 text-sm font-semibold text-[#202923] hover:text-[#064333]"
                    >
                      {item.name}
                    </Link>

                    <p className="mt-2 text-base font-bold text-[#064333]">
                      Rs. {Number(item.price).toLocaleString()}
                    </p>

                    {/* Quantity and Remove */}
                    <div className="mt-auto flex flex-wrap items-center gap-4 pt-4">

                      <div className="flex items-center overflow-hidden rounded-md border border-gray-200">

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity - 1
                            )
                          }
                          disabled={item.quantity <= 1}
                          className="p-2 hover:bg-gray-50 disabled:opacity-30"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>

                        <span className="min-w-9 text-center text-sm font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity + 1
                            )
                          }
                          disabled={item.quantity >= item.stock}
                          className="p-2 hover:bg-gray-50 disabled:opacity-30"
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>

                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.id)
                        }
                        className="flex items-center gap-1.5 text-xs font-medium text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={15} />
                        Remove
                      </button>

                    </div>

                    <p className="mt-3 text-xs text-gray-400">
                      Item total: Rs.{" "}
                      {(
                        Number(item.price) * item.quantity
                      ).toLocaleString()}
                    </p>

                  </div>
                </div>

              ))}

              <Link
                href="/shop"
                className="inline-flex text-sm font-semibold text-[#064333] hover:underline"
              >
                ← Continue Shopping
              </Link>

            </div>

            {/* Order Summary */}
            <aside className="h-fit rounded-xl bg-white p-6 lg:sticky lg:top-24">

              <h2 className="text-lg font-semibold text-[#202923]">
                Order Summary
              </h2>

              <div className="mt-6 flex justify-between text-sm">

                <span className="text-gray-500">
                  Products ({itemCount})
                </span>

                <span className="font-medium">
                  Rs. {subtotal.toLocaleString()}
                </span>

              </div>

              <div className="mt-4 flex justify-between text-sm">

                <span className="text-gray-500">
                  Delivery
                </span>

                <span className="text-xs text-gray-400">
                  Calculated at checkout
                </span>

              </div>

              <div className="my-5 border-t border-gray-100" />

              <div className="flex justify-between font-bold">

                <span>Total</span>

                <span className="text-xl text-[#064333]">
                  Rs. {subtotal.toLocaleString()}
                </span>

              </div>

              <button
                type="button"
                onClick={() =>
                  alert("Checkout integration coming soon!")
                }
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-lg bg-[#064333] py-3.5 text-sm font-semibold text-white transition hover:bg-[#033528]"
              >
                Proceed to Checkout
                <ArrowRight size={16} />
              </button>

              <Link
                href="/"
                className="mt-4 block text-center text-xs font-medium text-[#064333] hover:underline"
              >
                Continue Shopping
              </Link>

            </aside>

          </div>
        )}

      </div>
    </main>
  );
}
