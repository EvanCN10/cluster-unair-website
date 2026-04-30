"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/constants/services";
import ScrollSection from "@/components/ui/ScrollSection";
import ScrollCountUp from "@/components/ui/ScrollCountUp";
import ServiceModal, { type ServiceType } from "./ServiceModal";

// Small checkbox icon inside badges (matching Figma)
const BadgeCheckIcon = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="shrink-0">
    <rect x="0.89" y="0.89" width="8.22" height="8.22" rx="0.5" stroke="#D6D3D1" strokeWidth="1" />
    <line x1="3.99" y1="4.44" x2="6.65" y2="4.44" stroke="#D6D3D1" strokeWidth="1" strokeLinecap="round" />
  </svg>
);



const serviceIcons: Record<string, string> = {
  "bar-chart": "/icons/logo_analisisdata.svg",
  "phone": "/icons/logo_konsultasi.svg",
  "clipboard": "/icons/logo_survei.svg",
};

const serviceTypeMap: Record<number, ServiceType> = {
  1: "analisis",
  2: "konsultasi",
  3: "survei",
};

const OurServicesSection = () => {
  const [activeModal, setActiveModal] = useState<ServiceType | null>(null);
  return (
    <>
    <section id="our-services" className="relative w-full py-20 overflow-hidden">
      {/* Background overlay — #44152A, opacity 40% (Figma: rectangle bg) */}
      <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ backgroundColor: '#44152A' }} />

      <div className="w-full max-w-7xl mx-auto px-10 flex flex-col items-center gap-14">

        {/* Section Title */}
        <ScrollSection>
          <h2 className="text-center text-orange-200 text-4xl font-bold font-heading leading-[57.60px]">
            OUR SERVICES
          </h2>
        </ScrollSection>

        {/* Cards grid — Sigma & Table icons anchored to this container */}
        <div className="relative w-full grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Sigma — nempel pojok kiri atas card 1 */}
          <div className="absolute -top-8 -left-8 w-20 h-24 -rotate-10 opacity-50 pointer-events-none select-none z-0 animate-float">
            <Image
              src="/icons/Sigma.svg"
              alt=""
              fill
              className="object-contain"
              aria-hidden="true"
            />
          </div>

          {/* Table — nempel pojok kanan bawah card 3 */}
          <div className="absolute -bottom-8 -right-8 w-20 h-20 rotate-0 opacity-50 pointer-events-none select-none z-0 animate-float-delayed">
            <Image
              src="/icons/Table.svg"
              alt=""
              fill
              className="object-contain"
              aria-hidden="true"
            />
          </div>

          {services.map((service) => (
            <div key={service.id} className="relative flex flex-col p-6 bg-pink-950/90 rounded-3xl shadow-[0px_3.55px_13.31px_0px_rgba(251,232,232,0.25)] outline-2 -outline-offset-[0.89px] outline-white/50 backdrop-blur-[1.33px] gap-4 overflow-hidden h-full">

                {/* Top shimmer line */}
                <div className="absolute top-[0.89px] left-[0.89px] right-[0.89px] h-px bg-linear-to-r from-white/0 via-white/20 to-white/0 pointer-events-none" />

                {/* Number + Icon row */}
                <div className="flex justify-between items-start gap-2">
                  <div className="flex flex-col gap-2 flex-1 min-w-0">
                    <span className="text-orange-300 text-xs font-bold font-body leading-4 tracking-wide">
                      {String(service.id).padStart(2, "0")}
                    </span>
                    <h3 className="text-stone-100 text-2xl
                     lg:text-4xl font-bold font-spartan leading-tight">
                      {service.title}
                    </h3>
                  </div>
                  {/* Service SVG icon — pojok kanan atas sesuai Figma */}
                  <div className="w-12 h-12 bg-orange-300/10 rounded-xl outline-1 -outline-offset-[0.89px] outline-orange-300/20 flex items-center justify-center shrink-0">
                    <div className="w-6 h-6 relative">
                      <Image
                        src={serviceIcons[service.icon]}
                        alt={service.title}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-stone-300 text-[18px] xl:text-sm font-normal font-spartan leading-5">
                  {service.description}
                </p>

                {/* Badges */}
                <div className="flex flex-wrap gap-2">
                  {service.badges.map((badge) => (
                    <div
                      key={badge}
                      className="flex items-center gap-2 px-2.5 py-2 bg-white/5 rounded-full outline-1 -outline-offset-[0.89px] outline-white/10"
                    >
                      <BadgeCheckIcon />
                      <span className="text-stone-300 text-xs font-normal font-body leading-4 whitespace-nowrap">
                        {badge}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Photo container */}
                <div className="relative w-full h-52 rounded-2xl outline-1 -outline-offset-[0.89px] outline-white/10 overflow-hidden shrink-0">
                  <Image
                    src={service.photo}
                    alt={service.title}
                    fill
                    className={service.id <= 2 ? "object-contain scale-110" : "object-cover"}
                  />
                </div>

                {/* Learn more button — fixed width, single line */}
                <div className="pt-2">
                  <button
                    onClick={() => setActiveModal(serviceTypeMap[service.id])}
                    className="relative w-28 h-11 bg-rose-700/10 rounded-full outline-1 -outline-offset-[0.89px] outline-rose-700/30 hover:bg-rose-700/20 transition-colors cursor-pointer"
                  >
                    <span className="absolute left-3.75 top-1/2 -translate-y-1/2 text-stone-100 text-xs font-semibold font-body leading-5 whitespace-nowrap">
                      Learn more
                    </span>
                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2 w-3 h-3">
                      <Image src="/icons/panah_learn_more.svg" alt="" fill className="object-contain" />
                    </span>
                  </button>
                </div>
              </div>
          ))}
        </div>

        {/* Trusted Partner + Pricelist Row */}
        <ScrollSection className="flex flex-col sm:flex-row items-center gap-10">

          {/* Trusted Partner badge */}
          <div className="p-4 bg-pink-950 rounded-xl shadow-[0px_24px_48px_0px_rgba(0,0,0,0.40)] outline-1 outline-white/10 flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-300/10 rounded-3xl flex items-center justify-center shrink-0">
              <div className="w-6 h-6 relative">
                <Image
                  src="/icons/logo_trusted Partner.svg"
                  alt="Trusted Partner"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-stone-100 text-base font-bold font-heading">
                Trusted Partner
              </span>
              <span className="text-zinc-400 text-xs font-normal font-body leading-5">
                <ScrollCountUp value={170} suffix="+" />
                {" "}Projects Delivered
              </span>
            </div>
          </div>

          {/* Pricelist Button */}
          <Link
            href="https://drive.google.com/file/d/1AeuWLgh31rx67bldrez8By-JAANUDH7r/view"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 pt-3.5 pb-4 bg-linear-to-b from-yellow-400 to-amber-500 rounded-2xl outline-2 -outline-offset-2 outline-red-900 flex items-center justify-center cursor-pointer
              transition-all duration-200
              hover:scale-105 hover:shadow-[0px_8px_24px_0px_rgba(255,152,0,0.45)]
              active:scale-95 active:brightness-90"
          >
            <span className="w-28 text-center text-rose-900 text-xl font-bold font-body uppercase">
              PRICELIST
            </span>
          </Link>
        </ScrollSection>

      </div>
    </section>

    {/* Service modals */}
    <ServiceModal
      open={activeModal !== null}
      service={activeModal}
      onClose={() => setActiveModal(null)}
    />
    </>
  );
};

export default OurServicesSection;


