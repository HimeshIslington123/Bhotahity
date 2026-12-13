
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const banners = [
  {
    label: "THE NEW EDIT",
    title: "Fresh Styles Just In",
    image: "/images/categories/clothing.jpg",
    href: "/new-arrivals",
    bg: "#E3EBD9",
  },
  {
    label: "HOME REFRESH",
    title: "Make Your Space Better",
    image: "/images/categories/bags.jpg",
    href: "/categories/home-living",
    bg: "#F2E8D8",
  },
  {
    label: "TECH ESSENTIALS",
    title: "Upgrade Your Life",
     image: "/images/categories/food.jpg",
    href: "/categories/electronics",
    bg: "#DFEAF0",
  },
];

export default function PromotionalBanners() {
  return (
    <section className="viva-container py-7">
      <div className="grid gap-4 md:grid-cols-3">
        {banners.map((banner) => (
          <Link
            href={banner.href}
            key={banner.label}
            style={{ backgroundColor: banner.bg }}
            className="group relative flex min-h-[180px] items-center overflow-hidden rounded-xl p-6"
          >
            <div className="relative z-10 max-w-[55%]">
              <p className="text-[9px] font-bold tracking-[0.2em]">
                {banner.label}
              </p>

              <h3 className="viva-heading mt-3 text-xl font-bold leading-tight text-[#064333] md:text-2xl">
                {banner.title}
              </h3>

              <span className="mt-5 flex items-center gap-2 text-xs font-semibold text-[#064333]">
                Shop Now <ArrowRight size={15} />
              </span>
            </div>

            <div className="absolute inset-y-0 right-0 w-[52%]">
              <Image
                src={banner.image}
                alt={banner.title}
                fill
                sizes="33vw"
                className="object-cover object-center transition duration-500 group-hover:scale-105"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
