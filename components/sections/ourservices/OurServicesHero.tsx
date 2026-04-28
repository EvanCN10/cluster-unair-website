import Image from "next/image";

const OurServicesHero = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* Layer 1 (z-10): Glow circles (CahayaSetiapOrangDalamTim) */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="absolute bottom-[10%] left-[7%]  w-32 h-32 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-[12%] left-[17%] w-32 h-40 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-[15%] left-[26%] w-32 h-32 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-[18%] left-[35%] w-32 h-32 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-[17%] left-[46%] w-36 h-48 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-[17%] left-[58%] w-28 h-32 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-[15%] left-[69%] w-28 h-32 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-[14%] left-[80%] w-28 h-32 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-[12%] left-[89%] w-28 h-32 bg-white rounded-full blur-3xl" />
      </div>

      {/* Layer 1.5 (z-[15]): Rectangle — terkunci di bawah FotoTim, mengisi lebar penuh browser */}

      {/* Layer 2 (z-20): FotoTim + Rectangle — same container, Rectangle rendered first (under photo) */}
      <div className="absolute inset-0 z-20">
        {/* Rectangle — di dalam container FotoTim, di bawah Image dalam DOM → terkunci dengan FotoTim */}
        <div className="absolute bottom-0 left-0 w-full h-11 bg-linear-to-b from-orange-200/30 to-pink-900/0 pointer-events-none" />
        <Image
          src="/images/pages/ourservices/hero-team.png"
          alt="Cluster team"
          fill
          className="object-cover object-bottom mix-blend-multiply"
          priority
        />
      </div>

      {/* Layer 3 (z-30): Text content — shifted up so it doesn't overlap team faces */}
      <div className="relative z-30 w-full max-w-[900px] px-5 flex flex-col items-center gap-5 text-center mb-[30vh]">
        <h1 className="w-full text-center text-orange-200 text-4xl sm:text-5xl md:text-6xl font-bold font-heading uppercase leading-[1.1] md:leading-[61.60px] tracking-wide [text-shadow:_0px_4px_5px_rgb(0_0_0_/_0.50)]">
          Your Trusted Partner
          <br />
          in Data Specialist
        </h1>

        <p className="opacity-90 text-white text-lg sm:text-xl md:text-2xl font-semibold font-spartan leading-7 [text-shadow:_0px_4px_5px_rgb(0_0_0_/_0.50)] max-w-[800px]">
          Pendamping ahli statistik untuk riset akademik dan kebutuhan bisnis
          anda.
        </p>

        <div className="pb-6 pt-2">
          <a
            href="#our-services"
            className="px-10 sm:px-14 py-4 sm:py-5 bg-gradient-to-b from-yellow-400 to-amber-500 rounded-2xl shadow-[0px_4px_20px_0px_rgba(255,152,0,0.30)] outline outline-4 outline-offset-[-4px] outline-red-900 flex justify-center items-center cursor-pointer hover:opacity-90 transition-opacity duration-200"
          >
            <span className="text-rose-900 text-base sm:text-xl font-bold font-body uppercase tracking-wide">
              EXPLORE SERVICES
            </span>
          </a>
        </div>
      </div>

      {/* Layer 4 (z-40): Bottom gradient — transitions hero into the next section */}
      <div className="absolute bottom-0 left-0 w-full h-[75px] bg-gradient-to-b from-transparent to-background pointer-events-none z-40" />
    </section>
  );
};

export default OurServicesHero;
