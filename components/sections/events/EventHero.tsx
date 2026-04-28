import Image from "next/image";

const EventHero = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background image with multiply blend */}
      <Image
        src="/images/pages/event/hero-event.png"
        alt="Cluster event background"
        fill
        className="object-cover mix-blend-multiply"
        priority
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[900px] px-5 flex flex-col items-center gap-6 text-center">
        {/* Title */}
        <h1
          className="text-orange-200 text-6xl font-bold font-heading uppercase leading-[61.60px] tracking-wide [text-shadow:_0px_4px_4px_rgb(0_0_0_/_0.25)]"
        >
          Cluster Innovation
          <br />
          Forum 2026
        </h1>

        {/* Subtitle */}
        <p className="opacity-90 text-white text-lg font-normal font-spartan leading-7">
          Bergabunglah dalam rangkaian acara inovatif kami untuk mengeksplorasi
          potensi data, memperluas
          <br />
          jaringan profesional, dan menemukan wawasan strategis terbaru.
        </p>

        {/* Date badge */}
        <div className="py-6">
          <div className="px-6 py-3.5 bg-amber-300/5 rounded-md outline outline-1 outline-offset-[-1px] outline-amber-700 backdrop-blur-[2px] flex items-center gap-3">
            {/* Calendar icon */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
            >
              <rect
                x="2.5"
                y="3.33"
                width="15"
                height="13.34"
                rx="1"
                stroke="#B45309"
                strokeWidth="1.67"
              />
              <line
                x1="2.5"
                y1="8.33"
                x2="17.5"
                y2="8.33"
                stroke="#B45309"
                strokeWidth="1.67"
              />
              <line
                x1="6.67"
                y1="1.67"
                x2="6.67"
                y2="5"
                stroke="#B45309"
                strokeWidth="1.67"
                strokeLinecap="round"
              />
              <line
                x1="13.33"
                y1="1.67"
                x2="13.33"
                y2="5"
                stroke="#B45309"
                strokeWidth="1.67"
                strokeLinecap="round"
              />
            </svg>

            <span className="text-orange-100 text-base font-normal font-spartan">
              Date: COMING SOON
            </span>
          </div>
        </div>
      </div>

      {/* Bottom gradient rectangle — transitions hero into the next section */}
      <div className="absolute bottom-0 left-0 w-full h-[75px] bg-linear-to-b from-transparent to-background pointer-events-none z-20" />
    </section>
  );
};

export default EventHero;
