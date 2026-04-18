import React from "react";

import ClientFloatingDecorationsNoSSR from "@/components/ui/ClientFloatingDecorationsNoSSR";
import VisiMisiCarousel from "@/components/ui/VisiMisiCarousel";
import MisiDesignSlide from "@/components/sections/main/MisiDesignSlide";
import VisiMisiSlide from "@/components/sections/main/VisiMisiSlide";

const VisiMisiSection = () => {
  return (
    <div className="w-360 h-210 relative bg-pink-950/0">
      <div className="w-340.25 h-[552.42px] left-9.75 top-40 absolute flex">
        <ClientFloatingDecorationsNoSSR />

        <VisiMisiCarousel>
          <VisiMisiSlide />
          <MisiDesignSlide />
        </VisiMisiCarousel>
      </div>

      <div className="w-16 h-16 left-[106.89px] top-26 absolute origin-top-left rotate-[12.48deg] opacity-20 bg-Main-2" />
      <div className="w-12 h-12 left-[1284.21px] top-174 absolute origin-top-left rotate-[18.64deg] opacity-20 bg-Main-2" />
    </div>
  );
};

export default VisiMisiSection;
