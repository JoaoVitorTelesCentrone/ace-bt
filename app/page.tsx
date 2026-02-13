import { HeroSection } from "@/components/hero-section";
import { PromoTimer } from "@/components/promo-timer";
import { ProductSection } from "@/components/product-section";
import { ValuePropsSection } from "@/components/value-props-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { FinalCTASection } from "@/components/final-cta-section";
import { Footer } from "@/components/footer";
import { WhatsAppSticky } from "@/components/whatsapp-button";

export default function Page() {
  return (
    <main>
      <PromoTimer />
      <HeroSection />
      <ProductSection />
      <ValuePropsSection />
      {/* <TestimonialsSection /> */}
      <FinalCTASection />
      <Footer />
      <WhatsAppSticky />
    </main>
  );
}
