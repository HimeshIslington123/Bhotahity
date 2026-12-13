
import Link from "next/link";
import { LayoutGrid, ChevronDown, Truck } from "lucide-react";

const links = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "Deals", href: "/deals", sale: true },
  { name: "New Arrivals", href: "/new-arrivals" },
  { name: "Brands", href: "/brands" },
  { name: "Inspiration", href: "/inspiration" },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-40 border-b border-[#E8E8E2] bg-[#F7F6F2]/95 backdrop-blur">
      <div className="viva-container flex min-h-[62px] items-center justify-between gap-5">

      <Link
  href="/categories"
  className="flex items-center gap-3 rounded-lg bg-[#064333] px-5 py-3 text-xs font-medium !text-white transition hover:bg-[#033528]"
>
  <LayoutGrid size={17} className="text-white" />
  <span className="text-white">All Categories</span>
  <ChevronDown size={15} className="text-white" />
</Link>

        <div className="hidden flex-1 items-center gap-8 pl-5 lg:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="flex items-center gap-2 text-xs font-medium text-[#202923] transition hover:text-[#064333]"
            >
              {link.name}
              {link.sale && (
                <span className="rounded bg-[#FCE5E2] px-1.5 py-0.5 text-[9px] font-bold text-[#D65C5C]">
                  SALE
                </span>
              )}
            </Link>
          ))}
        </div>

        <Link
          href="/track-order"
          className="flex items-center gap-2 text-xs font-medium hover:text-[#064333]"
        >
          <Truck size={18} />
          <span>Track Order</span>
        </Link>
      </div>
    </nav>
  );
}
