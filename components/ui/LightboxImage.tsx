"use client";

import React from "react";
import { cn } from "@/lib/utils";

type LightboxImageProps = Omit<
  React.ImgHTMLAttributes<HTMLImageElement>,
  "onClick" | "role"
>;

const LightboxImage = ({
  className,
  alt = "",
  ...props
}: LightboxImageProps) => {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <img
        {...props}
        alt={alt}
        className={cn("cursor-pointer", className)}
        onClick={() => setOpen(true)}
      />

      {open ? (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
        >
          <img
            {...props}
            alt={alt}
            className="max-h-[90vh] max-w-[90vw] object-contain"
          />
        </div>
      ) : null}
    </>
  );
};

export default LightboxImage;
