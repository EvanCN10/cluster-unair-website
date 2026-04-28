"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";

type VisiMisiCarouselProps = {
  children: React.ReactNode;
};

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

const VisiMisiCarousel = ({ children }: VisiMisiCarouselProps) => {
  const slides = useMemo(() => React.Children.toArray(children), [children]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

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

  return (
    <div className="w-full flex flex-col items-center gap-4 sm:gap-6 md:flex-row md:items-center md:justify-between md:gap-4 xl:gap-6">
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
        className="hidden md:inline-flex w-16 h-16 xl:w-28 xl:h-28 cursor-pointer bg-white/5 rounded-full xl:rounded-[67px] shadow-[0px_5px_5px_0px_rgba(0,0,0,0.25)] outline-solid outline-1 -outline-offset-1 outline-white/20 backdrop-blur-[6px] justify-center items-center"
      >
        <motion.span
          initial={false}
          variants={chevronLeftVariants}
          transition={{ type: "tween", duration: 0.18 }}
        >
          <ChevronLeft className="w-10 h-10 xl:w-15 xl:h-15" />
        </motion.span>
      </motion.button>

      {/* Card */}
      <div className="relative w-full md:flex-1 md:min-w-0 h-150 sm:h-140 md:h-130 overflow-hidden bg-linear-to-br from-black/20 via-rose-950/0 to-black/20 rounded-lg shadow-[0px_21.671974182128906px_54.17993927001953px_0px_rgba(0,0,0,0.50),inset_0px_1px_0px_1px_rgba(0,0,0,0.25)] outline-solid outline-2 outline-offset-[-1.08px] outline-white/10 backdrop-blur-[2.50px] xl:w-[1068.43px] xl:h-[529.88px]">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={activeIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "tween", ease: [0.22, 1, 0.36, 1], duration: 0.38 },
              opacity: { type: "tween", ease: "easeOut", duration: 0.28 },
            }}
            className="w-full h-full"
          >
            <div className="w-full h-full overflow-x-hidden overflow-y-auto">
              {slides[activeIndex] ?? null}
            </div>
          </motion.div>
        </AnimatePresence>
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
        className="hidden md:inline-flex w-16 h-16 xl:w-28 xl:h-28 cursor-pointer bg-white/5 rounded-full xl:rounded-[67px] shadow-[0px_5px_5px_0px_rgba(0,0,0,0.25)] outline-solid outline-1 -outline-offset-1 outline-white/20 backdrop-blur-[6px] justify-center items-center"
      >
        <motion.span
          initial={false}
          variants={chevronRightVariants}
          transition={{ type: "tween", duration: 0.18 }}
        >
          <ChevronLeft className="w-10 h-10 xl:w-15 xl:h-15 rotate-180" />
        </motion.span>
      </motion.button>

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
          className="w-14 h-14 sm:w-16 sm:h-16 cursor-pointer bg-white/5 rounded-full shadow-[0px_5px_5px_0px_rgba(0,0,0,0.25)] outline-solid outline-1 -outline-offset-1 outline-white/20 backdrop-blur-[6px] inline-flex justify-center items-center"
        >
          <motion.span
            initial={false}
            variants={chevronLeftVariants}
            transition={{ type: "tween", duration: 0.18 }}
          >
            <ChevronLeft className="w-8 h-8 sm:w-10 sm:h-10" />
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
          className="w-14 h-14 sm:w-16 sm:h-16 cursor-pointer bg-white/5 rounded-full shadow-[0px_5px_5px_0px_rgba(0,0,0,0.25)] outline-solid outline-1 -outline-offset-1 outline-white/20 backdrop-blur-[6px] inline-flex justify-center items-center"
        >
          <motion.span
            initial={false}
            variants={chevronRightVariants}
            transition={{ type: "tween", duration: 0.18 }}
          >
            <ChevronLeft className="w-8 h-8 sm:w-10 sm:h-10 rotate-180" />
          </motion.span>
        </motion.button>
      </div>
    </div>
  );
};

export default VisiMisiCarousel;
