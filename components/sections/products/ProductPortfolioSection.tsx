"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, CircleCheckBig } from "lucide-react";

import { products } from "@/constants/product";

const buttonVariants = {
  rest: { scale: 1 },
  hover: { scale: 1.06 },
};

const slideVariants = {
  enter: (dir: 1 | -1) => ({ x: dir === 1 ? 56 : -56, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: 1 | -1) => ({ x: dir === 1 ? -56 : 56, opacity: 0 }),
};

const chevronLeftVariants = {
  rest: { x: 0 },
  hover: { x: -4 },
};

const chevronRightVariants = {
  rest: { x: 0 },
  hover: { x: 4 },
};

const triangleFloatAnimation = {
  y: [0, -14, 0],
  x: [0, -5, 0],
  rotate: [21.32, 26, 21.32],
};

const circleFloatAnimation = {
  y: [0, 12, 0],
  x: [0, 6, 0],
  rotate: [0, -8, 0],
};

const getCardsPerView = (width: number) => {
  if (width >= 1024) return 3;
  if (width >= 768) return 2;
  return 1;
};

type Product = (typeof products)[number];

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <div className="h-full p-6 sm:p-7 lg:p-8 bg-pink-950/50 rounded-2xl outline-1 -outline-offset-1 outline-white/50 backdrop-blur-[1.50px] flex flex-col items-center">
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
            <span className="text-white/30 text-sm">Coming Soon</span>
          </div>
        )}
      </div>

      <div className="self-stretch pt-6 pb-4 flex flex-col items-start">
        <div className="self-stretch pt-0.5 pb-0.75 flex flex-col items-start">
          <h3 className="self-stretch text-primary-text text-2xl font-bold font-heading">
            {product.title}
          </h3>
        </div>
      </div>

      <div className="self-stretch h-24 relative">
        <div className="w-full absolute left-0 top-[-0.61px] flex flex-col items-start">
          <p className="w-full h-full text-white/70 text-[18px] lg:text-sm font-spartan leading-6">
            {product.description}
          </p>
        </div>
      </div>

      <div className="self-stretch pb-8 flex flex-col items-start mt-2 md:mt-8 xl:mt-0">
        <div className="self-stretch pb-3 flex flex-col items-start gap-3">
          {product.features.map((feature, idx) => (
            <div key={idx} className="self-stretch flex items-center gap-3">
              <div className="w-4 h-4 flex justify-center items-center shrink-0">
                <CircleCheckBig
                  className="w-4 h-4 text-amber-300"
                  strokeWidth={2}
                />
              </div>
              <div className="flex flex-col items-start">
                <span className="text-white text-sm font-['Nimbus_Sans']">
                  {feature}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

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
  );
};

const ProductPortfolioSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [cardsPerView, setCardsPerView] = useState(1);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const update = () => setCardsPerView(getCardsPerView(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = useMemo(
    () => Math.max(0, products.length - cardsPerView),
    [cardsPerView],
  );

  const activeIndex = Math.min(currentIndex, maxIndex);
  const visibleProducts = products.slice(
    activeIndex,
    activeIndex + cardsPerView,
  );

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => {
      const safePrev = Math.min(prev, maxIndex);
      return Math.max(0, safePrev - 1);
    });
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => {
      const safePrev = Math.min(prev, maxIndex);
      return Math.min(maxIndex, safePrev + 1);
    });
  };

  return (
    <section className="w-full flex justify-center px-4 sm:px-6 lg:px-10 py-section">
      <div className="relative w-full max-w-360">
        <div className="w-full py-1 flex flex-col items-center mb-8">
          <h2 className="text-center text-primary-text text-4xl font-bold font-heading uppercase tracking-widest">
            Our Product Portfolio
          </h2>
        </div>

        <div className="w-full flex flex-col items-center gap-4 sm:gap-6 md:flex-row md:items-center md:justify-between md:gap-6 relative z-10">
          <motion.button
            type="button"
            aria-label="Previous products"
            onClick={handlePrev}
            disabled={activeIndex === 0}
            variants={buttonVariants}
            initial="rest"
            whileHover="hover"
            whileTap={{ scale: 0.95 }}
            transition={{ type: "tween", duration: 0.18 }}
            className="hidden md:inline-flex shrink-0 w-14 h-14 bg-white/5 rounded-3xl shadow-[0px_5px_5px_0px_rgba(0,0,0,0.25)] outline-1 outline-offset-[-0.98px] outline-white/20 backdrop-blur-[5.89px] justify-center items-center hover:bg-white/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            <motion.span
              initial={false}
              variants={chevronLeftVariants}
              transition={{ type: "tween", duration: 0.18 }}
            >
              <ChevronLeft className="w-6 h-6 text-white" strokeWidth={2} />
            </motion.span>
          </motion.button>

          <div className="relative w-full md:flex-1 md:min-w-0">
            <motion.div
              className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 opacity-50 z-0 pointer-events-none"
              animate={prefersReducedMotion ? { y: 0, x: 0, rotate: 21.32 } : triangleFloatAnimation}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 5.4,
                      ease: "easeInOut",
                      repeat: Infinity,
                    }
              }
              aria-hidden="true"
            >
              <Image
                src="/icons/Triangle.svg"
                alt=""
                width={96}
                height={96}
                className="rotate-[21.32deg]"
                aria-hidden="true"
              />
            </motion.div>
            <motion.div
              className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 opacity-50 z-0 pointer-events-none"
              animate={prefersReducedMotion ? { y: 0, x: 0, rotate: 0 } : circleFloatAnimation}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 4.8,
                      ease: "easeInOut",
                      repeat: Infinity,
                      delay: 0.45,
                    }
              }
              aria-hidden="true"
            >
              <Image
                src="/icons/Circle.svg"
                alt=""
                width={96}
                height={96}
                aria-hidden="true"
              />
            </motion.div>

            <div className="relative z-10 overflow-hidden">
              <div
                aria-hidden="true"
                className="grid items-stretch gap-5 sm:gap-6 lg:gap-8 opacity-0 pointer-events-none select-none"
                style={{
                  gridTemplateColumns: `repeat(${cardsPerView}, minmax(0, 1fr))`,
                }}
              >
                {visibleProducts.map((product) => (
                  <div key={product.id} className="min-w-0">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>

              <AnimatePresence initial={false} custom={direction} mode="sync">
                <motion.div
                  key={`${activeIndex}-${cardsPerView}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: {
                      type: "tween",
                      ease: [0.22, 1, 0.36, 1],
                      duration: 0.38,
                    },
                    opacity: { type: "tween", ease: "easeOut", duration: 0.28 },
                  }}
                  className="absolute inset-0 will-change-transform"
                >
                  <div
                    className="grid items-stretch gap-5 sm:gap-6 lg:gap-8"
                    style={{
                      gridTemplateColumns: `repeat(${cardsPerView}, minmax(0, 1fr))`,
                    }}
                  >
                    {visibleProducts.map((product) => (
                      <div key={product.id} className="min-w-0">
                        <ProductCard product={product} />
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <motion.button
            type="button"
            aria-label="Next products"
            onClick={handleNext}
            disabled={activeIndex >= maxIndex}
            variants={buttonVariants}
            initial="rest"
            whileHover="hover"
            whileTap={{ scale: 0.95 }}
            transition={{ type: "tween", duration: 0.18 }}
            className="hidden md:inline-flex shrink-0 w-14 h-14 bg-white/5 rounded-3xl shadow-[0px_5px_5px_0px_rgba(0,0,0,0.25)] outline-1 outline-offset-[-0.98px] outline-white/20 backdrop-blur-[5.89px] justify-center items-center hover:bg-white/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            <motion.span
              initial={false}
              variants={chevronRightVariants}
              transition={{ type: "tween", duration: 0.18 }}
            >
              <ChevronRight className="w-6 h-6 text-white" strokeWidth={2} />
            </motion.span>
          </motion.button>

          <div className="w-full flex items-center justify-center gap-4 md:hidden">
            <motion.button
              type="button"
              aria-label="Previous products"
              onClick={handlePrev}
              disabled={activeIndex === 0}
              variants={buttonVariants}
              initial="rest"
              whileHover="hover"
              whileTap={{ scale: 0.95 }}
              transition={{ type: "tween", duration: 0.18 }}
              className="w-14 h-14 sm:w-16 sm:h-16 bg-white/5 rounded-full shadow-[0px_5px_5px_0px_rgba(0,0,0,0.25)] outline-1 outline-offset-[-0.98px] outline-white/20 backdrop-blur-[5.89px] inline-flex justify-center items-center hover:bg-white/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <motion.span
                initial={false}
                variants={chevronLeftVariants}
                transition={{ type: "tween", duration: 0.18 }}
              >
                <ChevronLeft className="w-8 h-8 text-white" strokeWidth={2} />
              </motion.span>
            </motion.button>

            <motion.button
              type="button"
              aria-label="Next products"
              onClick={handleNext}
              disabled={activeIndex >= maxIndex}
              variants={buttonVariants}
              initial="rest"
              whileHover="hover"
              whileTap={{ scale: 0.95 }}
              transition={{ type: "tween", duration: 0.18 }}
              className="w-14 h-14 sm:w-16 sm:h-16 bg-white/5 rounded-full shadow-[0px_5px_5px_0px_rgba(0,0,0,0.25)] outline-1 outline-offset-[-0.98px] outline-white/20 backdrop-blur-[5.89px] inline-flex justify-center items-center hover:bg-white/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <motion.span
                initial={false}
                variants={chevronRightVariants}
                transition={{ type: "tween", duration: 0.18 }}
              >
                <ChevronRight className="w-8 h-8 text-white" strokeWidth={2} />
              </motion.span>
            </motion.button>
          </div>
        </div>

        <div className="relative z-10 flex justify-center items-center gap-2.5 mt-8">
          {Array.from({ length: Math.max(1, maxIndex + 1) }).map((_, index) => (
            <button
              key={index}
              onClick={() => {
                if (index === activeIndex) return;
                setDirection(index > activeIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                index === activeIndex ? "w-7 bg-white" : "w-2 bg-white/50"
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
