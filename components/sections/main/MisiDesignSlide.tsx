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

          <div className="mt-8 sm:mt-12 w-full grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 xl:gap-12 items-start">
            <div className="flex flex-col items-center text-center">
              <LightboxImage
                className="w-full max-w-56 h-36 sm:max-w-64 sm:h-40 xl:max-w-72 xl:h-48 rounded-3xl"
                src="/images/pages/main/misi-photo-1.png"
                sizes="(max-width: 640px) 224px, (max-width: 1024px) 256px, 288px"
                alt=""
              />
              <div className="mt-4 sm:mt-5 text-white font-normal font-spartan leading-snug text-base sm:text-lg xl:text-xl">
                Memahami beragam kebutuhan pelanggan agar memberikan pelayanan
                yang tepat dan berkualitas.
              </div>
            </div>

            <div className="flex flex-col items-center text-center">
              <LightboxImage
                className="w-full max-w-56 h-36 sm:max-w-64 sm:h-40 xl:max-w-72 xl:h-48 rounded-3xl"
                src="/images/pages/main/misi-photo-2.png"
                sizes="(max-width: 640px) 224px, (max-width: 1024px) 256px, 288px"
                alt=""
              />
              <div className="mt-4 sm:mt-5 text-white font-normal font-spartan leading-snug text-base sm:text-lg xl:text-xl">
                Mengembangkan sdm yang kompeten dan lingkungan internal yang
                baik.
              </div>
            </div>

            <div className="flex flex-col items-center text-center">
              <LightboxImage
                className="w-full max-w-56 h-36 sm:max-w-64 sm:h-40 xl:max-w-72 xl:h-48 rounded-3xl"
                src="/images/pages/main/misi-photo-3.png"
                sizes="(max-width: 640px) 224px, (max-width: 1024px) 256px, 288px"
                alt=""
              />
              <div className="mt-4 sm:mt-5 text-white font-normal font-spartan leading-snug text-base sm:text-lg xl:text-xl">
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
