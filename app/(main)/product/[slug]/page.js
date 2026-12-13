
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { getProductBySlug } from "@/data/products";
import ProductPageContent from "@/components/product/ProductPageContent";

export default function ProductPage({ params }) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#F7F6F2]">
          <div className="viva-container py-20 text-center text-[#064333]">
            Loading product...
          </div>
        </main>
      }
    >
      <ProductPageContent params={params} />
    </Suspense>
  );
}
