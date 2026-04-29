"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EVENT_ACTIVITIES } from "@/constants/events";
import type { EventActivity } from "@/types";

// Each activity has 1 real photo + 1 coming-soon slot
const TOTAL_SLOTS = 2;

// Match HeroFloatingDecorations floating style
const ICON_FLOAT_DURATION = 4.2;
const ICON_FLOAT_DISTANCE = 14;
const ICON_FLOAT_DISTANCE_2 = 20;

// ── Location pin icon ──────────────────────────────────────────
const LocationIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="shrink-0"
  >
    <path
      d="M10 1.67C7.14 1.67 4.83 3.98 4.83 6.83C4.83 10.29 10 17.5 10 17.5C10 17.5 15.17 10.29 15.17 6.83C15.17 3.98 12.86 1.67 10 1.67Z"
      stroke="white"
      strokeWidth="1.67"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="10" cy="6.83" r="1.67" stroke="white" strokeWidth="1.67" />
  </svg>
);

// ── Chevron nav button ─────────────────────────────────────────
interface NavButtonProps {
  direction: "prev" | "next";
  onClick: () => void;
  disabled: boolean;
}

const NavButton = ({ direction, onClick, disabled }: NavButtonProps) => (
  <button
    onClick={onClick}
    disabled={disabled}
    aria-label={direction === "prev" ? "Previous image" : "Next image"}
    className={[
      "w-9 h-9 rounded-full flex items-center justify-center",
      "outline-[0.69px] outline-white backdrop-blur-sm",
      "shadow-[0px_3.53px_3.53px_0px_rgba(0,0,0,0.25)]",
      "transition-all duration-200",
      disabled
        ? "bg-black/50 opacity-40 cursor-not-allowed"
        : "bg-white/5 hover:bg-white/20 active:scale-95 cursor-pointer",
    ].join(" ")}
  >
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className={direction === "prev" ? "rotate-180" : ""}
    >
      <path
        d="M6.5 4L10.5 8L6.5 12"
        stroke="white"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </button>
);

// ── Image slider ───────────────────────────────────────────────
interface ActivityImageProps {
  activity: EventActivity;
  currentIndex: number;
  onPrev: () => void;
  onNext: () => void;
}

const ActivityImage = ({
  activity,
  currentIndex,
  onPrev,
  onNext,
}: ActivityImageProps) => {
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === TOTAL_SLOTS - 1;

  return (
    <div className="relative w-full max-w-96 shrink-0 rounded-photo overflow-hidden shadow-[0px_0px_4px_0px_rgba(0,0,0,0.50)] aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/9] xl:w-96 xl:self-stretch xl:aspect-auto">
      {currentIndex === 0 ? (
        <Image
          src={activity.images[0]}
          alt={activity.title}
          fill
          sizes="384px"
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-zinc-900/80 flex items-center justify-center">
          <span className="text-white text-2xl font-bold font-body tracking-widest">
            COMING SOON
          </span>
        </div>
      )}

      {/* Nav buttons overlay */}
      <div className="absolute inset-0 flex items-center justify-between px-3 z-10">
        <NavButton direction="prev" onClick={onPrev} disabled={isFirst} />
        <NavButton direction="next" onClick={onNext} disabled={isLast} />
      </div>
    </div>
  );
};

// ── Single activity card ───────────────────────────────────────
interface ActivityCardProps {
  activity: EventActivity;
  currentIndex: number;
  onPrev: () => void;
  onNext: () => void;
}

