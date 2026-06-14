"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";

export type InfiniteLogoItem = {
  src: string;
  className: string;
  alt?: string;
};

type InfiniteLogoScrollProps = {
  logos: InfiniteLogoItem[];
  className?: string;
  /** Seconds for one full cycle (lower = faster). */
  durationSeconds?: number;
  /** Gap utility for spacing between logos (keeps your current design). */
  gapClassName?: string;
  /**
   * Extra spacing at the end of EACH logo set.
   * Use this to create a visible gap between the last logo of set-1 and the first logo of set-2
   * WITHOUT causing a blink (because both halves remain identical widths).
   * Example: "pr-36".
   */
  setEndGapClassName?: string;
  /** Enable click/drag to scrub left-right. */
  draggable?: boolean;
};

const InfiniteLogoScroll = ({
  logos,
  className,
  durationSeconds = 28,
  gapClassName = "gap-36",
  setEndGapClassName = "",
  draggable = true,
}: InfiniteLogoScrollProps) => {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const setRef = useRef<HTMLDivElement | null>(null);

  const setWidthRef = useRef(0);
  const xRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const prefersReducedMotionRef = useRef(false);
  const isVisibleRef = useRef(true);
  const startRafRef = useRef<(() => void) | null>(null);

  const isDraggingRef = useRef(false);
  const pointerStartXRef = useRef(0);
  const xStartRef = useRef(0);

  const applyTransform = () => {
    const track = trackRef.current;
    if (!track) return;
    track.style.transform = `translate3d(${xRef.current}px, 0, 0)`;
  };

  const normalizeX = () => {
    const w = setWidthRef.current;
    if (w <= 0) return;
    while (xRef.current <= -w) xRef.current += w;
    while (xRef.current > 0) xRef.current -= w;
  };

  const measureSetWidth = () => {
    const setEl = setRef.current;
    if (!setEl) return;
    const nextWidth = setEl.getBoundingClientRect().width;
    if (!Number.isFinite(nextWidth) || nextWidth <= 0) return;

    setWidthRef.current = nextWidth;
    normalizeX();
    applyTransform();
  };

  useEffect(() => {
    measureSetWidth();

    const setEl = setRef.current;
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(measureSetWidth)
        : null;
    if (setEl && ro) ro.observe(setEl);

    window.addEventListener("resize", measureSetWidth);
    return () => {
      window.removeEventListener("resize", measureSetWidth);
      ro?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [logos.length, gapClassName, setEndGapClassName]);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    prefersReducedMotionRef.current = mq.matches;

    const onChange = () => {
      prefersReducedMotionRef.current = mq.matches;
    };

    if (typeof mq.addEventListener === "function")
      mq.addEventListener("change", onChange);
    else mq.addListener(onChange);

    return () => {
      if (typeof mq.removeEventListener === "function")
        mq.removeEventListener("change", onChange);
      else mq.removeListener(onChange);
    };
  }, []);

  useEffect(() => {
    const tick = (time: number) => {
      if (!isVisibleRef.current) {
        rafRef.current = null;
        return;
      }
      if (lastTimeRef.current == null) lastTimeRef.current = time;
      const dtMs = time - lastTimeRef.current;
      lastTimeRef.current = time;

      const w = setWidthRef.current;
      if (
        w > 0 &&
        !isDraggingRef.current &&
        !prefersReducedMotionRef.current &&
        durationSeconds > 0
      ) {
        const speedPxPerSec = w / durationSeconds;
        xRef.current -= (dtMs / 1000) * speedPxPerSec;
        normalizeX();
        applyTransform();
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (rafRef.current != null) return;
      lastTimeRef.current = null;
      rafRef.current = window.requestAnimationFrame(tick);
    };

    startRafRef.current = start;
    start();

    return () => {
      if (rafRef.current != null) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastTimeRef.current = null;
    };
  }, [durationSeconds]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries[0].isIntersecting;
        if (entries[0].isIntersecting) {
          startRafRef.current?.();
        }
      },
      { rootMargin: "100px" },
    );

    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggable) return;
    if (prefersReducedMotionRef.current) {
      // Still allow drag even when reduced motion is enabled.
    }

    isDraggingRef.current = true;
    pointerStartXRef.current = event.clientX;
    xStartRef.current = xRef.current;

    viewportRef.current?.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggable) return;
    if (!isDraggingRef.current) return;

    const dx = event.clientX - pointerStartXRef.current;
    xRef.current = xStartRef.current + dx;
    normalizeX();
    applyTransform();
  };

  const endDrag = () => {
    if (!draggable) return;
    isDraggingRef.current = false;
  };

  return (
    <div
      ref={viewportRef}
      className={cn(
        "relative w-full overflow-hidden select-none touch-pan-y",
        draggable && "cursor-grab active:cursor-grabbing",
        className,
      )}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <div
        ref={trackRef}
        className="flex w-max whitespace-nowrap will-change-transform"
        style={{ transform: "translate3d(0px, 0, 0)" }}
      >
        <div
          ref={setRef}
          className={cn(
            "inline-flex items-center",
            gapClassName,
            setEndGapClassName,
          )}
        >
          {logos.map((logo) => (
            <div key={logo.src} className={cn("relative shrink-0 flex items-center justify-center", logo.className)}>
              <Image
                src={logo.src}
                alt={logo.alt ?? ""}
                draggable={false}
                loading="lazy"
                width={200}
                height={100}
                style={{ width: "auto", height: "100%" }}
              />
            </div>
          ))}
        </div>

        {/* Duplicate for seamless looping */}
        <div
          aria-hidden="true"
          className={cn(
            "inline-flex items-center",
            gapClassName,
            setEndGapClassName,
          )}
        >
          {logos.map((logo) => (
            <div key={`dup:${logo.src}`} className={cn("relative shrink-0 flex items-center justify-center", logo.className)}>
              <Image
                src={logo.src}
                alt=""
                draggable={false}
                loading="lazy"
                width={200}
                height={100}
                style={{ width: "auto", height: "100%" }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InfiniteLogoScroll;
