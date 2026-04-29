"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const LimitedOfferSection = () => {
  return (
    <section className="w-full flex justify-center px-10 py-section">
      <div className="relative w-full max-w-360">
        {/* Decorative icons outside the card */}
        <motion.div
          className="absolute -top-10 -right-4 opacity-60 rotate-12 z-10 pointer-events-none"
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/icons/Phi.svg"
            alt=""
            width={100}
            height={100}
            aria-hidden="true"
          />
        </motion.div>
        <motion.div
          className="absolute -bottom-10 -left-4 opacity-60 -rotate-12 z-10 pointer-events-none"
          animate={{ y: [0, 14, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        >
          <Image
            src="/icons/Square.svg"
            alt=""
            width={100}
            height={100}
            aria-hidden="true"
          />
        </motion.div>

        {/* Main Card Container with Golden Gradient Border */}
        <div 
          className="relative rounded-3xl overflow-visible backdrop-blur-[5px] p-2.5"
          style={{
            background: 'linear-gradient(-84.4deg, #C5610C 0%, #F4CEB7 100%)'
          }}
        >
          <div className="relative rounded-[14px] overflow-hidden backdrop-blur-[5px] p-10 md:p-15 flex flex-col lg:flex-row items-center justify-between gap-5" style={{
            background: 'linear-gradient(94.53deg, #33030E 0%, #A03546 50%, #470D19 100%)',
            boxShadow: '0px 1px 0px 1px rgba(0, 0, 0, 0.25) inset, 0px 20px 40px rgba(0, 0, 0, 0.4) inset'
          }}>
            {/* Left Content */}
            <div className="flex flex-col items-start gap-5 flex-1 max-w-125">
              {/* Title */}
              <h2 className="text-[36px] font-bold font-heading leading-[43.2px] uppercase text-primary-text">
                EXCLUSIVE LIMITED-TIME<br/>OFFER
              </h2>

              {/* Description */}
              <p className="text-[18px] font-spartan leading-7 text-white/90 pb-3">
                Ingin tambah ilmu tapi tetap hemat? Sekarang waktu yang pas!
                Ambil penawaran harga spesial untuk setiap pembelian buku baru
                kami. Yuk, segera pilih buku incaranmu sebelum promonya habis!
              </p>

              {/* Buy Now Button */}
              <Link
                href="https://clicky.id/clusterunair/kutor-bundle-instrumen-asumsi-anova"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[15px] bg-linear-to-b from-button1-bg-1 to-button1-bg-2 border-2 border-maroon flex items-center justify-center px-8 py-3.75 text-[20px] font-bold font-body uppercase text-button-text transition-all duration-300 hover:shadow-[0px_4px_20px_rgba(255,152,0,0.5)] hover:scale-[1.02]"
              >
                BUY NOW
              </Link>
            </div>

            {/* Right - Bundle Sale Images */}
            <div className="flex items-center justify-end gap-5 shrink-0 w-169.5">
              <div className="w-[285.7px] h-[285.7px] rounded-[10px] overflow-hidden shadow-[0px_0px_4px_rgba(0,0,0,0.5)]">
                <Image
                  src="/images/pages/product/bundle-sale-1.png"
                  alt="Bundle Sale - Paket 1"
                  width={286}
                  height={286}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-[285.7px] h-[285.7px] rounded-[10px] overflow-hidden shadow-[0px_0px_4px_rgba(0,0,0,0.5)]">
                <Image
                  src="/images/pages/product/bundle-sale-2.png"
                  alt="Bundle Sale - Paket 2"
                  width={286}
                  height={286}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LimitedOfferSection;
