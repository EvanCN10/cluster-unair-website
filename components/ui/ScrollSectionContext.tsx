"use client";

import { createContext, useContext } from "react";
import type { MotionValue } from "framer-motion";

export type ScrollSectionContextValue = {
  scrollYProgress: MotionValue<number>;
  fadeInEnd: number;
  enterCount: number;
};

const ScrollSectionContext = createContext<ScrollSectionContextValue | null>(
  null,
);

export const ScrollSectionProvider = ScrollSectionContext.Provider;

export const useScrollSectionContext = () => {
  return useContext(ScrollSectionContext);
};
