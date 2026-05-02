import Image from "next/image";
import ScrollSection from "@/components/ui/ScrollSection";

const steps = [
  { id: 1, title: "Discussion", description: "Pahami kebutuhan anda" },
  { id: 2, title: "Choose Service", description: "Penentuan metode uji" },
  { id: 3, title: "Execution", description: "Pengolahan data" },
  { id: 4, title: "Output", description: "Penyerahan & diskusi hasil" },
];

const ProcessFlowSection = () => {
  return (
    <section className="relative w-full py-20 overflow-hidden">
      <div className="relative w-full max-w-7xl mx-auto px-10 flex flex-col items-center gap-14">

        {/* Histogram icon — anchored ke pojok kiri atas content container,
            sama seperti Sigma/Table di OurServicesSection */}
        <div className="absolute -top-4 -left-4 w-36 h-24 pointer-events-none select-none z-0 animate-float">
          <Image
            src="/icons/histogram.svg"
            alt=""
            fill
            className="object-contain object-top-left"
            aria-hidden="true"
          />
        </div>

        {/* Section Title */}
        <ScrollSection>
          <h2 className="text-center text-orange-200 text-4xl font-bold font-heading uppercase tracking-widest">
            PROCESS FLOW
          </h2>
        </ScrollSection>

        {/* Steps row */}
        <ScrollSection className="self-stretch py-10 relative">
          {/* Connecting line — horizontal on desktop */}
          <div className="hidden md:block absolute top-18 left-[12.5%] right-[12.5%] h-0.5 opacity-30 bg-linear-to-r from-orange-300/0 via-orange-300 to-orange-300/0" />

          {/* Connecting line — vertical on mobile */}
          <div className="md:hidden absolute left-1/2 -translate-x-1/2 top-8 bottom-8 w-0.5 opacity-30 bg-linear-to-b from-orange-300/0 via-orange-300 to-orange-300/0" />

          <div className="flex flex-col md:flex-row md:justify-between items-center md:items-start gap-10 md:gap-0">
            {steps.map((step) => (
              <div key={step.id} className="relative z-10 flex flex-col items-center gap-4 flex-1">
                {/* Circle */}
                <div className="w-16 h-16 bg-pink-950 rounded-full shadow-[0px_0px_32px_0px_rgba(226,179,91,0.15)] outline-2 -outline-offset-2 outline-orange-300/30 flex items-center justify-center">
                  <span className="text-orange-300 text-xl font-bold font-body leading-8">
                    {step.id}
                  </span>
                </div>

                {/* Title + Description */}
                <div className="flex flex-col items-center gap-1 text-center px-4">
                  <span className="text-white text-xl font-bold font-heading">
                    {step.title}
                  </span>
                  <span className="text-white/70 text-base font-normal font-spartan">
                    {step.description}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollSection>

      </div>
    </section>
  );
};

export default ProcessFlowSection;
