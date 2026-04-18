"use client";

import React from "react";
import dynamic from "next/dynamic";

const ClientFloatingDecorations = dynamic(
  () => import("@/components/ui/ClientFloatingDecorations"),
  {
    ssr: false,
    loading: () => null,
  },
);

const ClientFloatingDecorationsNoSSR = () => {
  return <ClientFloatingDecorations />;
};

export default ClientFloatingDecorationsNoSSR;
