
import HeroBanner from "@/components/home/HeroBanner";
import CategorySection from "@/components/home/CategorySection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import PromotionalBanners from "@/components/home/PromotionalBanners";
import Testimonials from "@/components/home/Testimonials";
import Newsletter from "@/components/home/Newsletter";
import BenefitsSection from "@/components/home/BenefitsSection";

export const metadata = {
  title: "VIVA – Discover Products You'll Love",
  description:
    "Shop electronics, fashion, beauty, home and lifestyle products at VIVA. Discover new arrivals, great deals and quality products.",
};

export default function HomePage() {
  return (
    <main>
      <HeroBanner />
      <CategorySection />
      <FeaturedProducts />
      <PromotionalBanners />
      <Testimonials />
      <Newsletter />
      <BenefitsSection />
    </main>
  );
}
