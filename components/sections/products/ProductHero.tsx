import React from "react";
import Image from "next/image";
import Link from "next/link";

const ProductHero = () => {
  return (
    <section className="w-full flex justify-center">
      <div className="w-full max-w-[1440px] min-h-[680px] lg:min-h-[900px] flex flex-col lg:flex-row items-center lg:items-center justify-start lg:justify-between px-4 sm:px-6 lg:px-10 pt-28 sm:pt-36 lg:pt-[180px] pb-14 sm:pb-20 lg:pb-[120px] gap-10 lg:gap-5">
        {/* Left Content */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-6 w-full lg:w-[600px] lg:max-w-[600px]">
          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-h2-clientNumber font-bold font-heading leading-tight lg:leading-[61.6px] tracking-[1px] uppercase text-primary-text">
            MASTER DATA STRATEGY THROUGH OUR BOOKS
          </h1>

          {/* Description */}
          <div className="opacity-90 pb-4 sm:pb-6">
            <p className="text-base sm:text-[18px] font-spartan leading-relaxed sm:leading-[28.8px] text-white">
              Pahami dunia data jadi lebih mudah lewat koleksi buku pilihan
              kami. Mulai dari cara analisis yang simpel sampai teknik survei
              yang tepat, setiap buku kami rancang supaya Anda bisa mengolah
              data dengan akurat untuk bantu bisnis makin maju.
            </p>
          </div>

          {/* CTA Button */}
          <Link
            href="https://clicky.id/clusterunair"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto rounded-[15px] bg-linear-to-b from-button1-bg-1 to-button1-bg-2 border-4 border-maroon shadow-[0px_4px_20px_rgba(255,152,0,0.3)] flex items-center justify-center px-8 sm:px-14 py-4 sm:py-5 text-base sm:text-[20px] font-bold font-body tracking-[1px] uppercase text-button-text transition-all duration-300 hover:shadow-[0px_6px_30px_rgba(255,152,0,0.5)] hover:scale-[1.02]"
          >
            EXPLORE PRODUCTS
          </Link>
        </div>

        {/* Right Image */}
        <Image
          src="/images/pages/product/hero-product.png"
          alt="Cluster team studying together"
          width={680}
          height={600}
          sizes="(max-width: 1023px) 100vw, 680px"
          className="w-full max-w-[680px] h-auto object-cover rounded-photo"
          priority
        />
      </div>
    </section>
  );
};

export default ProductHero;
