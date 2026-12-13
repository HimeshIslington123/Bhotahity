
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Truck,
  PackageCheck,
  Factory,
} from "lucide-react";

export default function HeroBanner() {
  return (
    <section className="viva-container pt-6">
      <div className="relative grid min-h-[500px] overflow-hidden rounded-2xl bg-[#F1EBDC] md:grid-cols-[1.05fr_0.95fr]">

        {/* LEFT CONTENT */}
        <div className="relative z-10 flex flex-col justify-center px-7 py-14 md:px-10 lg:px-16">

          <div className="mb-7 inline-flex w-fit items-center gap-3 rounded-full border border-[#064333]/15 bg-white/60 px-4 py-2">
       
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#064333]">
              Nepal's Wholesale Marketplace
            </span>
          </div>

          <h1 className="max-w-xl text-[43px] font-extrabold leading-[1.08] tracking-[-0.04em] text-[#202923] md:text-[55px] lg:text-[64px]">
            Buy More.
            <br />
            <span className="text-[#064333]">
              Spend Less.
            </span>
            <br />
            Grow Bigger.
          </h1>

          <p className="mt-6 max-w-md text-sm leading-7 text-[#686D65] md:text-base">
            Your one-stop wholesale destination. Discover over
            100,000+ products directly from factories and importers
            across Nepal, all at competitive wholesale prices.
          </p>

          {/* BUTTONS */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/#categories"
              className="inline-flex items-center justify-center gap-4 rounded-lg bg-[#064333] px-7 py-4 text-sm font-bold !text-white shadow-lg shadow-[#064333]/15 transition duration-300 hover:-translate-y-1 hover:bg-[#033528] hover:shadow-xl"
              style={{ color: "#ffffff" }}
            >
              Explore Categories
              <ArrowRight size={18} />
            </Link>

            <span className="text-xs font-semibold text-[#064333]">
              100K+ Products
            </span>
          </div>

          {/* BENEFITS */}
          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-5 border-t border-[#064333]/15 pt-7">

            <div className="flex items-center gap-2">
              <Factory size={19} className="text-[#064333]" />
              <span className="text-xs font-semibold text-[#454B43]">
                Factory Direct
              </span>
            </div>

            <div className="flex items-center gap-2">
              <PackageCheck size={19} className="text-[#064333]" />
              <span className="text-xs font-semibold text-[#454B43]">
                Wholesale Prices
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Truck size={19} className="text-[#064333]" />
              <span className="text-xs font-semibold text-[#454B43]">
                Fast Delivery
              </span>
            </div>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative min-h-[340px] md:min-h-full">

          <Image
            src="/images/categories/furniture.jpg"
            alt="Wholesale products at Bhotahiti"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />

          {/* Subtle image overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#10271D]/40 via-transparent to-transparent" />

          {/* Product count badge */}
          <div className="absolute bottom-7 right-7 rounded-xl border border-white/40 bg-white/95 px-6 py-5 shadow-xl backdrop-blur-md">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#777D76]">
              Your Marketplace
            </p>
            <p className="mt-1 text-3xl font-extrabold tracking-tight text-[#064333]">
              100K+
            </p>
            <p className="text-xs font-medium text-[#777D76]">
              Products to Explore
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
