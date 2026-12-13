
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Tag, Heart } from "lucide-react";

export default function HeroBanner() {
  return (
    <section className="viva-container pt-7">
      <div className="relative flex min-h-[390px] items-center overflow-hidden rounded-2xl bg-[#EEE8D6] md:min-h-[475px]">

        <Image
         src="/images/categories/furniture.jpg"
          alt="VIVA lifestyle collection featuring travel and everyday essentials"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#F3EBD9] via-[#F3EBD9]/90 to-transparent md:w-[65%]" />

        <div className="relative z-10 max-w-xl px-7 py-12 md:px-12 lg:px-16">
          <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.22em] text-[#064333]">
            ● A Little Upgrade. A Better Everyday.
          </p>

         <h2 className="viva-heading text-5xl leading-[1.08] text-[#064333] md:text-7xl">
  Elevate Your
  <br />
  Everyday
</h2>

          <p className="mt-6 max-w-sm text-sm leading-7 text-[#69685C]">
            Discover quality products across every category —
            made for the way you live.
          </p>

          <Link
            href="/shop"
            className="mt-7 inline-flex items-center gap-7 rounded-lg bg-[#064333] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#033528]"
          >
            Shop Now
            <ArrowRight size={19} />
          </Link>

          <div className="mt-10 flex flex-wrap gap-5 text-[10px] font-medium text-[#363D32]">
            <span className="flex items-center gap-2">
              <ShieldCheck size={16} /> Premium Quality
            </span>
            <span className="flex items-center gap-2">
              <Tag size={16} /> Great Prices
            </span>
            <span className="flex items-center gap-2">
              <Heart size={16} /> Trusted by Customers
            </span>
          </div>
        </div>

        <div className="absolute right-6 top-6 hidden rounded-xl bg-white/90 px-6 py-5 text-center shadow-sm backdrop-blur-sm sm:block">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#064333]">
            Summer Sale
          </p>
          <p className="mt-2 text-xs text-[#064333]">
            UP TO <strong className="text-3xl">40%</strong> OFF
          </p>
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-2">
        <span className="h-1.5 w-6 rounded-full bg-[#064333]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#D5D5CE]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#D5D5CE]" />
      </div>
    </section>
  );
}
