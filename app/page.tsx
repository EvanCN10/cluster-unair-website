import HeroSection from "@/components/sections/main/HeroSection";
import React from "react";
import Image from "next/image";
import mainBg from "@/public/background/main-bg.png";
import ClientsSection from "@/components/sections/main/ClientsSection";
import VisiMisiSection from "@/components/sections/main/VisiMisiSection";
import TeamsSection from "@/components/sections/main/TeamsSection";
import ScrollSection from "@/components/ui/ScrollSection";

const Home = () => {
  return (
    <div className="relative w-full min-h-[960px]">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src={mainBg}
          alt="main-background"
          placeholder="blur"
          quality={100}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Hero Section */}
      <ScrollSection className="relative z-10 flex justify-center">
        <HeroSection />
      </ScrollSection>

      <ScrollSection className="relative z-10 flex justify-center">
        <ClientsSection />
      </ScrollSection>

      <ScrollSection className="relative z-10 flex justify-center">
        <VisiMisiSection />
      </ScrollSection>

      <ScrollSection className="relative z-10 flex justify-center">
        <TeamsSection />
      </ScrollSection>
    </div>
  );
};

export default Home;
