"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/Button";

const Navbar = () => {
  const ourServicesToggleRef = useRef<HTMLInputElement>(null);
  const ourServicesTriggerRef = useRef<HTMLLabelElement>(null);
  const ourServicesMenuRef = useRef<HTMLDivElement>(null);

  const closeOurServices = useCallback(() => {
    if (ourServicesToggleRef.current)
      ourServicesToggleRef.current.checked = false;
  }, []);

  // Close on initial mount (handles browsers restoring form state).
  useEffect(() => {
    closeOurServices();
  }, [closeOurServices]);

  // Close when clicking outside the dropdown (including the rest of navbar).
  useEffect(() => {
    const onOutsideInteractCapture = (event: Event) => {
      const toggle = ourServicesToggleRef.current;
      if (!toggle?.checked) return;

      const target = event.target;
      if (!(target instanceof Node)) return;

      if (target === toggle) return;
      if (ourServicesTriggerRef.current?.contains(target)) return;
      if (ourServicesMenuRef.current?.contains(target)) return;

      toggle.checked = false;
    };

    document.addEventListener("mousedown", onOutsideInteractCapture, true);
    // document.addEventListener("touchstart", onOutsideInteractCapture, true);

    return () => {
      document.removeEventListener("mousedown", onOutsideInteractCapture, true);
      document.removeEventListener(
        "touchstart",
        onOutsideInteractCapture,
        true,
      );
    };
  }, []);

  return (
    <div className="w-full flex justify-center">
      <div className="w-[min(1400px,calc(100vw-2rem))] h-18 bg-red-950/30 rounded-[1567.88px] outline-[1.57px] outline-offset-[-1.57px] outline-white/10 flex justify-center items-center gap-40 fixed mt-4 z-50 backdrop-blur-sm">
        <div className="flex justify-start items-center gap-7">
          <img
            className="w-14.5 h-13.25"
            src="./icons/cluster-icon.png"
            alt="Cluster icon"
          />
          <div className="justify-start text-white text-sm font-normal italic font-['Lora']">
            Club of Statistician and Surveyor
          </div>
        </div>
        <div className="h-14 flex justify-start items-center gap-10">
          <div className="flex justify-start items-center gap-10">
            <div
              data-property-1="Frame 6"
              className="w-20 inline-flex flex-col justify-start items-start"
            >
              <div className="w-20 h-9 text-center justify-start text-white text-2xl font-bold font-['Poppins'] cursor-pointer relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[3px] after:w-full after:bg-white after:origin-left after:scale-x-0 after:transition-transform after:duration-200 after:ease-out hover:after:scale-x-100">
                About
              </div>
              <div className="w-[5px] h-0 opacity-0 outline outline-[3px] outline-offset-[-1.50px] outline-white" />
            </div>
            <div className="relative">
              <input
                id="our-services-toggle"
                type="checkbox"
                ref={ourServicesToggleRef}
                className="peer sr-only"
              />

              <label
                htmlFor="our-services-toggle"
                ref={ourServicesTriggerRef}
                data-property-1="Frame 6"
                className="w-full flex justify-start items-center gap-2 flex-wrap content-center cursor-pointer list-none [&::-webkit-details-marker]:hidden group select-none relative z-50 peer-checked:[&_svg]:rotate-180"
              >
                <span className="w-40 h-9 text-center justify-start text-white text-2xl font-bold font-['Poppins'] relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[3px] after:w-full after:bg-white after:origin-left after:scale-x-0 after:transition-transform after:duration-200 after:ease-out group-hover:after:scale-x-100">
                  Our Services
                </span>
                <span>
                  <ChevronDown className="transition-transform duration-200 ease-out" />
                </span>
              </label>

              <div
                aria-hidden="true"
                className="fixed inset-0 hidden peer-checked:block bg-transparent z-40"
                onClick={closeOurServices}
                onMouseDown={closeOurServices}
                onTouchStart={closeOurServices}
              />

              <div
                ref={ourServicesMenuRef}
                className="absolute left-0 top-full mt-3 w-56 bg-red-950/80 rounded-[14px] outline outline-[1.57px] outline-offset-[-1.57px] outline-white/10 py-2 flex flex-col opacity-0 -translate-y-1 pointer-events-none transition-all duration-200 ease-out peer-checked:opacity-100 peer-checked:translate-y-0 peer-checked:pointer-events-auto z-50"
              >
                <label htmlFor="our-services-toggle" className="block">
                  <Link
                    href="/ourservices"
                    onClick={closeOurServices}
                    className="block px-4 py-2 text-white text-xl font-bold font-['Poppins'] hover:bg-white/5 transition-colors duration-200"
                  >
                    Analisis Data
                  </Link>
                </label>
                <label htmlFor="our-services-toggle" className="block">
                  <Link
                    href="/ourservices"
                    onClick={closeOurServices}
                    className="block px-4 py-2 text-white text-xl font-bold font-['Poppins'] hover:bg-white/5 transition-colors duration-200"
                  >
                    Konsultasi
                  </Link>
                </label>
                <label htmlFor="our-services-toggle" className="block">
                  <Link
                    href="/ourservices"
                    onClick={closeOurServices}
                    className="block px-4 py-2 text-white text-xl font-bold font-['Poppins'] hover:bg-white/5 transition-colors duration-200"
                  >
                    Survei
                  </Link>
                </label>
              </div>
            </div>
            <div
              data-property-1="Frame 6"
              className="w-28 inline-flex flex-col justify-start items-start"
            >
              <div className="self-stretch h-9 text-center justify-start text-white text-2xl font-bold font-['Poppins'] cursor-pointer relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[3px] after:w-full after:bg-white after:origin-left after:scale-x-0 after:transition-transform after:duration-200 after:ease-out hover:after:scale-x-100">
                Products
              </div>
              <div className="w-[5px] h-0 opacity-0 outline outline-[3px] outline-offset-[-1.50px] outline-white" />
            </div>
            <div
              data-property-1="Frame 6"
              className="w-20 inline-flex flex-col justify-start items-start"
            >
              <div className="self-stretch h-9 text-center justify-start text-white text-2xl font-bold font-['Poppins'] cursor-pointer relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[3px] after:w-full after:bg-white after:origin-left after:scale-x-0 after:transition-transform after:duration-200 after:ease-out hover:after:scale-x-100">
                Events
              </div>
              <div className="w-[5px] h-0 opacity-0 outline outline-[3px] outline-offset-[-1.50px] outline-white" />
            </div>
          </div>
          <Button data-property-1="Frame 2" className="font-bold">
            Contact Us
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
