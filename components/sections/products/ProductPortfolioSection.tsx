"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import { motion } from "framer-motion";
import { products } from "@/constants/product";

const ProductPortfolioSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsPerView = 3;

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      Math.min(products.length - cardsPerView, prev + 1)
    );
  };

  const visibleProducts = products.slice(
    currentIndex,
    currentIndex + cardsPerView
  );

  return (
    <section className="w-full flex justify-center px-10 py-section">
      <div className="relative w-full max-w-360">
        {/* Title */}
        <div className="w-full py-1 flex flex-col items-center mb-8">
          <h2 className="text-center text-primary-text text-4xl font-bold font-heading uppercase tracking-widest">
            Our Product Portfolio
          </h2>
        </div>

        {/* Carousel Row */}
        <div className="relative z-10 flex items-center gap-8">
          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="shrink-0 w-14 h-14 bg-white/5 rounded-3xl shadow-[0px_5px_5px_0px_rgba(0,0,0,0.25)] outline-1 outline-offset-[-0.98px] outline-white/20 backdrop-blur-[5.89px] flex justify-center items-center hover:bg-white/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Previous products"
          >
            <ChevronLeft className="w-6 h-6 text-white" strokeWidth={2} />
          </button>

          {/* Cards Container - 3 Columns */}
          <div className="relative flex-1 flex flex-row items-stretch gap-8">
            {/* Decorative Icons */}
            <motion.div
              className="absolute opacity-50 rotate-[21.32deg] z-0 pointer-events-none"
              style={{ top: '-48px', right: '-48px' }}
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src="/icons/Triangle.svg"
                alt=""
                width={96}
                height={96}
                aria-hidden="true"
              />
            </motion.div>
            <motion.div
              className="absolute opacity-50 z-0 pointer-events-none"
              style={{ bottom: '-48px', left: '-48px' }}
              animate={{ y: [0, 14, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
            >
              <Image
                src="/icons/Circle.svg"
                alt=""
                width={96}
                height={96}
                aria-hidden="true"
              />
            </motion.div>
            {visibleProducts.map((product) => (
              <div
                key={product.id}
                className="flex-1 p-8 bg-pink-950/50 rounded-2xl outline-1 -outline-offset-1 outline-white/50 backdrop-blur-[1.50px] flex flex-col items-center"
              >
                {/* Book Image */}
                <div className="p-1 bg-amber-300/25 rounded-[10px] flex justify-center items-center gap-2.5">
                  {product.coverImage ? (
                    <Image
                      src={product.coverImage}
                      alt={product.title}
                      width={142}
                      height={200}
                      className="w-36 h-48 rounded-[10px] object-cover"
                    />
                  ) : (
                    <div className="w-36 h-48 rounded-[10px] bg-gray-700/50 flex items-center justify-center">
                      <span className="text-white/30 text-sm">
                        Coming Soon
                      </span>
                    </div>
                  )}
                </div>

                {/* Title */}
                <div className="self-stretch pt-6 pb-4 flex flex-col items-start">
                  <div className="self-stretch pt-0.5 pb-0.75 flex flex-col items-start">
                    <h3 className="self-stretch text-primary-text text-2xl font-bold font-heading">
                      {product.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <div className="self-stretch h-24 relative">
                  <div className="w-80 absolute left-0 top-[-0.61px] flex flex-col items-start">
                    <p className="w-72 h-16 text-white/70 text-sm font-spartan leading-6">
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* Features List */}
                <div className="self-stretch pb-8 flex flex-col items-start">
                  <div className="self-stretch pb-3 flex flex-col items-start gap-3">
                    {product.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="self-stretch flex items-start gap-3"
                      >
                        <div className="w-4 h-4 pt-0.5 flex justify-center items-center shrink-0">
                          <Check
                            className="w-4 h-4 text-amber-300"
                            strokeWidth={2}
                          />
                        </div>
                        <div className="pt-px pb-0.5 flex flex-col items-start">
                          <span className="text-white text-sm font-['Nimbus_Sans']">
                            {feature}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Learn More Button */}
                <Link
                  href={product.learnMoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-stretch px-6 pt-3 pb-3.5 bg-red-800 rounded-2xl flex flex-col justify-center items-center hover:bg-red-700 transition-colors mt-auto"
                >
                  <span className="text-white text-sm font-bold font-body uppercase">
                    LEARN MORE
                  </span>
                </Link>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            disabled={currentIndex >= products.length - cardsPerView}
            className="shrink-0 w-14 h-14 bg-white/5 rounded-3xl shadow-[0px_5px_5px_0px_rgba(0,0,0,0.25)] outline-1 outline-offset-[-0.98px] outline-white/20 backdrop-blur-[5.89px] flex justify-center items-center hover:bg-white/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Next products"
          >
            <ChevronRight className="w-6 h-6 text-white" strokeWidth={2} />
          </button>
        </div>

        {/* Pagination Dots — always below cards */}
        <div className="relative z-10 flex justify-center items-center gap-2.5 mt-8">
          {Array.from({ length: Math.max(1, products.length - cardsPerView + 1) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'w-7 bg-white' : 'w-2 bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductPortfolioSection;
