
import { Truck, RotateCcw, ShieldCheck } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="bg-[#033528] text-white">
      <div className="mx-auto flex min-h-10 max-w-[1500px] items-center justify-center gap-5 px-4 text-[11px] tracking-wide md:gap-12 md:text-xs">
        <div className="flex items-center gap-2">
          <Truck size={15} />
          <span>Free Shipping on Orders Over $49</span>
        </div>

        <div className="hidden h-4 border-l border-white/25 md:block" />

        <div className="hidden items-center gap-2 sm:flex">
          <RotateCcw size={15} />
          <span>30-Day Easy Returns</span>
        </div>

        <div className="hidden h-4 border-l border-white/25 md:block" />

        <div className="hidden items-center gap-2 md:flex">
          <ShieldCheck size={15} />
          <span>Secure Payments</span>
        </div>
      </div>
    </div>
  );
}
