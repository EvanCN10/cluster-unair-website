import React from "react";
import Image from "next/image";
import Link from "next/link";

const ProductHero = () => {
  return (
    <section className="w-full flex justify-center">
      <div className="w-full max-w-[1440px] min-h-[900px] flex items-center justify-between px-10 pt-[180px] pb-[120px] gap-5">
        {/* Left Content */}
        <div className="flex flex-col items-start gap-[23px] w-[600px] max-w-[600px]">
          {/* Heading */}
          <h1 className="text-h2-clientNumber font-bold font-heading leading-[61.6px] tracking-[1px] uppercase text-primary-text">
            MASTER DATA STRATEGY THROUGH OUR BOOKS
          </h1>

          {/* Description */}
          <div className="opacity-90 pb-[25px]">
            <p className="text-[18px] font-spartan leading-[28.8px] text-white">
              Pahami dunia data jadi lebih mudah lewat koleksi buku pilihan kami.
              Mulai dari cara analisis yang simpel sampai teknik survei yang
              tepat, setiap buku kami rancang supaya Anda bisa mengolah data
              dengan akurat untuk bantu bisnis makin maju.
            </p>
          </div>

          {/* CTA Button */}
          <Link
            href="https://clicky.id/clusterunair"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[15px] bg-linear-to-b from-button1-bg-1 to-button1-bg-2 border-4 border-maroon shadow-[0px_4px_20px_rgba(255,152,0,0.3)] flex items-center justify-center px-14 py-5 text-[20px] font-bold font-body tracking-[1px] uppercase text-button-text transition-all duration-300 hover:shadow-[0px_6px_30px_rgba(255,152,0,0.5)] hover:scale-[1.02]"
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
          className="w-[680px] h-[600px] object-cover rounded-photo"
          priority
        />
      </div>
    </section>
  );
};

export default ProductHero;