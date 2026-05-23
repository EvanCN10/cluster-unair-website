import React from "react";
import LightboxImage from "@/components/ui/LightboxImage";

const MisiDesignSlide = () => {
  return (
    <div className="w-full h-full">
      <div className="w-full px-6 py-8 sm:px-10 sm:py-10 xl:px-16 xl:py-12">
        <div className="w-full flex flex-col items-center">
          <div className="inline-flex items-baseline text-center">
            <div className="text-white font-bold font-['Script_MT_Bold'] leading-none text-7xl sm:text-8xl xl:text-8xl">
              M
            </div>
            <div className="ml-2 text-color-grey-100 font-semibold font-spartan leading-none text-3xl sm:text-4xl xl:text-5xl">
              isi
            </div>
          </div>

          <div className="mt-6 sm:mt-8 w-full grid grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 xl:gap-10 items-start">
            <div className="flex flex-col items-center text-center">
              <LightboxImage
                className="w-full max-w-36 h-24 sm:max-w-55 sm:h-36 rounded-3xl"
                src="/images/pages/main/misi-photo-1.png"
                sizes="(max-width: 640px) 144px, 220px"
                alt=""
              />
              <div className="mt-3 sm:mt-4 text-white font-normal font-spartan leading-snug text-sm sm:text-lg xl:text-xl">
                Memahami beragam kebutuhan pelanggan agar memberikan pelayanan
                yang tepat dan berkualitas.
              </div>
            </div>

            <div className="flex flex-col items-center text-center">
              <LightboxImage
                className="w-full max-w-36 h-24 sm:max-w-55 sm:h-36 rounded-3xl"
                src="/images/pages/main/misi-photo-2.png"
                sizes="(max-width: 640px) 144px, 220px"
                alt=""
              />
              <div className="mt-3 sm:mt-4 text-white font-normal font-spartan leading-snug text-sm sm:text-lg xl:text-xl">
                Mengembangkan sdm yang kompeten dan lingkungan internal yang
                baik.
              </div>
            </div>

            <div className="flex flex-col items-center text-center col-span-2 xl:col-span-1">
              <LightboxImage
                className="w-full max-w-36 h-24 sm:max-w-55 sm:h-36 rounded-3xl"
                src="/images/pages/main/misi-photo-3.png"
                sizes="(max-width: 640px) 144px, 220px"
                alt=""
              />
              <div className="mt-3 sm:mt-4 text-white font-normal font-spartan leading-snug text-sm sm:text-lg xl:text-xl">
                Melakukan pemasaran yang baik guna menjangkau target pasar yang
                lebih banyak.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MisiDesignSlide;
