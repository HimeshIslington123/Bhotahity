
import { Truck, RefreshCcw, LockKeyhole, Headphones } from "lucide-react";

const benefits = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On orders over $49",
  },
  {
    icon: RefreshCcw,
    title: "Easy Returns",
    description: "30 days return policy",
  },
  {
    icon: LockKeyhole,
    title: "Secure Payments",
    description: "100% secure checkout",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "We're here to help",
  },
];

export default function BenefitsSection() {
  return (
    <section className="viva-container py-10">
      <div className="grid grid-cols-2 gap-7 border-y border-[#E5E5DF] py-8 md:grid-cols-4">
        {benefits.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.title} className="flex items-center gap-3">
              <Icon size={27} strokeWidth={1.5} className="shrink-0 text-[#064333]" />

              <div>
                <h3 className="text-xs font-semibold">{item.title}</h3>
                <p className="mt-1 text-[10px] text-[#777D76]">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
