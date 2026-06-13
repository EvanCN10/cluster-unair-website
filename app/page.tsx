import HeroSection from "@/components/sections/main/HeroSection";
import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import ClientsSection from "@/components/sections/main/ClientsSection";
import VisiMisiSection from "@/components/sections/main/VisiMisiSection";
import TeamsSection from "@/components/sections/main/TeamsSection";
import ScrollSection from "@/components/ui/ScrollSection";

export const metadata: Metadata = {
  title: "Jasa Analisis Data, Konsultasi & Survei Profesional",
  description:
    "Cluster HIMASTA UNAIR menyediakan jasa analisis data, olah data statistik, konsultasi, dan survei profesional. Partner terpercaya untuk riset akademik, skripsi, tesis, dan kebutuhan bisnis di Surabaya.",
  alternates: {
    canonical: "https://www.clusterunair.com",
  },
  openGraph: {
    url: "https://www.clusterunair.com",
  },
};

const Home = () => {
  return (
    <main className="relative w-full min-h-[960px]">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src="/background/main-bg.avif"
          alt="main-background"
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
    </main>
  );
};

export default Home;
