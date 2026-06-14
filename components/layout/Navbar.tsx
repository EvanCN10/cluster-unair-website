"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/Button";

const Navbar = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const ourServicesToggleRef = useRef<HTMLInputElement>(null);
  const ourServicesTriggerRef = useRef<HTMLDivElement>(null);
  const ourServicesMenuRef = useRef<HTMLDivElement>(null);

  const closeOurServices = useCallback(() => {
    if (ourServicesToggleRef.current)
      ourServicesToggleRef.current.checked = false;
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const closeMobileServices = useCallback(() => {
    setIsMobileServicesOpen(false);
  }, []);

  const closeAllMenus = useCallback(() => {
    closeOurServices();
    closeMobileMenu();
    closeMobileServices();
  }, [closeMobileMenu, closeMobileServices, closeOurServices]);

  // Close on initial mount (handles browsers restoring form state).
  useEffect(() => {
    closeOurServices();
  }, [closeOurServices]);

  // Lock background scroll while mobile menu is open.
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const htmlEl = document.documentElement;
    const bodyEl = document.body;

    const previousHtmlOverflow = htmlEl.style.overflow;
    const previousBodyOverflow = bodyEl.style.overflow;
    const previousBodyPaddingRight = bodyEl.style.paddingRight;

    // Prevent background scroll (some browsers scroll the <html> element).
    htmlEl.style.overflow = "hidden";
    bodyEl.style.overflow = "hidden";

    // Avoid layout shift when the scrollbar disappears.
    const scrollbarWidth = window.innerWidth - htmlEl.clientWidth;
    if (scrollbarWidth > 0) {
      bodyEl.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      htmlEl.style.overflow = previousHtmlOverflow;
      bodyEl.style.overflow = previousBodyOverflow;
      bodyEl.style.paddingRight = previousBodyPaddingRight;
    };
  }, [isMobileMenuOpen]);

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

  const onAboutClick: React.MouseEventHandler<HTMLAnchorElement> = (event) => {
    closeAllMenus();

    // Match footer behavior: on '/', About scrolls to top.
    if (pathname === "/") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const onSameRouteScrollTop = useCallback(
    (targetPath: string): React.MouseEventHandler<HTMLAnchorElement> =>
      (event) => {
        closeAllMenus();
        if (pathname === targetPath) {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      },
    [closeAllMenus, pathname],
  );

  const onSameRouteScrollToId = useCallback(
    (
        targetPath: string,
        targetId: string,
      ): React.MouseEventHandler<HTMLAnchorElement> =>
      (event) => {
        closeAllMenus();

        if (pathname !== targetPath) return;

        event.preventDefault();

        // Mobile drawer locks scroll via overflow:hidden.
        // Defer scrolling until after state updates/effects release the lock.
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            // Use a real hash update so CSS `:target` highlight animates.
            // Also re-trigger the animation when selecting the same item.
            if (window.location.hash === `#${targetId}`) {
              const cleared = new URL(window.location.href);
              cleared.hash = "";
              window.history.replaceState(null, "", cleared.toString());
            }

            window.location.hash = targetId;
          });
        });
      },
    [closeAllMenus, pathname],
  );

  return (
    <div className="w-full flex justify-center">
      <div className="w-[min(1400px,calc(100%-2rem))] h-18 bg-red-950/30 rounded-[1567.88px] outline-[1.57px] outline-offset-[-1.57px] outline-white/10 flex items-center justify-between fixed mt-4 z-50 backdrop-blur-sm gap-8 px-4 xl:px-5">
      <Link href="/" onClick={onAboutClick} className="cursor-pointer">
        <div className="flex justify-start items-center gap-3 xl:gap-4">
          <div className="w-14 h-13 relative">
            <Image
              className="object-contain"
              src="/icons/cluster-icon.avif"
              alt="Cluster icon"
              fill
              sizes="56px"
            />
          </div>
          <div className="justify-start text-white font-normal italic font-['Lora'] hidden sm:block whitespace-nowrap max-w-[220px] xl:text-sm xl:max-w-none xl:overflow-visible xl:text-clip">
            Club of Statistician and Surveyor
          </div>
        </div>
      </Link>
        {/* Desktop menu */}
        <div className="h-14 hidden lg:flex justify-start items-center gap-6 xl:gap-10 min-w-0">
          <div className="flex justify-start items-center gap-6 xl:gap-10 min-w-0">
            <div
              data-property-1="Frame 6"
              className="w-20 inline-flex flex-col justify-start items-start"
            >
              <Link
                href="/"
                onClick={onAboutClick}
                className="w-20 h-9 inline-flex items-center justify-center text-center text-white text-xl xl:text-2xl font-bold font-['Poppins'] leading-none cursor-pointer whitespace-nowrap relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[3px] after:w-full after:bg-white after:origin-left after:scale-x-0 after:transition-transform after:duration-200 after:ease-out hover:after:scale-x-100"
              >
                About
              </Link>
              <div className="w-[5px] h-0 opacity-0 outline outline-[3px] outline-offset-[-1.50px] outline-white" />
            </div>
            <div className="relative">
              <input
                id="our-services-toggle"
                type="checkbox"
                ref={ourServicesToggleRef}
                className="peer sr-only"
              />

              <div
                ref={ourServicesTriggerRef}
                data-property-1="Frame 6"
                className="w-full flex justify-start items-center gap-2 list-none [&::-webkit-details-marker]:hidden group select-none relative z-50 peer-checked:[&_svg]:rotate-180"
              >
                <Link
                  href="/ourservices"
                  onClick={onSameRouteScrollTop("/ourservices")}
                  className="w-40 h-9 inline-flex items-center justify-center text-center text-white text-xl xl:text-2xl font-bold font-['Poppins'] leading-none whitespace-nowrap cursor-pointer relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[3px] after:w-full after:bg-white after:origin-left after:scale-x-0 after:transition-transform after:duration-200 after:ease-out group-hover:after:scale-x-100"
                >
                  Our Services
                </Link>

                {/* Chevron ONLY toggles dropdown */}
                <label
                  htmlFor="our-services-toggle"
                  aria-label="Toggle Our Services menu"
                  className="cursor-pointer"
                >
                  <ChevronDown className="transition-transform duration-200 ease-out" />
                </label>
              </div>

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
                    href="/ourservices#our-service-analisis"
                    onClick={onSameRouteScrollToId(
                      "/ourservices",
                      "our-service-analisis",
                    )}
                    className="block px-4 py-2 text-white text-xl font-bold font-['Poppins'] hover:bg-white/5 transition-colors duration-200"
                  >
                    Analisis Data
                  </Link>
                </label>
                <label htmlFor="our-services-toggle" className="block">
                  <Link
                    href="/ourservices#our-service-konsultasi"
                    onClick={onSameRouteScrollToId(
                      "/ourservices",
                      "our-service-konsultasi",
                    )}
                    className="block px-4 py-2 text-white text-xl font-bold font-['Poppins'] hover:bg-white/5 transition-colors duration-200"
                  >
                    Konsultasi
                  </Link>
                </label>
                <label htmlFor="our-services-toggle" className="block">
                  <Link
                    href="/ourservices#our-service-survei"
                    onClick={onSameRouteScrollToId(
                      "/ourservices",
                      "our-service-survei",
                    )}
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
              <Link
                href="/products"
                onClick={onSameRouteScrollTop("/products")}
                className="self-stretch h-9 inline-flex items-center justify-center text-center text-white text-xl xl:text-2xl font-bold font-['Poppins'] leading-none cursor-pointer whitespace-nowrap relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[3px] after:w-full after:bg-white after:origin-left after:scale-x-0 after:transition-transform after:duration-200 after:ease-out hover:after:scale-x-100"
              >
                Products
              </Link>
              <div className="w-[5px] h-0 opacity-0 outline outline-[3px] outline-offset-[-1.50px] outline-white" />
            </div>
            <div
              data-property-1="Frame 6"
              className="w-20 inline-flex flex-col justify-start items-start"
            >
              <Link
                href="/events"
                onClick={onSameRouteScrollTop("/events")}
                className="self-stretch h-9 inline-flex items-center justify-center text-center text-white text-xl xl:text-2xl font-bold font-['Poppins'] leading-none cursor-pointer whitespace-nowrap relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[3px] after:w-full after:bg-white after:origin-left after:scale-x-0 after:transition-transform after:duration-200 after:ease-out hover:after:scale-x-100"
              >
                Events
              </Link>
              <div className="w-[5px] h-0 opacity-0 outline outline-[3px] outline-offset-[-1.50px]  outline-white" />
            </div>
          </div>
          <Link
            href="https://api.whatsapp.com/message/JETFKOMUOV7ON1?autoload=1&app_absent=0"
            rel="noopener noreferrer"
            target="_blank"
          >
            <Button
              data-property-1="Frame 2"
              className="font-bold px-4 xl:px-5 text-xl xl:text-2xl whitespace-nowrap"
            >
              Contact Us
            </Button>
          </Link>
        </div>

        {/* Mobile/Tablet burger */}
        <div className="lg:hidden">
          <motion.button
            type="button"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className="w-11 h-11 inline-flex items-center justify-center rounded-full bg-white/5 outline outline-1 outline-offset-[-1px] outline-white/15 backdrop-blur-sm cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 520, damping: 28 }}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen ? (
          <>
            <motion.div
              key="mobile-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="fixed inset-0 z-50 bg-black/40"
              onClick={closeAllMenus}
            />

            <motion.aside
              key="mobile-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "tween",
                duration: 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed right-0 top-0 z-[60] h-dvh w-[min(360px,86vw)] bg-red-950/90 backdrop-blur-md outline outline-1 outline-white/10"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              <div className="h-full flex flex-col">
                <div className="h-18 px-5 flex items-center justify-between border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 relative">
                      <Image
                        className="object-contain"
                        src="/icons/cluster-icon.avif"
                        alt="Cluster icon"
                        fill
                        sizes="40px"
                      />
                    </div>
                    <div className="text-white text-sm font-normal italic font-['Lora']">
                      Menu
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    aria-label="Close menu"
                    onClick={closeAllMenus}
                    className="w-11 h-11 inline-flex items-center justify-center rounded-full bg-white/5 outline outline-1 outline-offset-[-1px] outline-white/15 cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 520, damping: 28 }}
                  >
                    <X size={24} />
                  </motion.button>
                </div>

                <nav className="flex-1 px-5 py-6 flex flex-col gap-5">
                  <Link
                    href="/"
                    onClick={onAboutClick}
                    className="text-white text-2xl font-bold font-['Poppins']"
                  >
                    About
                  </Link>

                  <div className="flex flex-col gap-3">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        href="/ourservices"
                        onClick={onSameRouteScrollTop("/ourservices")}
                        className="text-white text-2xl font-bold font-['Poppins']"
                      >
                        Our Services
                      </Link>
                      <button
                        type="button"
                        aria-label="Toggle Our Services menu"
                        onClick={() => setIsMobileServicesOpen((o) => !o)}
                        className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-white/5 outline outline-1 outline-offset-[-1px] outline-white/10 cursor-pointer"
                      >
                        <ChevronDown
                          className={`transition-transform duration-200 ease-out opacity-70 ${
                            isMobileServicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {isMobileServicesOpen ? (
                      <div className="pl-4 flex flex-col gap-2">
                        <Link
                          href="/ourservices#our-service-analisis"
                          onClick={onSameRouteScrollToId(
                            "/ourservices",
                            "our-service-analisis",
                          )}
                          className="text-white/90 text-xl font-bold font-['Poppins']"
                        >
                          Analisis Data
                        </Link>
                        <Link
                          href="/ourservices#our-service-konsultasi"
                          onClick={onSameRouteScrollToId(
                            "/ourservices",
                            "our-service-konsultasi",
                          )}
                          className="text-white/90 text-xl font-bold font-['Poppins']"
                        >
                          Konsultasi
                        </Link>
                        <Link
                          href="/ourservices#our-service-survei"
                          onClick={onSameRouteScrollToId(
                            "/ourservices",
                            "our-service-survei",
                          )}
                          className="text-white/90 text-xl font-bold font-['Poppins']"
                        >
                          Survei
                        </Link>
                      </div>
                    ) : null}
                  </div>

                  <Link
                    href="/products"
                    onClick={onSameRouteScrollTop("/products")}
                    className="text-white text-2xl font-bold font-['Poppins']"
                  >
                    Products
                  </Link>
                  <Link
                    href="/events"
                    onClick={onSameRouteScrollTop("/events")}
                    className="text-white text-2xl font-bold font-['Poppins']"
                  >
                    Events
                  </Link>
                </nav>

                <div className="px-5 pb-6">
                  <Link
                    href="https://api.whatsapp.com/message/JETFKOMUOV7ON1?autoload=1&app_absent=0"
                    rel="noopener noreferrer"
                    target="_blank"
                    onClick={closeAllMenus}
                    className="block"
                  >
                    <Button
                      data-property-1="Frame 2"
                      className="font-bold w-full"
                    >
                      Contact Us
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
