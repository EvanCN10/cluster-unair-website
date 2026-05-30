import type { Metadata } from "next";
import OurServicesHero from "@/components/sections/ourservices/OurServicesHero";
import OurServicesSection from "@/components/sections/ourservices/OurServicesSection";
import ProcessFlowSection from "@/components/sections/ourservices/ProcessFlowSection";
import TestimonialsSection from "@/components/sections/ourservices/TestimonialsSection";
import FAQSection from "@/components/sections/ourservices/FAQSection";
import CTASection from "@/components/sections/ourservices/CTASection";
import ScrollSection from "@/components/ui/ScrollSection";

export const metadata: Metadata = {
  title: "Layanan Kami | Cluster HIMASTA UNAIR",
  description: "Layanan konsultasi data, analisis statistik, dan survei oleh Cluster HIMASTA Universitas Airlangga.",
};

const OurServicesPage = () => {
  return (
    <main
      className="relative bg-background bg-cover bg-top bg-no-repeat"
      style={{ backgroundImage: "url('/background/main-bg.avif')" }}
    >
      <ScrollSection fadeOut={false} className="relative z-10 flex justify-center">
        <OurServicesHero />
      </ScrollSection>

      <ScrollSection fadeOut={false} className="relative z-10 flex justify-center">
        <OurServicesSection />
      </ScrollSection>

      <ProcessFlowSection />

      <ScrollSection fadeOut={false} className="relative z-10 flex justify-center">
        <TestimonialsSection />
      </ScrollSection>

      <ScrollSection fadeOut={false} className="relative z-10 flex justify-center">
        <FAQSection />
      </ScrollSection>

      <ScrollSection fadeOut={false} className="relative z-10 flex justify-center">
        <CTASection />
      </ScrollSection>
    </main>
  );
};

export default OurServicesPage;
