"use client";

import { useState } from "react";
import Image from "next/image";
import { faqs } from "@/constants/faq";

// Chevron icon — rotates when open
const ChevronIcon = ({ open }: { open: boolean }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    className={`shrink-0 transition-transform duration-300 ${open ? "rotate-180" : "rotate-0"}`}
  >
    <path
      d="M5 7.5L10 12.5L15 7.5"
      stroke={open ? "#FEF3C7" : "#9CA3AF"}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const FAQSection = () => {
  // FAQ pertama terbuka secara default
  const [openId, setOpenId] = useState<number>(1);

  const toggle = (id: number) => {
    setOpenId((prev) => (prev === id ? -1 : id));
  };

  return (
    <section className="relative w-full py-20 overflow-hidden">
      <div className="relative w-full max-w-5xl mx-auto px-10 flex flex-col items-center gap-16">

        {/* histogram2 — anchored pojok kanan atas container, dekat judul */}
        <div className="absolute -top-4 -right-4 w-32 h-32 rotate-45 opacity-50 pointer-events-none select-none z-0 animate-float">
          <Image
            src="/icons/histogram2.svg"
            alt=""
            fill
            className="object-contain"
            aria-hidden="true"
          />
        </div>

        {/* pie-chart — anchored pojok kiri bawah container, dekat FAQ terakhir */}
        <div className="absolute -bottom-4 -left-4 w-24 h-24 rotate-10 opacity-50 pointer-events-none select-none z-0 animate-float-delayed">
          <Image
            src="/icons/pie-chart.svg"
            alt=""
            fill
            className="object-contain"
            aria-hidden="true"
          />
        </div>

        {/* Title */}
        <h2 className="text-center text-orange-200 text-4xl font-bold font-heading leading-[57.60px]">
          FREQUENTLY ASKED QUESTIONS
        </h2>

        {/* FAQ list */}
        <div className="relative z-10 w-full flex flex-col gap-3.5">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="w-full rounded-[9.62px] overflow-hidden transition-colors duration-300"
                style={{ backgroundColor: isOpen ? "#3F0D16" : "#3D0B20" }}
              >
                {/* Question row — clickable */}
                <button
                  className="w-full px-7 py-7 flex justify-between items-center gap-4 text-left cursor-pointer group"
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                >
                  <span className="text-white text-lg font-semibold font-heading leading-8 group-hover:text-orange-100 transition-colors duration-200">
                    {faq.question}
                  </span>
                  <ChevronIcon open={isOpen} />
                </button>

                {/* Answer — animated expand/collapse */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="px-7 pb-7 text-gray-400 text-lg font-normal font-spartan leading-7">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQSection;
