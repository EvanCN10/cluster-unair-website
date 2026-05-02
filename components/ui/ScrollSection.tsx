"use client";

import React, { useRef, useState, useSyncExternalStore } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { ScrollSectionProvider } from "@/components/ui/ScrollSectionContext";
import { cn } from "@/lib/utils";

type ScrollSectionProps = {
  children: React.ReactNode;
  className?: string;
  /** When false: only fades/moves in; never fades out while leaving viewport. */
  fadeOut?: boolean;
};

// Scroll animation tuning (scroll-driven, not time-driven)
// Increase FADE_IN_END to make fade-in take longer while scrolling.
// Decrease FADE_OUT_START to make fade-out start earlier.
const FADE_IN_END = 0.28;
const FADE_OUT_START = 0.72;
const TRAVEL_Y = 56;

const ScrollSection = ({ children, className, fadeOut = true }: ScrollSectionProps) => {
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
    fadeOut ? [0, FADE_IN_END, FADE_OUT_START, 1] : [0, FADE_IN_END, 1],
    fadeOut ? [0, 1, 1, 0] : [0, 1, 1],
  );
  const y = useTransform(
    scrollYProgress,
    fadeOut ? [0, FADE_IN_END, FADE_OUT_START, 1] : [0, FADE_IN_END, 1],
    fadeOut ? [TRAVEL_Y, 0, 0, -TRAVEL_Y] : [TRAVEL_Y, 0, 0],
  );

  return (
    <motion.div
      ref={sectionRef}
      className={cn("relative", className)}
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
