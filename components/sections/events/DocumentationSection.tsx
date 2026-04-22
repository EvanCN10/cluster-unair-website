import Image from "next/image";

const DocumentationSection = () => {
  return (
    <section className="w-full max-w-360 mx-auto px-10 pt-10 pb-25 flex flex-col gap-10">
      {/* Heading */}
      <div className="w-full flex flex-col items-center py-1">
        <h2 className="text-orange-200 text-5xl font-bold font-heading uppercase tracking-widest text-center">
          LAST YEAR DOCUMENTATION
        </h2>
      </div>

      {/* Photo grid — 4 cols × 3 rows, 16px gap */}
      <div
        className="w-full grid gap-4"
        style={{
          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
          gridTemplateRows: "200px 200px 200px",
        }}
      >
        {/* Col 1–2, Row 1–2 — large spanning block */}
        <div
          className="relative bg-[#4a0414] rounded-xl overflow-hidden"
          style={{ gridColumn: "1 / span 2", gridRow: "1 / span 2" }}
        >
          <Image
            src="/images/pages/event/documentation/Row 1 & 2.png"
            alt="Documentation row 1 and 2"
            fill
            className="object-cover"
          />
        </div>

        {/* Col 3–4, Row 1 — wide top-right block */}
        <div
          className="relative bg-[#4a0414] rounded-xl overflow-hidden"
          style={{ gridColumn: "3 / span 2", gridRow: "1" }}
        >
          <Image
            src="/images/pages/event/documentation/Background.png"
            alt="Documentation background"
            fill
            className="object-cover"
          />
        </div>

        {/* Col 3, Row 2 */}
        <div
          className="relative bg-[#4a0414] rounded-xl overflow-hidden"
          style={{ gridColumn: "3", gridRow: "2" }}
        >
          <Image
            src="/images/pages/event/documentation/Background-1.png"
            alt="Documentation background 1"
            fill
            className="object-cover"
          />
        </div>

        {/* Col 4, Row 2 */}
        <div
          className="relative bg-[#4a0414] rounded-xl overflow-hidden"
          style={{ gridColumn: "4", gridRow: "2" }}
        >
          <Image
            src="/images/pages/event/documentation/Background-2.png"
            alt="Documentation background 2"
            fill
            className="object-cover"
          />
        </div>

        {/* Col 1, Row 3 */}
        <div
          className="relative bg-[#4a0414] rounded-xl overflow-hidden"
          style={{ gridColumn: "1", gridRow: "3" }}
        >
          <Image
            src="/images/pages/event/documentation/Row 3 & 4.png"
            alt="Documentation row 3 and 4"
            fill
            className="object-cover"
          />
        </div>

        {/* Col 2–3, Row 3 — wide center-bottom block */}
        <div
          className="relative bg-[#4a0414] rounded-xl overflow-hidden"
          style={{ gridColumn: "2 / span 2", gridRow: "3" }}
        >
          <Image
            src="/images/pages/event/documentation/Background-3.png"
            alt="Documentation background 3"
            fill
            className="object-cover"
          />
        </div>

        {/* Col 4, Row 3 */}
        <div
          className="relative bg-[#4a0414] rounded-xl overflow-hidden"
          style={{ gridColumn: "4", gridRow: "3" }}
        >
          <Image
            src="/images/pages/event/documentation/Background-4.png"
            alt="Documentation background 4"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default DocumentationSection;
