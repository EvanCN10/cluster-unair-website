import React from "react";
import Image from "next/image";
import TeamsCarousel from "@/components/ui/TeamsCarousel";
import LightboxImage from "@/components/ui/LightboxImage";

type TeamSlideProps = {
  logoSrc: string;
  logoImg: string;
  logoAlt: string;
  logoJudul: string;
  logoDeskripsi: string;
};

const TeamSlide = ({
  logoSrc,
  logoImg,
  logoAlt,
  logoJudul,
  logoDeskripsi,
}: TeamSlideProps) => {
  return (
    <div className="w-full h-full flex flex-col lg:flex-row items-center lg:items-center xl:items-start justify-start gap-8 lg:gap-11">
      <div className="w-full lg:flex-1 lg:min-w-0 flex flex-col items-center lg:items-start text-center lg:text-left">
        <div className="w-16 h-24 pb-7 flex flex-col justify-start items-center lg:items-start">
          <div className="w-16 h-16 bg-pink-950/50 rounded-2xl shadow-[0px_7.119999885559082px_21.360000610351562px_0px_rgba(0,0,0,0.20)] border border-white/20 flex items-center justify-center relative">
            <Image className="w-12 h-10 object-contain" src={logoSrc} alt={logoAlt} width={48} height={40} />
          </div>
        </div>

        <div className="w-full max-w-[454px]">
          <div className="text-orange-200 font-bold font-['Montserrat'] leading-10 [text-shadow:_0px_0px_5px_rgb(0_0_0_/_1.00)] text-3xl">
            {logoJudul}
          </div>
        </div>

        <div className="mt-4 w-full max-w-[454px] text-white/90 font-normal font-['League_Spartan'] leading-6 [text-shadow:_0px_0px_5px_rgb(0_0_0_/_1.00)] text-base sm:text-lg lg:text-xl">
          {logoDeskripsi}
        </div>
      </div>

      <div className="w-full max-w-[456px] lg:w-[456px] lg:h-[458px] aspect-square lg:aspect-auto bg-gradient-to-bl from-pink-950/50 via-pink-600/50 to-pink-950/50 rounded-2xl shadow-[0px_3.559999942779541px_3.559999942779541px_0px_rgba(0,0,0,0.25)] overflow-hidden flex items-center justify-center p-4 sm:p-6 lg:p-0 relative">
        <LightboxImage
          className="w-full h-full rounded-[9px] border border-black/25 lg:absolute lg:h-[427px] lg:w-[427px]"
          src={logoImg}
          sizes="(max-width: 1024px) min(100vw, 456px), 427px"
          alt="Team"
        />
      </div>
    </div>
  );
};

const TeamsSection = () => {
  return (
    <TeamsCarousel>
      <TeamSlide
        logoSrc="/images/logos/BPH 1.svg"
        logoImg="/images/pages/main/teams/1.png"
        logoAlt="BPH"
        logoJudul="BPH"
        logoDeskripsi="BPH menjadi navigator dari berjalannya suatu organisasi dan memastikan seluruh kegiatan berjalan sebagaimana mestinya. BPH juga bertugas untuk memastikan hubungan internal maupun eksternal terjalin dengan baik."
      />
      <TeamSlide
        logoSrc="/images/logos/HUMAS 1.svg"
        logoImg="/images/pages/main/teams/12.png"
        logoAlt="HUMAS"
        logoJudul="HUMAS"
        logoDeskripsi="Humas bertanggungjawab dengan pihak eksternal dari Cluster. Tim ini bekerja sebagai “Pintu Masuk” klien terhadap Cluster. Selain itu, Humas juga bertugas menjaga citra Cluster melalui media sosial."
      />
      <TeamSlide
        logoSrc="/images/logos/KEILMUAN 1.svg"
        logoImg="/images/pages/main/teams/7.png"
        logoAlt="KEILMUAN"
        logoJudul="KEILMUAN"
        logoDeskripsi="Tim Keilmuan bertugas sebagai pilar penting dalam keberhasilan suatu analisis, konsultasi, maupun survei. Tim Keilmuan memastikan penggunaan metode statistika selama analisis, konsultasi, serta survei telah tepat dengan kasus yang diberikan."
      />
      <TeamSlide
        logoSrc="/images/logos/PDD 1.svg"
        logoImg="/images/pages/main/teams/15.png"
        logoAlt="PDD"
        logoJudul="PDD"
        logoDeskripsi="PDD bertugas untuk publikasi dan dokumentasi dari Cluster, segala kegiatan Cluster akan didokumentasikan dan dipublikasikan oleh PDD. Bersama Humas, PDD menjaga branding Cluster melalui sosial media."
      />
      <TeamSlide
        logoSrc="/images/logos/SARPRAS 1.svg"
        logoImg="/images/pages/main/teams/17.png"
        logoAlt="SARPRAS"
        logoJudul="SARPRAS"
        logoDeskripsi="Sarpras bertanggungjawab menyediakan fasilitas untuk para penganalisis Cluster, baik software maupun perlengkapan untuk kegiatan offline Cluster. Sarpras juga bertugas untuk mengurus birokrasi dari Cluster. 
"
      />
      <TeamSlide
        logoSrc="/images/logos/TEMA 1.svg"
        logoImg="/images/pages/main/teams/9.png"
        logoAlt="TEMA"
        logoJudul="TEMA"
        logoDeskripsi="Tim ini bertindak pada pelaksanaan kegiatan-kegiatan Cluster, khususnya pada internal cluster itu sendiri. Tim yang diketuai oleh Ale ini bertanggungjawab membangun keharmonisan serta menyelenggarakan kegiatan-kegiatan pelatihan untuk internal cluster."
      />
    </TeamsCarousel>
  );
};

export default TeamsSection;
