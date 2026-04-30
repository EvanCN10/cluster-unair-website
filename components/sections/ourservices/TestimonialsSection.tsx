import { testimonials } from "@/constants/testimonials";
import type { TestimonialItem } from "@/types";

const TestimonialCard = ({ item }: { item: TestimonialItem }) => (
  <div className="shrink-0 w-64 h-80 mr-6 relative bg-pink-950 rounded-xl outline-2 -outline-offset-2 outline-white/30 p-6 flex flex-col justify-between">
    <p className="text-white text-base font-medium font-heading leading-6">
      &ldquo;{item.quote}&rdquo;
    </p>
    <span className="text-white text-base font-semibold font-body leading-6">
      {item.name}
    </span>
  </div>
);

const TestimonialsSection = () => {
  // Duplikat array sekali agar seamless loop: animasi -50% = panjang satu set
  const doubled = [...testimonials, ...testimonials];

  return (
    <section className="w-full py-12 bg-red-950/30 shadow-[0px_4px_5px_0px_rgba(244,206,183,0.30)] backdrop-blur-[2px] overflow-hidden flex flex-col items-center gap-8">

      {/* Title */}
      <h2 className="text-center text-orange-200 text-4xl font-bold font-heading leading-[57.60px]">
        TESTIMONIALS
      </h2>

      {/* Marquee track */}
      <div className="w-full overflow-hidden">
        <div
          className="flex animate-marquee"
          style={{ width: "max-content" }}
        >
          {doubled.map((item, idx) => (
            <TestimonialCard key={`${item.id}-${idx}`} item={item} />
          ))}
        </div>
      </div>

    </section>
  );
};

export default TestimonialsSection;
