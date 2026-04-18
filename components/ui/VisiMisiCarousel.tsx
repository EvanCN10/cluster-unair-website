"use client";

import React, { useMemo, useState } from "react";
import { ChevronLeft } from "lucide-react";

type VisiMisiCarouselProps = {
  children: React.ReactNode;
};

const VisiMisiCarousel = ({ children }: VisiMisiCarouselProps) => {
  const slides = useMemo(() => React.Children.toArray(children), [children]);
  const [activeIndex, setActiveIndex] = useState(0);

  const goPrev = () => {
    setActiveIndex((current) =>
      slides.length === 0 ? 0 : (current - 1 + slides.length) % slides.length,
    );
  };

  const goNext = () => {
    setActiveIndex((current) =>
      slides.length === 0 ? 0 : (current + 1) % slides.length,
    );
  };

  return (
    <div className="flex h-[529.88px] w-full items-center justify-between">
      <button
        type="button"
        aria-label="Previous"
        onClick={goPrev}
        className="w-28 h-28 bg-white/5 rounded-[67px] shadow-[0px_5px_5px_0px_rgba(0,0,0,0.25)] outline-solid outline-1 -outline-offset-1 outline-white/20 backdrop-blur-[6px] inline-flex justify-center items-center"
      >
        <ChevronLeft size={60} />
      </button>

      <div className="relative w-[1068.43px] h-[529.88px] bg-linear-to-br from-black/20 via-rose-950/0 to-black/20 rounded-lg shadow-[0px_21.671974182128906px_54.17993927001953px_0px_rgba(0,0,0,0.50),inset_0px_1px_0px_1px_rgba(0,0,0,0.25)] outline-solid outline-2 outline-offset-[-1.08px] outline-white/10 backdrop-blur-[2.50px]">
        {slides[activeIndex] ?? null}
      </div>

      <button
        type="button"
        aria-label="Next"
        onClick={goNext}
        className="w-28 h-28 bg-white/5 rounded-[67px] shadow-[0px_5px_5px_0px_rgba(0,0,0,0.25)] outline-solid outline-1 -outline-offset-1 outline-white/20 backdrop-blur-[6px] inline-flex justify-center items-center"
      >
        <ChevronLeft size={60} className="rotate-180" />
      </button>
    </div>
  );
};

export default VisiMisiCarousel;
