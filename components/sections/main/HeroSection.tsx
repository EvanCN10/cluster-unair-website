import React from "react";

import HeroFloatingDecorationsNoSSR from "@/components/ui/HeroFloatingDecorationsNoSSR";
import { Button } from "@/components/ui/Button";

const HeroSection = () => {
  return (
    <div className="w-full overflow-hidden">
      <div className="relative mx-auto w-full max-w-360 h-240 bg-transparent">
        {/* Decorative Symbols (no background/blur) */}
        <HeroFloatingDecorationsNoSSR />

        {/* Main Title */}
        <div className="absolute top-52.25 left-1/2 w-[min(1336px,100%)] -translate-x-1/2 px-4 text-center text-orange-200 text-6xl font-bold font-heading [text-shadow:0px_4px_4px_rgb(0_0_0/1.00)]">
          Data Analysis,
          <br />
          Consultation &amp; Survey Services
        </div>

        {/* Subtitle Description */}
        <div className="absolute top-89.5 left-1/2 w-[min(1008px,100%)] -translate-x-1/2 px-4 text-center text-orange-200 text-3xl font-medium font-spartan [text-shadow:0px_0px_16px_rgb(0_0_0/0.75)]">
          CLUSTER menyediakan layanan analisis data, konsultasi, dan survei
          profesional untuk membantu Anda mengubah data mentah menjadi wawasan
          yang bermakna.
        </div>

        {/* Call-to-Action Button */}
        <Button
          data-property-1="Frame 2"
          className="absolute top-[585.70px] left-1/2 -translate-x-1/2 px-8 py-2 bg-linear-to-b from-yellow-400 to-amber-500 rounded-2xl shadow-[0px_4.229407787322998px_0px_0px_rgba(155,76,5,1.00)] outline-solid outline-[0.85px] outline-offset-[-0.85px] outline-white inline-flex justify-center items-center gap-4 text-rose-900 text-3xl font-bold transition-all duration-300 hover:bg-transparent hover:from-amber-500 hover:to-yellow-400"
        >
          BOOK NOW
        </Button>
      </div>
    </div>
  );
};

export default HeroSection;
