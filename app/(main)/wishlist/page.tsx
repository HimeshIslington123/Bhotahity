
import type { Metadata } from "next";

import WishlistPage from "@/components/wishlist/WishlistPage";

export const metadata: Metadata = {
  title: "My Wishlist | Bhotahity",
  description: "View your favourite saved products.",
};

export default function Page() {
  return <WishlistPage />;
}
