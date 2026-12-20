
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadCart = () => {
      try {
        const saved = JSON.parse(
          localStorage.getItem("viva-cart") || "[]"
        );

        setCart(Array.isArray(saved) ? saved : []);
      } catch {
        setCart([]);
      }

      setLoaded(true);
    };

    loadCart();

    window.addEventListener("cart-updated", loadCart);

    return () =>
      window.removeEventListener("cart-updated", loadCart);
  }, []);

  const updateCart = (updated) => {
    setCart(updated);
    localStorage.setItem("viva-cart", JSON.stringify(updated));
    window.dispatchEvent(new Event("cart-updated"));
  };

  const increase = (id) => {
    updateCart(
      cart.map((item) =>
        item.id === id && item.quantity < item.stock
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decrease = (id) => {
    updateCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
    );
  };

  const remove = (id) => {
    updateCart(cart.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  if (!loaded) {
    return (
      <main className="viva-container py-20 text-center">
        Loading cart...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <div className="viva-container py-12">

        <h1 className="viva-heading text-3xl md:text-4xl">
          Shopping Cart
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          {cart.length} different products in your cart
        </p>

        {cart.length === 0 ? (
          <div className="py-24 text-center">
            <ShoppingBag
              size={48}
              className="mx-auto text-[#064333]"
            />

            <h2 className="mt-5 text-xl font-semibold">
              Your cart is empty
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Discover something you love.
            </p>

            <Link
              href="/"
              className="mt-6 inline-block rounded-lg bg-[#064333] px-7 py-3 text-sm font-semibold text-white"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_350px]">

            <div className="space-y-5">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 rounded-xl bg-white p-4"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    className="relative h-28 w-24 shrink-0 bg-[#F7F6F2]"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="96px"
                      className="object-contain p-2"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col">
                    <p className="text-xs text-gray-400">
                      {item.brand}
                    </p>

                    <Link
                      href={`/product/${item.slug}`}
                      className="mt-1 text-sm font-semibold text-[#202923]"
                    >
                      {item.name}
                    </Link>

                    <p className="mt-2 font-bold text-[#064333]">
                      Rs. {Number(item.price).toLocaleString()}
                    </p>

                    <div className="mt-auto flex items-center gap-4">

                      <div className="flex items-center border rounded-md">
                        <button
                          onClick={() => decrease(item.id)}
                          className="p-2"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>

                        <span className="min-w-8 text-center text-sm">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => increase(item.id)}
                          className="p-2"
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button
                        onClick={() => remove(item.id)}
                        className="text-red-500"
                        aria-label="Remove product"
                      >
                        <Trash2 size={17} />
                      </button>

                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="h-fit rounded-xl bg-white p-6">
              <h2 className="text-lg font-semibold">
                Order Summary
              </h2>

              <div className="mt-6 flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span>
                  Rs. {subtotal.toLocaleString()}
                </span>
              </div>

              <div className="mt-4 flex justify-between text-sm">
                <span className="text-gray-500">Delivery</span>
                <span>Calculated at checkout</span>
              </div>

              <div className="my-5 border-t" />

              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span className="text-[#064333]">
                  Rs. {subtotal.toLocaleString()}
                </span>
              </div>

              <button
                type="button"
                className="mt-7 w-full rounded-lg bg-[#064333] py-3.5 text-sm font-semibold text-white hover:bg-[#033528]"
                onClick={() => alert("Checkout integration coming soon!")}
              >
                Proceed to Checkout
              </button>

              <Link
                href="/"
                className="mt-4 block text-center text-xs font-medium text-[#064333] hover:underline"
              >
                Continue Shopping
              </Link>
            </div>

          </div>
        )}
      </div>
    </main>
  );
}
