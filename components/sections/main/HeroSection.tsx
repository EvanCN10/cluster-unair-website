import React from "react";

import HeroFloatingDecorationsNoSSR from "@/components/ui/HeroFloatingDecorationsNoSSR";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

const HeroSection = () => {
  return (
    <div className="w-full overflow-hidden">
      <div className="relative mx-auto w-full max-w-360 bg-transparent min-h-[640px] sm:min-h-[720px] md:min-h-[820px] xl:h-240">
        {/* Decorative Symbols (no background/blur) */}
        <HeroFloatingDecorationsNoSSR />

        {/* Main Title */}
        <div className="relative z-10 flex flex-col items-center px-4 pt-28 sm:pt-32 md:pt-36 xl:pt-0">
          <div className="w-full text-center text-orange-200 font-bold font-heading leading-[1.05] [text-shadow:0px_4px_4px_rgb(0_0_0/1.00)] text-4xl sm:text-5xl md:text-6xl xl:absolute xl:top-52.25 xl:left-1/2 xl:w-[min(1336px,100%)] xl:-translate-x-1/2">
            Data Analysis,
            <br />
            Consultation &amp; Survey Services
          </div>

          {/* Subtitle Description */}
          <div className="mt-6 sm:mt-7 md:mt-8 w-full text-center text-orange-200 font-medium font-spartan [text-shadow:0px_0px_16px_rgb(0_0_0/0.75)] text-[18px] sm:text-xl md:text-2xl xl:mt-0 xl:absolute xl:top-89.5 xl:left-1/2 xl:w-[min(1008px,100%)] xl:-translate-x-1/2 xl:text-3xl">
            CLUSTER menyediakan layanan analisis data, konsultasi, dan survei
            profesional untuk membantu Anda mengubah data mentah menjadi wawasan
            yang bermakna.
          </div>

          {/* Call-to-Action Button */}
          <Link
            href="https://api.whatsapp.com/message/JETFKOMUOV7ON1?autoload=1&app_absent=0"
            rel="noopener noreferrer"
            target="_blank"
            className="mt-8 sm:mt-10"
          >
            <Button
              data-property-1="Frame 2"
              className="px-8 py-2 bg-linear-to-b from-yellow-400 to-amber-500 rounded-2xl shadow-[0px_4.229407787322998px_0px_0px_rgba(155,76,5,1.00)] outline-solid outline-[0.85px] outline-offset-[-0.85px] outline-white inline-flex justify-center items-center gap-4 text-rose-900 text-2xl sm:text-3xl font-bold transition-all duration-300 hover:bg-transparent hover:from-amber-500 hover:to-yellow-400 xl:absolute xl:top-[585.70px] xl:left-1/2 xl:-translate-x-1/2"
            >
              BOOK NOW
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