const ActivityCard = ({
  activity,
  currentIndex,
  onPrev,
  onNext,
}: ActivityCardProps) => {
  const textContent = (
    <div className="w-full flex-1 flex flex-col items-center text-center gap-4 xl:w-auto xl:max-w-150 xl:items-start xl:text-left">
      <h2 className="text-orange-200 font-bold font-heading uppercase leading-[1.05] text-4xl sm:text-5xl md:text-6xl xl:text-6xl xl:leading-15">
        {activity.title.split("\n").map((line, i, arr) => (
          <span key={i}>
            {line}
            {i < arr.length - 1 && <br />}
          </span>
        ))}
      </h2>

      <div className="pb-2">
        <p className="text-white/90 font-normal font-spartan [text-shadow:0px_0px_5px_rgb(0_0_0/0.25)] whitespace-pre-line text-sm sm:text-base md:text-lg xl:text-xl leading-5 sm:leading-6">
          {activity.description}
        </p>
      </div>

      <div className="px-4 py-3 bg-amber-300/5 rounded-md outline-1 -outline-offset-1 outline-white backdrop-blur-[2px] inline-flex items-center justify-center gap-3 xl:h-12 xl:px-6 xl:py-3.5">
        <LocationIcon />
        <span className="text-orange-100 text-[18px] sm:text-sm font-semibold font-spartan pt-1">
          {activity.location}
        </span>
      </div>

      <a
        href="https://www.instagram.com/clusterunair"
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2 bg-linear-to-t from-[#ad5f63] to-button2-bg-1 rounded-[10px] outline-2 outline-white inline-flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-[0px_4px_16px_rgba(255,255,255,0.2)] hover:brightness-110 active:scale-95"
      >
        <span className="text-white font-bold font-body text-base sm:text-lg xl:text-xl">
          COMING SOON
        </span>
      </a>
    </div>
  );

  const imageSlider = (
    <ActivityImage
      activity={activity}
      currentIndex={currentIndex}
      onPrev={onPrev}
      onNext={onNext}
    />
  );

  return (
    <div className="self-stretch flex flex-col items-center gap-8 xl:flex-row xl:items-stretch xl:justify-between xl:gap-12">
      {activity.imagePosition === "right" ? (
        <>
          {textContent}
          {imageSlider}
        </>
      ) : (
        <>
          {imageSlider}
          {textContent}
        </>
      )}
    </div>
  );
};

// ── Main section ───────────────────────────────────────────────
const EventActivitiesSection = () => {
  const [indices, setIndices] = useState<number[]>(
    EVENT_ACTIVITIES.map(() => 0),
  );
  const shouldReduceMotion = useReducedMotion();

  const floatYProps = (distance: number, duration: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { y: 0 },
          animate: { y: [0, -distance, 0] },
          transition: {
            duration,
            repeat: Infinity,
            ease: "easeInOut" as const,
          },
        };

  const getEnterX = (activityId: number) => {
    // 1: WOD => left -> right
    // 2: Visit Company => right -> left
    // 3: Studi Banding => left -> right
    return activityId === 2 ? 64 : -64;
  };

  const cardVariants = {
    hidden: (enterX: number) => ({ opacity: 0, x: enterX, y: 10 }),
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  } as const;

  const handlePrev = (i: number) =>
    setIndices((prev) =>
      prev.map((v, idx) => (idx === i ? Math.max(0, v - 1) : v)),
    );

  const handleNext = (i: number) =>
    setIndices((prev) =>
      prev.map((v, idx) => (idx === i ? Math.min(TOTAL_SLOTS - 1, v + 1) : v)),
    );

  return (
    <section className="relative w-full overflow-hidden pt-24 sm:pt-28 md:pt-32 xl:pt-35">
      {/* Sigma — top left */}
      <motion.div
        {...floatYProps(ICON_FLOAT_DISTANCE, ICON_FLOAT_DURATION)}
        style={{ willChange: "transform" }}
        className="hidden lg:block absolute left-25 top-17.5 opacity-50 -rotate-10 pointer-events-none select-none"
      >
        <Image src="/icons/Sigma.svg" alt="" width={80} height={80} />
      </motion.div>
      {/* Table — right, mid-upper */}
      <motion.div
        {...floatYProps(ICON_FLOAT_DISTANCE_2, ICON_FLOAT_DURATION)}
        style={{ willChange: "transform" }}
        className="hidden lg:block absolute right-25 top-140.5 opacity-50 rotate-0 pointer-events-none select-none"
      >
        <Image src="/icons/Table.svg" alt="" width={80} height={80} />
      </motion.div>
      {/* Histogram — left, mid-lower */}
      <motion.div
        {...floatYProps(ICON_FLOAT_DISTANCE_2, ICON_FLOAT_DURATION)}
        style={{ willChange: "transform" }}
        className="hidden lg:block absolute left-25 top-275 opacity-50 rotate-0 pointer-events-none select-none"
      >
        <Image src="/icons/histogram2.svg" alt="" width={120} height={120} />
      </motion.div>
      {/* Pie chart — bottom right */}
      <motion.div
        {...floatYProps(ICON_FLOAT_DISTANCE, ICON_FLOAT_DURATION)}
        style={{ willChange: "transform" }}
        className="hidden lg:block absolute right-35 bottom-0 opacity-50 rotate-10 pointer-events-none select-none"
      >
        <Image src="/icons/pie-chart.svg" alt="" width={110} height={110} />
      </motion.div>

      <div className="relative w-full mx-auto px-4 sm:px-6 md:px-10 flex flex-col items-center gap-0 xl:max-w-300 xl:px-10 xl:items-start">
        {EVENT_ACTIVITIES.map((activity, i) => (
          <div key={activity.id} className="w-full flex flex-col">
            <motion.div
              initial={shouldReduceMotion ? false : "hidden"}
              whileInView={shouldReduceMotion ? undefined : "visible"}
              viewport={{ once: false, amount: 0.25 }}
              variants={cardVariants}
              custom={getEnterX(activity.id)}
            >
              <ActivityCard
                activity={activity}
                currentIndex={indices[i]}
                onPrev={() => handlePrev(i)}
                onNext={() => handleNext(i)}
              />
            </motion.div>
            <div
              className={`w-full flex justify-center ${
                i === EVENT_ACTIVITIES.length - 1
                  ? "pt-12 sm:pt-16 xl:pt-26.25"
                  : "py-12 sm:py-16 xl:py-26.25"
              }`}
            >
              <Image
                src="/icons/starline.svg"
                alt=""
                width={1064}
                height={4}
                className="w-full opacity-60 xl:max-w-266"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EventActivitiesSection;
