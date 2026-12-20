
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // Load saved wishlist
  useEffect(() => {
    try {
      const saved = localStorage.getItem("bhotahity-wishlist");

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setWishlist(parsed);
        }
      }
    } catch (error) {
      console.error("Wishlist loading error:", error);
    } finally {
      setLoaded(true);
    }
  }, []);

  // Save wishlist whenever it changes
  useEffect(() => {
    if (!loaded) return;

    try {
      localStorage.setItem(
        "bhotahity-wishlist",
        JSON.stringify(wishlist)
      );
    } catch (error) {
      console.error("Wishlist saving error:", error);
    }
  }, [wishlist, loaded]);

  // Check whether a product is favourite
  const isWishlisted = (productId) => {
    return wishlist.some(
      (item) => String(item.id) === String(productId)
    );
  };

  // Add or remove favourite
  const toggleWishlist = (product) => {
    if (!product?.id) return;

    setWishlist((current) => {
      const exists = current.some(
        (item) => String(item.id) === String(product.id)
      );

      if (exists) {
        return current.filter(
          (item) => String(item.id) !== String(product.id)
        );
      }

      return [...current, product];
    });
  };

  // Remove one product
  const removeFromWishlist = (productId) => {
    setWishlist((current) =>
      current.filter(
        (item) => String(item.id) !== String(productId)
      )
    );
  };

  // Remove all products
  const clearWishlist = () => {
    setWishlist([]);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        loaded,
        wishlistCount: wishlist.length,
        isWishlisted,
        toggleWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error(
      "useWishlist must be used inside WishlistProvider"
    );
  }

  return context;
}
