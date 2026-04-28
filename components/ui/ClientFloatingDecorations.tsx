"use client";

import React from "react";
import { MotionConfig, motion } from "framer-motion";

const FLOAT_DURATION = 5.2;

// Intro animation (first time user sees the floating UI)
const INTRO_SCALE_FROM = 0.92;
const INTRO_DURATION = 1.15;
const INTRO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const floatY = (distance: number, delay = 0) => ({
  initial: { y: 0 },
  animate: { y: [0, -distance, 0] },
  transition: {
    duration: FLOAT_DURATION,
    repeat: Infinity,
    ease: "easeInOut" as const,
    delay,
  },
});

const ClientFloatingDecorations = () => {
  return (
    <MotionConfig reducedMotion="never">
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ scale: INTRO_SCALE_FROM, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: INTRO_DURATION, ease: INTRO_EASE }}
      >
        <motion.img
          {...floatY(10, 0)}
          src="/images/pages/main/graph-bullet.svg"
          alt=""
          style={{ willChange: "transform" }}
          className="hidden xl:block -left-4 top-[580.65px] absolute"
        />

        <motion.img
          {...floatY(14, 0.4)}
          src="/images/pages/main/pie-chart-visi.svg"
          alt=""
          style={{ willChange: "transform" }}
          className="hidden xl:block w-40 h-40 right-14 -top-4 absolute origin-top-left"
        />
      </motion.div>
    </MotionConfig>
  );
};

export default ClientFloatingDecorations;
