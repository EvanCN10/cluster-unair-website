"use client";

import Image from "next/image";
import { useCallback, useState } from "react";

const DocumentationSection = () => {
  const [activeImage, setActiveImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  const openImage = useCallback((src: string, alt: string) => {
    setActiveImage({ src, alt });
  }, []);

  const closeImage = useCallback(() => {
    setActiveImage(null);
  }, []);

  return (
    <section className="w-full max-w-360 mx-auto px-10 pt-10 pb-25 flex flex-col gap-10">
      {/* Heading */}
      <div className="w-full flex flex-col items-center py-1">
        <h2 className="text-orange-200 text-[28px] sm:text-5xl xl:text-6xl font-bold font-heading uppercase tracking-widest text-center">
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
          className="group relative bg-[#4a0414] rounded-xl overflow-hidden cursor-pointer"
          style={{ gridColumn: "1 / span 2", gridRow: "1 / span 2" }}
          onClick={() =>
            openImage(
              "/images/pages/event/documentation/Row-1-&-2.png",
              "Documentation row 1 and 2",
            )
          }
        >
          <Image
            src="/images/pages/event/documentation/Row-1-&-2.png"
            alt="Documentation row 1 and 2"
            fill
            className="object-cover transition-transform duration-300 ease-out will-change-transform group-hover:scale-[1.05]"
          />
        </div>

        {/* Col 3–4, Row 1 — wide top-right block */}
        <div
          className="group relative bg-[#4a0414] rounded-xl overflow-hidden cursor-pointer"
          style={{ gridColumn: "3 / span 2", gridRow: "1" }}
          onClick={() =>
            openImage(
              "/images/pages/event/documentation/Background.png",
              "Documentation background",
            )
          }
        >
          <Image
            src="/images/pages/event/documentation/Background.png"
            alt="Documentation background"
            fill
            className="object-cover transition-transform duration-300 ease-out will-change-transform group-hover:scale-[1.05]"
          />
        </div>

        {/* Col 3, Row 2 */}
        <div
          className="group relative bg-[#4a0414] rounded-xl overflow-hidden cursor-pointer"
          style={{ gridColumn: "3", gridRow: "2" }}
          onClick={() =>
            openImage(
              "/images/pages/event/documentation/Background-1.png",
              "Documentation background 1",
            )
          }
        >
          <Image
            src="/images/pages/event/documentation/Background-1.png"
            alt="Documentation background 1"
            fill
            className="object-cover transition-transform duration-300 ease-out will-change-transform group-hover:scale-[1.05]"
          />
        </div>

        {/* Col 4, Row 2 */}
        <div
          className="group relative bg-[#4a0414] rounded-xl overflow-hidden cursor-pointer"
          style={{ gridColumn: "4", gridRow: "2" }}
          onClick={() =>
            openImage(
              "/images/pages/event/documentation/Background-2.png",
              "Documentation background 2",
            )
          }
        >
          <Image
            src="/images/pages/event/documentation/Background-2.png"
            alt="Documentation background 2"
            fill
            className="object-cover transition-transform duration-300 ease-out will-change-transform group-hover:scale-[1.05]"
          />
        </div>

        {/* Col 1, Row 3 */}
        <div
          className="group relative bg-[#4a0414] rounded-xl overflow-hidden cursor-pointer"
          style={{ gridColumn: "1", gridRow: "3" }}
          onClick={() =>
            openImage(
              "/images/pages/event/documentation/Row-3-&-4.png",
              "Documentation row 3 and 4",
            )
          }
        >
          <Image
            src="/images/pages/event/documentation/Row-3-&-4.png"
            alt="Documentation row 3 and 4"
            fill
            className="object-cover transition-transform duration-300 ease-out will-change-transform group-hover:scale-[1.05]"
          />
        </div>

        {/* Col 2–3, Row 3 — wide center-bottom block */}
        <div
          className="group relative bg-[#4a0414] rounded-xl overflow-hidden cursor-pointer"
          style={{ gridColumn: "2 / span 2", gridRow: "3" }}
          onClick={() =>
            openImage(
              "/images/pages/event/documentation/Background-3.png",
              "Documentation background 3",
            )
          }
        >
          <Image
            src="/images/pages/event/documentation/Background-3.png"
            alt="Documentation background 3"
            fill
            className="object-cover transition-transform duration-300 ease-out will-change-transform group-hover:scale-[1.05]"
          />
        </div>

        {/* Col 4, Row 3 */}
        <div
          className="group relative bg-[#4a0414] rounded-xl overflow-hidden cursor-pointer"
          style={{ gridColumn: "4", gridRow: "3" }}
          onClick={() =>
            openImage(
              "/images/pages/event/documentation/Background-4.png",
              "Documentation background 4",
            )
          }
        >
          <Image
            src="/images/pages/event/documentation/Background-4.png"
            alt="Documentation background 4"
            fill
            className="object-cover transition-transform duration-300 ease-out will-change-transform group-hover:scale-[1.05]"
          />
        </div>
      </div>

      {activeImage ? (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-4 py-6"
          onClick={closeImage}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <div
            className="w-[92vw] sm:w-[80vw] lg:w-[65vw] xl:w-[50vw] max-w-[960px] max-h-[70vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              width={1600}
              height={1000}
              className="w-full h-auto max-h-[70vh] object-contain rounded-xl"
              priority
            />
          </div>
        </div>
      ) : null}
    </section>
  );
};

export default DocumentationSection;
