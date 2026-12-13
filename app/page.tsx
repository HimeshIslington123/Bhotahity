
import HeroBanner from "@/components/home/HeroBanner";
import CategorySection from "@/components/home/CategorySection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import PromotionalBanners from "@/components/home/PromotionalBanners";
import Testimonials from "@/components/home/Testimonials";
import Newsletter from "@/components/home/Newsletter";
import BenefitsSection from "@/components/home/BenefitsSection";

export const metadata = {
  title: "Bhotahiti | Nepal's First Online Wholesale Bazar",
  description:
    "Shop wholesale products directly from factories and importers across Nepal. Explore over 100,000 products with fast delivery at Bhotahiti.",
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
