"use client";

import React from "react";
import { MotionConfig, motion } from "framer-motion";

const FLOAT_DURATION = 5.2;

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
      <motion.img
        {...floatY(10, 0)}
        src="/images/pages/main/graph-bullet.svg"
        alt=""
        style={{ willChange: "transform" }}
        className="-left-4 top-[500.65px] absolute pointer-events-none"
      />

      <motion.img
        {...floatY(14, 0.4)}
        src="/images/pages/main/pie-chart-visi.svg"
        alt=""
        style={{ willChange: "transform" }}
        className="w-40 h-40 left-[1145.22px] -top-26 absolute origin-top-left pointer-events-none"
      />
    </MotionConfig>
  );
};

export default ClientFloatingDecorations;
