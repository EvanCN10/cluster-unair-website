"use client";

import React, { useRef, useState, useSyncExternalStore } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { ScrollSectionProvider } from "@/components/ui/ScrollSectionContext";

type ScrollSectionProps = {
  children: React.ReactNode;
  className?: string;
};

// Scroll animation tuning (scroll-driven, not time-driven)
// Increase FADE_IN_END to make fade-in take longer while scrolling.
// Decrease FADE_OUT_START to make fade-out start earlier.
const FADE_IN_END = 0.28;
const FADE_OUT_START = 0.72;
const TRAVEL_Y = 56;

const ScrollSection = ({ children, className }: ScrollSectionProps) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [enterCount, setEnterCount] = useState(0);
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, FADE_IN_END, FADE_OUT_START, 1],
    [0, 1, 1, 0],
  );
  const y = useTransform(
    scrollYProgress,
    [0, FADE_IN_END, FADE_OUT_START, 1],
    [TRAVEL_Y, 0, 0, -TRAVEL_Y],
  );

  return (
    <motion.div
      ref={sectionRef}
      className={className}
      style={{ opacity: isClient ? opacity : 1, y: isClient ? y : 0 }}
      viewport={{ amount: 0.12 }}
      onViewportEnter={() => setEnterCount((c) => c + 1)}
    >
      <ScrollSectionProvider
        value={{ scrollYProgress, fadeInEnd: FADE_IN_END, enterCount }}
      >
        {children}
      </ScrollSectionProvider>
    </motion.div>
  );
};

export default ScrollSection;
