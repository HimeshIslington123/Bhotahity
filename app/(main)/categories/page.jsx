
import Link from "next/link";
import { categories } from "@/data/categories";

export default function CategoriesPage() {
  return (
    <main className="viva-container py-12">

      <div className="mb-12">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#064333]">
          Explore VIVA
        </p>

        <h1 className="viva-heading text-3xl md:text-5xl">
          All Categories
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-7 text-[#777D76]">
          Discover something you love. Explore our collections
          and find products for every part of your lifestyle.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">

        {categories
          .filter((category) => category.slug !== "categories")
          .map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.slug}
                href={`/categories/${category.slug}`}
                className="group border border-[#EAEAE5] p-6 transition duration-300 hover:border-[#064333]/40 sm:p-8"
              >
                <div
                  style={{ backgroundColor: category.color }}
                  className="mb-6 flex h-16 w-16 items-center justify-center rounded-full transition duration-300 group-hover:scale-105"
                >
                  <Icon
                    size={29}
                    strokeWidth={1.5}
                    className="text-[#064333]"
                  />
                </div>

                <h2 className="text-base font-semibold text-[#202923]">
                  {category.name}
                </h2>

                <p className="mt-2 text-xs text-[#777D76]">
                  Explore Collection →
                </p>
              </Link>
            );
          })}

      </div>
    </main>
  );
}
