import React from "react";

const VisiMisiSlide = () => {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="w-[1004px] h-80 relative">
        <div className="left-[267px] top-[49px] absolute justify-center text-color-grey-100 text-5xl font-semibold font-['League_Spartan']">
          isi
        </div>
        <div className="left-[207px] top-0 absolute justify-center text-white text-8xl font-bold font-['Script_MT_Bold']">
          V
        </div>
        <img
          className="h-[321] left-[555px] top-[0.30px] absolute rounded-3xl"
          src="images/pages/main/visi-photo.png"
        />
        <div className="max-w-[680px] pb-[0.60px] left-0 top-[120.80px] absolute inline-flex flex-col justify-start items-center">
          <div className="w-[520px] justify-center text-white/80 text-2xl font-normal font-['League_Spartan'] leading-7 [text-shadow:_0px_0px_5px_rgb(0_0_0_/_1.00)]">
            Mewujudkan Cluster Universitas Airlangga sebagai penyedia jasa
            analisis, survei, dan konsultasi statistika yang unggul dan
            terpercaya, serta membangun internal yang solid, ambisius, inovatif,
            kolaboratif, dan harmonis.
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisiMisiSlide;
