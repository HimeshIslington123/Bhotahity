
import Link from "next/link";
import {
  ShoppingBag,

} from "lucide-react";

const footerGroups = [
  {
    title: "Shop",
    links: [
      ["All Categories", "/categories"],
      ["New Arrivals", "/new-arrivals"],
      ["Best Sellers", "/shop"],
      ["Deals", "/deals"],
      ["Gift Cards", "/gift-cards"],
    ],
  },
  {
    title: "Customer Service",
    links: [
      ["Track Order", "/track-order"],
      ["Returns & Refunds", "/returns"],
      ["Shipping Info", "/shipping"],
      ["FAQ", "/faq"],
      ["Contact Us", "/contact"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Us", "/about"],
      ["Careers", "/careers"],
      ["Blog", "/inspiration"],
      ["Affiliate Program", "/affiliate"],
      ["Sustainability", "/sustainability"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#033528] text-white">
      <div className="viva-container grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-5">

        <div>
          <Link href="/" className="flex items-center gap-3">
            <ShoppingBag size={32} />
            <div>
              <h2 className="text-3xl font-bold">Bhotahiti.</h2>
              <p className="text-[9px] tracking-[0.3em]">LIVE BETTER</p>
            </div>
          </Link>

          <p className="mt-6 max-w-xs text-xs leading-6 text-white/65">
            Your one-stop shop for quality products across every category.
            Live better with Bhotahiti.
          </p>

        </div>

        {footerGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-6 text-sm font-semibold">{group.title}</h3>

            <ul className="space-y-4">
              {group.links.map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-xs text-white/65 transition hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="mb-6 text-sm font-semibold">Download Our App</h3>
          <p className="text-xs leading-6 text-white/65">
            Shop on the go with our mobile app.
          </p>

          <div className="mt-5 space-y-3">
            <div className="rounded-lg border border-white/30 px-4 py-3 text-xs">
              Download on the App Store
            </div>
            <div className="rounded-lg border border-white/30 px-4 py-3 text-xs">
              Get it on Google Play
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="viva-container flex flex-col justify-between gap-4 py-6 text-[10px] text-white/60 md:flex-row">
<p>© 2026 Bhotahiti. All rights reserved.</p>

          <div className="flex flex-wrap gap-6">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/cookies">Cookie Policy</Link>
          </div>

          <span>Nepal</span>
        </div>
      </div>
    </footer>
  );
}
