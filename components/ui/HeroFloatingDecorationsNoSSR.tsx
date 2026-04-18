"use client";

import React from "react";
import dynamic from "next/dynamic";

const HeroFloatingDecorations = dynamic(
  () => import("@/components/ui/HeroFloatingDecorations"),
  {
    ssr: false,
    loading: () => null,
  },
);

const HeroFloatingDecorationsNoSSR = () => {
  return <HeroFloatingDecorations />;
};

export default HeroFloatingDecorationsNoSSR;
