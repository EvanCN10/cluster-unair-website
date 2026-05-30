"use client";

import React from "react";
import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";

const ICON_FLOAT_DURATION = 4.2;
const SMALL_FLOAT_DURATION = 5;

const ICON_FLOAT_DISTANCE = 14;
const ICON_FLOAT_DISTANCE_2 = 20;
const SMALL_FLOAT_DISTANCE = 12;

// Intro animation (first time user sees the floating UI)
const INTRO_SCALE_FROM = 0.42;
const INTRO_DURATION = 1.4;
const INTRO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HeroFloatingDecorations = () => {
  const floatYProps = (distance: number, duration: number) => ({
    initial: { y: 0 },
    animate: { y: [0, -distance, 0] },
    transition: {
      duration,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  });

  return (
    <MotionConfig reducedMotion="never">
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ scale: INTRO_SCALE_FROM, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: INTRO_DURATION, ease: INTRO_EASE }}
      >
        <div className="absolute inset-0 origin-top scale-[0.55] sm:scale-[0.7] md:scale-[0.85] xl:scale-100">
          {/* Large icons: hide on small screens to avoid collisions */}
          <motion.div
            {...floatYProps(ICON_FLOAT_DISTANCE, ICON_FLOAT_DURATION)}
            style={{ willChange: "transform" }}
            className="hidden lg:block absolute left-86.75 top-[599.34px] pointer-events-none"
          >
            <div className="w-40 h-40 p-3 origin-top-left rotate-[-10deg] bg-orange-200/0 inline-flex justify-start items-center gap-3 relative">
              <Image src="/images/pages/main/hero-icons/icon-sigma.svg" alt="" fill className="object-contain" />
            </div>
          </motion.div>

          <motion.div
            {...floatYProps(ICON_FLOAT_DISTANCE, ICON_FLOAT_DURATION)}
            style={{ willChange: "transform" }}
            className="hidden lg:block absolute right-86.75 top-143.5 pointer-events-none"
          >
            <div className="w-38 h-40 origin-top-left rotate-10 bg-orange-200/0 overflow-hidden relative">
              <Image src="/images/pages/main/hero-icons/icon-piechart.svg" alt="" fill className="object-contain" />
            </div>
          </motion.div>

          <motion.div
            {...floatYProps(ICON_FLOAT_DISTANCE_2, ICON_FLOAT_DURATION)}
            style={{ willChange: "transform" }}
            className="hidden lg:block absolute left-38.25 top-[549.70px] pointer-events-none"
          >
            <div className="w-36 h-36 origin-top-left bg-orange-200/0 overflow-hidden relative">
              <Image src="/images/pages/main/hero-icons/icon-chart.svg" alt="" fill className="object-contain" />
            </div>
          </motion.div>

          <motion.div
            {...floatYProps(ICON_FLOAT_DISTANCE_2, ICON_FLOAT_DURATION)}
            style={{ willChange: "transform" }}
            className="hidden lg:block absolute right-38.25 top-[549.70px] pointer-events-none"
          >
            <div className="w-36 h-36 origin-top-left bg-orange-200/0 overflow-hidden relative">
              <Image src="/images/pages/main/hero-icons/icon-table.svg" alt="" fill className="object-contain" />
            </div>
          </motion.div>

          {/* Small icons: always visible */}
          <motion.div
            {...floatYProps(SMALL_FLOAT_DISTANCE, SMALL_FLOAT_DURATION)}
            style={{ willChange: "transform" }}
            className="absolute left-4 top-[436.27px] pointer-events-none"
          >
            <div className="w-28 h-28 origin-top-left overflow-hidden relative">
              <Image src="/images/pages/main/hero-icons/small-graph.svg" alt="" fill className="object-contain" />
            </div>
          </motion.div>

          <motion.div
            {...floatYProps(SMALL_FLOAT_DISTANCE, SMALL_FLOAT_DURATION)}
            style={{ willChange: "transform" }}
            className="absolute right-4 top-[430.33px] pointer-events-none"
          >
            <img
              src="/images/pages/main/hero-icons/small-histo.svg"
              alt=""
              className="w-28 h-28 origin-top-left overflow-hidden"
            />
          </motion.div>

          <motion.div
            {...floatYProps(SMALL_FLOAT_DISTANCE, SMALL_FLOAT_DURATION)}
            style={{ willChange: "transform" }}
            className="absolute -left-4 top-[640.32px] pointer-events-none"
          >
            <div className="w-20 h-16 origin-top-left inline-flex flex-col justify-center items-center relative">
              <Image src="/images/pages/main/hero-icons/small-piechart.svg" alt="" fill className="object-contain" />
            </div>
          </motion.div>

          <motion.div
            {...floatYProps(SMALL_FLOAT_DISTANCE, SMALL_FLOAT_DURATION)}
            style={{ willChange: "transform" }}
            className="absolute -right-4 top-[617.86px] pointer-events-none"
          >
            <div className="w-28 h-24 origin-top-left rotate-[-4.46deg] inline-flex flex-col justify-center items-center relative">
              <Image src="/images/pages/main/hero-icons/small-sigma.svg" alt="" fill className="object-contain" />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </MotionConfig>
  );
};

export default HeroFloatingDecorations;
