import HeroSection from "@/components/sections/main/HeroSection";
import React from "react";
import Image from "next/image";
import mainBg from "@/public/background/main-bg.png";
import ClientsSection from "@/components/sections/main/ClientsSection";
import VisiMisiSection from "@/components/sections/main/VisiMisiSection";
import TeamsSection from "@/components/sections/main/TeamsSection";

const Home = () => {
  return (
    <div
      className="relative w-full overflow-x-hidden"
      style={{
        height: "calc(min(100vw, 1440px) * 3191.04 / 1440)",
        minHeight: 960,
      }}
    >
      {/* Background Image */}
      <div className="absolute inset-0 -z-10 overflow-hidden h-[3191.04]">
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
      <div className="relative z-10 flex justify-center">
        <HeroSection />
      </div>
      <div className="relative z-10 flex justify-center">
        <ClientsSection />
      </div>
      <div className="relative z-10 flex justify-center">
        <VisiMisiSection />
      </div>
      <div className="relative z-10 flex justify-center">
        <TeamsSection />
      </div>
    </div>
  );
};

export default Home;
