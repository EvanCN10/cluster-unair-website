"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";

import { cn } from "@/lib/utils";

type TeamsCarouselProps = {
  children: React.ReactNode;
  className?: string;
};

const TeamsCarousel = ({ children, className }: TeamsCarouselProps) => {
  const slides = useMemo(
    () => React.Children.toArray(children).filter(React.isValidElement),
    [children],
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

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

  const goPrev = () => {
    setDirection(-1);
    setActiveIndex((current) =>
      slides.length === 0 ? 0 : (current - 1 + slides.length) % slides.length,
    );
  };

  const goNext = () => {
    setDirection(1);
    setActiveIndex((current) =>
      slides.length === 0 ? 0 : (current + 1) % slides.length,
    );
  };

  const goTo = (index: number) => {
    if (slides.length === 0) return;
    if (index === activeIndex) return;
    if (index < 0 || index >= slides.length) return;

    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  return (
    <div
      className={cn(
        "w-full max-w-360 mx-auto px-4 sm:px-6 xl:px-0 flex flex-col items-center gap-6 sm:gap-8 mb-12 lg:mb-20",
        className,
      )}
    >
      {/* Title */}
      <div className="w-full flex flex-col items-center">
        <div className="text-center text-orange-200 font-bold font-['Montserrat'] [text-shadow:_0px_5px_0px_rgb(0_0_0_/_1.00)] text-4xl sm:text-5xl xl:text-6xl">
          Our Teams
        </div>
      </div>

      {/* Carousel */}
      <div className="w-full flex flex-col items-center gap-4 sm:gap-6">
        <div className="w-full flex items-center gap-4 md:gap-6 justify-center">
          {/* Side controls (tablet+) */}
          <motion.button
            type="button"
            aria-label="Previous"
            onClick={goPrev}
            variants={buttonVariants}
            initial="rest"
            whileHover="hover"
            whileTap={{ scale: 0.95 }}
            transition={{ type: "tween", duration: 0.18 }}
            className="hidden md:inline-flex w-14 h-14 cursor-pointer bg-white/5 rounded-full shadow-[0px_5px_5px_0px_rgba(0,0,0,0.25)] outline-1 outline-offset-[-0.98px] outline-white/20 backdrop-blur-[5.89px] justify-center items-center"
          >
            <motion.span
              initial={false}
              variants={chevronLeftVariants}
              transition={{ type: "tween", duration: 0.18 }}
            >
              <ChevronLeft size={28} />
            </motion.span>
          </motion.button>

          {/* Card (height is locked per breakpoint) */}
          <div className="w-full max-w-[1068] md:flex-1 flex justify-center">
            <div className="relative w-full xl:max-w-[1068px] h-[700px] sm:h-[640px] md:h-[560px] xl:h-[513.25px] bg-gradient-to-br from-black/20 via-rose-950/20 to-black/20 rounded-[28px] sm:rounded-[34px] xl:rounded-[40px] shadow-[0px_15px_10px_0px_rgba(0,0,0,0.30),inset_0px_0.8899999856948853px_0px_0.8899999856948853px_rgba(255,255,255,0.10)] outline-[10px] sm:outline-[12px] xl:outline-[15px] outline-offset-[-10px] sm:outline-offset-[-12px] xl:outline-offset-[-15px] outline-red-950 backdrop-blur-[2.50px] overflow-hidden">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={activeIndex}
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
                    opacity: {
                      type: "tween",
                      ease: "easeOut",
                      duration: 0.28,
                    },
                  }}
                  className="w-full h-full"
                >
                  <div className="w-full h-full overflow-x-hidden overflow-y-auto px-6 py-6 sm:px-8 sm:py-7 xl:px-11 xl:py-7">
                    {slides[activeIndex] ?? null}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <motion.button
            type="button"
            aria-label="Next"
            onClick={goNext}
            variants={buttonVariants}
            initial="rest"
            whileHover="hover"
            whileTap={{ scale: 0.95 }}
            transition={{ type: "tween", duration: 0.18 }}
            className="hidden md:inline-flex w-14 h-14 cursor-pointer bg-white/5 rounded-full shadow-[0px_5px_5px_0px_rgba(0,0,0,0.25)] outline-1 outline-offset-[-0.98px] outline-white/20 backdrop-blur-[5.89px] justify-center items-center"
          >
            <motion.span
              initial={false}
              variants={chevronRightVariants}
              transition={{ type: "tween", duration: 0.18 }}
            >
              <ChevronLeft size={28} className="rotate-180" />
            </motion.span>
          </motion.button>
        </div>

        {/* Bottom controls (mobile) */}
        <div className="w-full flex items-center justify-center gap-4 md:hidden">
          <motion.button
            type="button"
            aria-label="Previous"
            onClick={goPrev}
            variants={buttonVariants}
            initial="rest"
            whileHover="hover"
            whileTap={{ scale: 0.95 }}
            transition={{ type: "tween", duration: 0.18 }}
            className="w-14 h-14 sm:w-16 sm:h-16 cursor-pointer bg-white/5 rounded-full shadow-[0px_5px_5px_0px_rgba(0,0,0,0.25)] outline-1 outline-offset-[-0.98px] outline-white/20 backdrop-blur-[5.89px] inline-flex justify-center items-center"
          >
            <motion.span
              initial={false}
              variants={chevronLeftVariants}
              transition={{ type: "tween", duration: 0.18 }}
            >
              <ChevronLeft size={28} />
            </motion.span>
          </motion.button>

          <motion.button
            type="button"
            aria-label="Next"
            onClick={goNext}
            variants={buttonVariants}
            initial="rest"
            whileHover="hover"
            whileTap={{ scale: 0.95 }}
            transition={{ type: "tween", duration: 0.18 }}
            className="w-14 h-14 sm:w-16 sm:h-16 cursor-pointer bg-white/5 rounded-full shadow-[0px_5px_5px_0px_rgba(0,0,0,0.25)] outline-1 outline-offset-[-0.98px] outline-white/20 backdrop-blur-[5.89px] inline-flex justify-center items-center"
          >
            <motion.span
              initial={false}
              variants={chevronRightVariants}
              transition={{ type: "tween", duration: 0.18 }}
            >
              <ChevronLeft size={28} className="rotate-180" />
            </motion.span>
          </motion.button>
        </div>

        {/* Bullets */}
        <div className="w-full inline-flex justify-center items-center gap-2.5">
          {slides.map((_, index) => {
            const isActive = index === activeIndex;
            return (
              <motion.button
                type="button"
                aria-label={`Go to team ${index + 1}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => goTo(index)}
                layout
                key={index}
                transition={{
                  type: "tween",
                  ease: [0.22, 1, 0.36, 1],
                  duration: 0.22,
                }}
                className={
                  isActive
                    ? "h-2 w-7 bg-white rounded-[89px] cursor-pointer"
                    : "h-2 w-2 bg-white/50 rounded cursor-pointer"
                }
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TeamsCarousel;
