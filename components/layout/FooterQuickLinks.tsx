"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const FooterQuickLinks = () => {
  const pathname = usePathname();
  const router = useRouter();

  const onAboutUsClick: React.MouseEventHandler<HTMLAnchorElement> = (
    event,
  ) => {
    if (pathname === "/") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    router.push("/");
  };

  return (
    <div className="self-stretch flex flex-col justify-start items-start gap-5">
      <Link
        href="/"
        onClick={onAboutUsClick}
        className="block self-stretch justify-center text-center sm:text-left text-gray-400 text-base font-[16.93px] font-['Inter'] transition-colors hover:text-white cursor-pointer"
      >
        About Us
      </Link>

      <Link
        href="/ourservices"
        className="block self-stretch justify-center text-center sm:text-left text-gray-400 text-base font-normal font-['Inter'] transition-colors hover:text-white cursor-pointer"
      >
        Our Services
      </Link>

      <Link
        href="/products"
        className="block self-stretch justify-center text-center sm:text-left text-gray-400 text-base font-normal font-['Inter'] transition-colors hover:text-white cursor-pointer"
      >
        Products
      </Link>

      <Link
        href="/events"
        className="block self-stretch justify-center text-center sm:text-left text-gray-400 text-base font-normal font-['Inter'] transition-colors hover:text-white cursor-pointer"
      >
        Events
      </Link>
    </div>
  );
};

export default FooterQuickLinks;
