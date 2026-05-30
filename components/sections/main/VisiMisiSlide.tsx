import React from "react";
import LightboxImage from "@/components/ui/LightboxImage";

const VisiMisiSlide = () => {
  return (
    <div className="w-full h-full xl:flex xl:items-center">
      <div className="w-full px-6 py-8 sm:px-10 sm:py-10 xl:px-16 xl:py-12">
        <div className="w-full grid grid-cols-1 xl:grid-cols-[1fr_auto] gap-8 xl:gap-12 items-start xl:items-center">
          <div className="flex flex-col items-center xl:items-center text-center xl:text-left">
            <div className="inline-flex items-baseline">
              <div className="text-white font-bold font-['Script_MT_Bold'] leading-none text-7xl sm:text-8xl xl:text-8xl">
                V
              </div>
              <div className="text-color-grey-100 font-semibold font-spartan leading-none text-3xl sm:text-4xl xl:text-5xl">
                isi
              </div>
            </div>

            <div className="mt-6 w-full max-w-130 xl:max-w-170 text-white/80 font-normal font-spartan leading-relaxed [text-shadow:0px_0px_5px_rgb(0_0_0/1.00)] text-base sm:text-lg md:text-xl xl:text-2xl">
              Mewujudkan Cluster Universitas Airlangga sebagai penyedia jasa
              analisis, survei, dan konsultasi statistika yang unggul dan
              terpercaya, serta membangun internal yang solid, ambisius,
              inovatif, kolaboratif, dan harmonis.
            </div>
          </div>

          <div className="w-full flex justify-center xl:justify-end">
            <LightboxImage
              className="w-full max-w-70 sm:max-w-85 md:max-w-95 xl:w-112.25 xl:max-w-none rounded-3xl aspect-[449/321]"
              src="/images/pages/main/visi-photo.png"
              sizes="(max-width: 640px) 280px, (max-width: 768px) 340px, (max-width: 1024px) 380px, 449px"
              alt="visi photo"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisiMisiSlide;
