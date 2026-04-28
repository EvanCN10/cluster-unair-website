import React from "react";

import ClientFloatingDecorationsNoSSR from "@/components/ui/ClientFloatingDecorationsNoSSR";
import VisiMisiCarousel from "@/components/ui/VisiMisiCarousel";
import MisiDesignSlide from "@/components/sections/main/MisiDesignSlide";
import VisiMisiSlide from "@/components/sections/main/VisiMisiSlide";

const VisiMisiSection = () => {
  return (
    <section className="w-full relative bg-pink-950/0">
      <div className="relative w-full max-w-360 mx-auto px-4 py-16 sm:py-20 my-10">
        <ClientFloatingDecorationsNoSSR />

        <VisiMisiCarousel>
          <VisiMisiSlide />
          <MisiDesignSlide />
        </VisiMisiCarousel>
      </div>
    </section>
  );
};

export default VisiMisiSection;
