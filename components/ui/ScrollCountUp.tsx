"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { animate, useMotionValue, useMotionValueEvent } from "framer-motion";

import { useScrollSectionContext } from "@/components/ui/ScrollSectionContext";

type ScrollCountUpProps = {
  value: number;
  suffix?: string;
};

const COUNT_DURATION_SECONDS = 2.4;

const ScrollCountUp = ({ value, suffix = "+" }: ScrollCountUpProps) => {
  const scrollContext = useScrollSectionContext();
  const [current, setCurrent] = useState(0);
  const lastEnterCountRef = useRef(0);

  const count = useMotionValue(0);

  useMotionValueEvent(count, "change", (latest) => {
    const next = Math.round(latest);
    setCurrent(next);
  });

  const enterCount = scrollContext?.enterCount ?? 0;

  useEffect(() => {
    if (enterCount <= 0) return;
    if (enterCount === lastEnterCountRef.current) return;
    lastEnterCountRef.current = enterCount;

    count.set(0);

    const controls = animate(count, value, {
      duration: COUNT_DURATION_SECONDS,
      ease: [0.22, 1, 0.36, 1],
    });

    return () => {
      controls.stop();
    };
  }, [count, enterCount, value]);

  const text = useMemo(() => `${current}${suffix}`, [current, suffix]);

  // If used outside ScrollSection, just render the final number.
  if (!scrollContext) return <>{`${value}${suffix}`}</>;

  return <>{text}</>;
};

export default ScrollCountUp;
