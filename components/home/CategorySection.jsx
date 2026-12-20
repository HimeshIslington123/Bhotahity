
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/categories";

export default function CategorySection() {
  return (
    <section className="viva-container py-12">

      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="viva-heading text-2xl md:text-3xl">
            Shop by Categories
          </h2>
          <p className="mt-2 text-sm text-[#777D76]">
            Explore products across our collections.
          </p>
        </div>

        <Link
          href="/categories"
          className="flex items-center gap-2 text-xs font-semibold text-[#064333] hover:underline"
        >
          Explore All <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-5 sm:grid-cols-5 md:grid-cols-6">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <Link
              key={category.slug}
              href={
                category.slug === "categories"
                  ? "/categories"
                  : `/categories/${category.slug}`
              }
              className="group flex flex-col items-center text-center"
            >
              <div
                style={{ backgroundColor: category.color }}
                className="flex h-16 w-16 items-center justify-center rounded-full border border-transparent transition duration-300 group-hover:-translate-y-1 group-hover:border-[#064333]/20 md:h-20 md:w-20"
              >
                <Icon
                  size={29}
                  strokeWidth={1.5}
                  className="text-[#064333] transition group-hover:scale-110"
                />
              </div>

              <span className="mt-3 text-[11px] font-medium text-[#202923] md:text-xs">
                {category.name}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
