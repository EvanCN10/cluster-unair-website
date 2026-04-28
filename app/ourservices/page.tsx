import OurServicesHero from "@/components/sections/ourservices/OurServicesHero";
import OurServicesSection from "@/components/sections/ourservices/OurServicesSection";
import ProcessFlowSection from "@/components/sections/ourservices/ProcessFlowSection";
import TestimonialsSection from "@/components/sections/ourservices/TestimonialsSection";
import FAQSection from "@/components/sections/ourservices/FAQSection";
import CTASection from "@/components/sections/ourservices/CTASection";

const OurServicesPage = () => {
  return (
    <main
      className="relative bg-background bg-cover bg-top bg-no-repeat"
      style={{ backgroundImage: "url('/background/main-bg.png')" }}
    >
      <OurServicesHero />
      <OurServicesSection />
      <ProcessFlowSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </main>
  );
};

export default OurServicesPage;
