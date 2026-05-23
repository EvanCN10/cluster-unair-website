import Image from "next/image";

const OurServicesHero = () => {
  return (
    <section className="relative w-full min-h-screen xl:min-h-0 xl:h-auto flex flex-col overflow-hidden">
      {/* Radial vignette gradient */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 140% 90% at 50% 40%, rgba(53,23,41,0) 0%, rgba(53,23,41,0.95) 85%)",
        }}
      />

      {/* Text content block */}
      <div className="relative z-10 w-full max-w-225 mx-auto px-5 flex flex-col items-center gap-5 text-center pt-32.5 pb-8">
        <h1 className="w-full text-center text-primary-text text-4xl sm:text-5xl md:text-[64px] font-bold font-heading uppercase leading-[1.1] md:leading-[61.60px] tracking-[1px] [text-shadow:0px_4px_5px_rgb(0_0_0/0.50)]">
          Your Trusted Partner
          <br />
          in Data Specialist
        </h1>

        <p className="opacity-90 text-white text-lg sm:text-xl md:text-2xl font-semibold font-spartan leading-7 [text-shadow:0px_4px_5px_rgb(0_0_0/0.50)] max-w-200">
          Pendamping ahli statistik untuk riset akademik dan kebutuhan bisnis
          anda.
        </p>

        <div className="pb-4 pt-2">
          <a
            href="#our-services"
            className="px-15 py-5 bg-linear-to-b from-button1-bg-1 to-button1-bg-2 rounded-[15px] shadow-[0px_4px_10px_rgba(255,152,0,0.30)] outline-4 -outline-offset-4 outline-red-900 flex justify-center items-center cursor-pointer hover:opacity-90 transition-opacity duration-200"
          >
            <span className="text-button-text text-xl font-bold font-body uppercase tracking-[1px]">
              EXPLORE SERVICES
            </span>
          </a>
        </div>
      </div>

      {/* Spacer pushes photo to bottom; capped on xl so large monitors don't get a huge gap */}
      <div className="flex-1 xl:flex-none xl:h-12" />

      {/* Team photo card */}
      <div className="relative z-10 w-full px-4 sm:px-10 md:px-20 lg:px-33.75">
        <div className="relative w-full h-72 sm:h-96 md:h-112 lg:h-137.5 rounded-tl-[38px] rounded-tr-[38px] overflow-hidden">
          {/* Top fade — blends photo edge into background */}
          <div className="absolute top-0 left-0 right-0 h-20 bg-linear-to-b from-background to-transparent z-10 pointer-events-none" />
          <Image
            src="/images/pages/ourservices/ourservice_hero.jpeg"
            alt="Cluster team"
            fill
            sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 768px) calc(100vw - 80px), (max-width: 1024px) calc(100vw - 160px), calc(100vw - 270px)"
            className="object-cover object-center"
            priority
          />
        </div>
      </div>

      {/* Bottom gradient — transitions into next section */}
      <div className="absolute bottom-0 left-0 w-full h-18.75 bg-linear-to-b from-transparent to-background pointer-events-none z-40" />
    </section>
  );
};

export default OurServicesHero;
