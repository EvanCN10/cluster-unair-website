"use client";

import Image from "next/image";
import { useState } from "react";
import { EVENT_ACTIVITIES } from "@/constants/events";
import type { EventActivity } from "@/types";

// Each activity has 1 real photo + 1 coming-soon slot
const TOTAL_SLOTS = 2;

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
    <div className="relative w-96 shrink-0 self-stretch rounded-photo overflow-hidden shadow-[0px_0px_4px_0px_rgba(0,0,0,0.50)]">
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
    <div className="flex-1 max-w-150 flex flex-col items-start gap-4">
      <h2 className="text-orange-200 text-6xl font-bold font-heading uppercase leading-15">
        {activity.title.split("\n").map((line, i, arr) => (
          <span key={i}>
            {line}
            {i < arr.length - 1 && <br />}
          </span>
        ))}
      </h2>

      <div className="pb-2">
        <p className="text-white/90 text-xl font-normal font-spartan leading-6 [text-shadow:0px_0px_5px_rgb(0_0_0/0.25)] whitespace-pre-line">
          {activity.description}
        </p>
      </div>

      <div className="h-12 px-6 py-3.5 bg-amber-300/5 rounded-md outline-1 -outline-offset-1 outline-white backdrop-blur-[2px] inline-flex items-center gap-3">
        <LocationIcon />
        <span className="text-orange-100 text-base font-semibold font-spartan">
          {activity.location}
        </span>
      </div>

      <a
        href="https://www.instagram.com/clusterunair"
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2 bg-linear-to-t from-[#ad5f63] to-button2-bg-1 rounded-[10px] outline-2 outline-white inline-flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-[0px_4px_16px_rgba(255,255,255,0.2)] hover:brightness-110 active:scale-95"
      >
        <span className="text-white text-xl font-bold font-body">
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
    <div className="self-stretch flex items-stretch justify-between gap-12">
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
    EVENT_ACTIVITIES.map(() => 0)
  );

  const handlePrev = (i: number) =>
    setIndices((prev) =>
      prev.map((v, idx) => (idx === i ? Math.max(0, v - 1) : v))
    );

  const handleNext = (i: number) =>
    setIndices((prev) =>
      prev.map((v, idx) => (idx === i ? Math.min(TOTAL_SLOTS - 1, v + 1) : v))
    );

  return (
    <section className="relative w-full overflow-hidden pt-35">
      {/* Sigma — top left */}
      <div
        className="absolute left-25 top-17.5 pointer-events-none select-none"
        style={{ animation: "float-y 3.5s ease-in-out infinite" }}
      >
        <div className="opacity-50 -rotate-10">
          <Image src="/icons/Sigma.svg" alt="" width={80} height={80} />
        </div>
      </div>
      {/* Table — right, mid-upper */}
      <div
        className="absolute right-25 top-140.5 pointer-events-none select-none"
        style={{ animation: "float-y 5s ease-in-out 1s infinite" }}
      >
        <div className="opacity-50">
          <Image src="/icons/Table.svg" alt="" width={80} height={80} />
        </div>
      </div>
      {/* Histogram — left, mid-lower */}
      <div
        className="absolute left-25 top-275 pointer-events-none select-none"
        style={{ animation: "float-y 4s ease-in-out 0.8s infinite" }}
      >
        <div className="opacity-50">
          <Image src="/icons/histogram2.svg" alt="" width={120} height={120} />
        </div>
      </div>
      {/* Pie chart — bottom right */}
      <div
        className="absolute right-35 bottom-0 pointer-events-none select-none"
        style={{ animation: "float-y 3s ease-in-out 1.5s infinite" }}
      >
        <div className="opacity-50 rotate-10">
          <Image src="/icons/pie-chart.svg" alt="" width={110} height={110} />
        </div>
      </div>

      <div className="relative w-full max-w-300 mx-auto px-10 flex flex-col items-start gap-0">
        {EVENT_ACTIVITIES.map((activity, i) => (
          <div key={activity.id} className="w-full flex flex-col">
            <ActivityCard
              activity={activity}
              currentIndex={indices[i]}
              onPrev={() => handlePrev(i)}
              onNext={() => handleNext(i)}
            />
            <div className={`w-full flex justify-center ${
              i === EVENT_ACTIVITIES.length - 1 ? "pt-26.25" : "py-26.25"
            }`}>
              <Image
                src="/icons/starline.svg"
                alt=""
                width={1064}
                height={4}
                className="w-full max-w-266 opacity-60"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EventActivitiesSection;
