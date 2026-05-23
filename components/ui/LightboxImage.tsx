"use client";

import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type LightboxImageProps = {
  src: string;
  alt?: string;
  /** Applied to the wrapper div — include size, rounded, border, position classes here */
  className?: string;
  sizes?: string;
};

const LightboxImage = ({
  src,
  alt = "",
  className,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
}: LightboxImageProps) => {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <div
        className={cn("relative overflow-hidden cursor-pointer", className)}
        onClick={() => setOpen(true)}
      >
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>

      {open ? (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
        >
          <div className="relative max-h-[90vh] max-w-[90vw] w-[90vw] h-[90vh]">
            <Image src={src} alt={alt} fill sizes="90vw" className="object-contain" />
          </div>
        </div>
      ) : null}
    </>
  );
};

export default LightboxImage;
