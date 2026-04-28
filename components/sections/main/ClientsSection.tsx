import React from "react";
import InfiniteLogoScroll from "@/components/ui/InfiniteLogoScroll";
import ScrollCountUp from "@/components/ui/ScrollCountUp";

const CLIENT_LOGOS = [
  {
    src: "/images/pages/main/client-logo/Logo_Trans7 1.png",
    className: "h-8 w-auto sm:h-10 md:h-12 xl:w-40 xl:h-12",
  },
  {
    src: "/images/pages/main/client-logo/BPJS_Ketenagakerjaan_logo.svg 1.png",
    className: "h-8 w-auto sm:h-10 md:h-12 xl:w-56 xl:h-12",
  },
  {
    src: "/images/pages/main/client-logo/Logo_PLN 1.png",
    className: "h-16 w-auto sm:h-20 md:h-28 xl:w-24 xl:h-36",
  },
  {
    src: "/images/pages/main/client-logo/Logo_PAM 1.png",
    className: "h-12 w-auto sm:h-14 md:h-16 xl:w-24 xl:h-24",
  },
  {
    src: "/images/pages/main/client-logo/Bappeda Surabaya 1.png",
    className: "h-14 w-auto sm:h-16 md:h-20 xl:w-40 xl:h-40",
  },
  {
    src: "/images/pages/main/client-logo/Image 8.png",
    className: "h-14 w-auto sm:h-16 md:h-20 xl:w-36 xl:h-36",
  },
  {
    src: "/images/pages/main/client-logo/Image 9.png",
    className: "h-12 w-auto sm:h-14 md:h-16 xl:w-28 xl:h-28",
  },
  {
    src: "/images/pages/main/client-logo/Image 10.png",
    className: "h-14 w-auto sm:h-16 md:h-20 xl:w-36 xl:h-36",
  },
  {
    src: "/images/pages/main/client-logo/Image 11.png",
    className: "h-14 w-auto sm:h-16 md:h-20 xl:w-32 xl:h-36",
  },
] as const;

const ClientsSection = () => {
  return (
    <div className="w-full max-w-360 mx-auto px-4 flex flex-col items-center gap-10 sm:gap-12">
      <img
        src="/icons/starline.svg"
        alt="starline"
        className="mx-auto w-full max-w-[760px]"
      />

      <div className="w-full flex flex-col items-center gap-10 sm:gap-14 xl:gap-20">
        <div className="w-full flex flex-col items-center gap-6 sm:gap-10 xl:gap-14">
          <div className="w-full text-center text-orange-200 font-bold font-heading leading-[1.05] [text-shadow:0px_5px_0px_rgb(0_0_0/1.00)] text-4xl sm:text-5xl md:text-6xl">
            Our Clients
          </div>

          <div className="w-dvw h-24 sm:h-32 md:h-36 xl:h-40 bg-gradient-to-r from-stone-400/75 via-orange-100 to-stone-400/75 shadow-[0px_25px_0px_0px_rgba(0,0,0,0.25)] flex items-center overflow-hidden">
            <InfiniteLogoScroll
              logos={[...CLIENT_LOGOS]}
              durationSeconds={26}
              gapClassName="gap-14 sm:gap-24 md:gap-28 xl:gap-36"
              setEndGapClassName="pr-14 sm:pr-24 md:pr-28 xl:pr-36"
            />
          </div>
        </div>

        <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-8 xl:gap-30.25">
          <div className="w-full max-w-[20rem] lg:w-69.5 lg:max-w-none flex flex-col items-center gap-4 sm:gap-6 xl:gap-8">
            <div className="text-orange-200 font-bold font-heading leading-none [text-shadow:0px_5px_0px_rgb(0_0_0/1.00)] text-4xl sm:text-5xl md:text-6xl">
              <ScrollCountUp value={170} />
            </div>
            <div className="w-full text-center text-rose-200 font-medium font-spartan leading-tight [text-shadow:0px_0px_16px_rgb(0_0_0/0.75)] text-2xl sm:text-3xl md:text-4xl xl:text-client">
              Data Project Completed
            </div>
          </div>

          <img
            src="/icons/short-starline.svg"
            alt="short-starline"
            className="hidden lg:block shrink-0"
          />

          <div className="w-full max-w-[20rem] lg:w-69.5 lg:max-w-none flex flex-col items-center gap-4 sm:gap-6 xl:gap-8">
            <div className="text-orange-200 font-bold font-heading leading-none [text-shadow:0px_5px_0px_rgb(0_0_0/1.00)] text-4xl sm:text-5xl md:text-6xl">
              <ScrollCountUp value={25} />
            </div>
            <div className="w-full text-center text-rose-200 font-medium font-spartan leading-tight [text-shadow:0px_0px_16px_rgb(0_0_0/0.75)] text-2xl sm:text-3xl md:text-4xl xl:text-client">
              Institutional
              <br />
              Clients
            </div>
          </div>

          <img
            src="/icons/short-starline.svg"
            alt="short-starline"
            className="hidden lg:block shrink-0"
          />

          <div className="w-full max-w-[20rem] lg:w-69.5 lg:max-w-none flex flex-col items-center gap-4 sm:gap-6 xl:gap-8">
            <div className="text-orange-200 font-bold font-heading leading-none [text-shadow:0px_5px_0px_rgb(0_0_0/1.00)] text-4xl sm:text-5xl md:text-6xl">
              <ScrollCountUp value={10} />
            </div>
            <div className="w-full text-center text-rose-200 font-medium font-spartan leading-tight [text-shadow:0px_0px_16px_rgb(0_0_0/0.75)] text-2xl sm:text-3xl md:text-4xl xl:text-client">
              Research
              <br />
              Collaborations
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientsSection;
