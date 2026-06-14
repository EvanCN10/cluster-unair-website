import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import ProductHero from "@/components/sections/products/ProductHero";
import LimitedOfferSection from "@/components/sections/products/LimitedOfferSection";
import ProductPortfolioSection from "@/components/sections/products/ProductPortfolioSection";
import ScrollSection from "@/components/ui/ScrollSection";

export const metadata: Metadata = {
  title: "Buku & E-book Statistik — SEM-PLS, Uji Asumsi Klasik, ANOVA",
  description:
    "Koleksi buku dan e-book statistik dari Cluster HIMASTA UNAIR: panduan SEM-PLS, Uji Asumsi Klasik, dan Uji ANOVA. Lengkap dengan video tutorial dan file data latihan.",
  alternates: {
    canonical: "https://www.clusterunair.com/products",
  },
  openGraph: {
    url: "https://www.clusterunair.com/products",
  },
};

export default function Products() {
  return (
    <main className="relative w-full min-h-screen">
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

      <ScrollSection className="relative z-10 flex justify-center">
        <ProductHero />
      </ScrollSection>

      <ScrollSection className="relative z-10 flex justify-center">
        <LimitedOfferSection />
      </ScrollSection>

      <ScrollSection className="relative z-10 flex justify-center">
        <ProductPortfolioSection />
      </ScrollSection>
    </main>
  );
}
