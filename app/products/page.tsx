import React from "react";
import Image from "next/image";
import mainBg from "@/public/background/main-bg.png";
import ProductHero from "@/components/sections/products/ProductHero";
import LimitedOfferSection from "@/components/sections/products/LimitedOfferSection";
import ProductPortfolioSection from "@/components/sections/products/ProductPortfolioSection";

export default function Products() {
  return (
    <main className="relative w-full overflow-x-hidden min-h-screen">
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

      <div className="relative z-10 flex justify-center">
        <ProductHero />
      </div>
      <div className="relative z-10 flex justify-center">
        <LimitedOfferSection />
      </div>
      <div className="relative z-10 flex justify-center">
        <ProductPortfolioSection />
      </div>
    </main>
  );
}
