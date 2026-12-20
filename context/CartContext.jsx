
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "viva-cart";

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // Load saved cart
  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      setCart(Array.isArray(saved) ? saved : []);
    } catch {
      setCart([]);
    }

    setLoaded(true);
  }, []);

  // Save cart
  useEffect(() => {
    if (!loaded) return;

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(cart)
    );
  }, [cart, loaded]);

  // Synchronize other browser tabs
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key !== STORAGE_KEY) return;

      try {
        setCart(
          event.newValue ? JSON.parse(event.newValue) : []
        );
      } catch {
        setCart([]);
      }
    };

    window.addEventListener("storage", handleStorage);

    return () =>
      window.removeEventListener("storage", handleStorage);
  }, []);

  // Add product
  const addToCart = (product, quantity = 1) => {
    if (!product?.id || !product?.slug) {
      return { success: false, message: "Invalid product" };
    }

    const stock = Number(product.stock) || 0;

    if (stock <= 0) {
      return { success: false, message: "Out of stock" };
    }

    const requested = Math.max(
      1,
      Math.floor(Number(quantity) || 1)
    );

    const existing = cart.find(
      (item) => item.id === product.id
    );

    const current = existing?.quantity || 0;

    if (current >= stock) {
      return {
        success: false,
        message: "Maximum stock reached",
      };
    }

    const nextQuantity = Math.min(
      current + requested,
      stock
    );

    const item = {
      id: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand || "",
      image: product.image || product.images?.[0] || "",
      price: Number(product.price) || 0,
      stock,
      quantity: nextQuantity,
    };

    setCart((prev) => {
      const exists = prev.some(
        (p) => p.id === product.id
      );

      return exists
        ? prev.map((p) =>
            p.id === product.id ? item : p
          )
        : [...prev, item];
    });

    return { success: true, message: "Added to cart" };
  };

  // Increase or decrease quantity
  const updateQuantity = (id, quantity) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;

        return {
          ...item,
          quantity: Math.min(
            Math.max(1, Math.floor(Number(quantity) || 1)),
            Math.max(1, Number(item.stock) || 1)
          ),
        };
      })
    );
  };

  // Remove product
  const removeFromCart = (id) => {
    setCart((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  // Clear cart
  const clearCart = () => setCart([]);

  // Calculations
  const itemCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        loaded,
        itemCount,
        subtotal,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}
