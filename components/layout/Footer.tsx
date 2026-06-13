import React from "react";
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";
import { ButtonLink } from "../ui/Button";
import Link from "next/link";
import FooterQuickLinks from "./FooterQuickLinks";

const Footer = () => {
  return (
    <div
      className="w-full h-auto flex flex-col justify-start items-center gap-12 overflow-hidden bg-cover bg-center px-6 py-12 sm:px-8 md:px-10 xl:h-[508.96px] xl:justify-center xl:gap-20 xl:px-12.75 xl:py-8.25 z-12 relative"
      style={{
        backgroundImage: "url('/background/footer-bg.avif')",
      }}
    >
      <div className="self-stretch grid grid-cols-1 items-start gap-12 sm:grid-cols-2 sm:gap-14 xl:flex xl:justify-center xl:items-center xl:gap-20">
        <div className="w-full self-stretch inline-flex flex-col justify-start items-center sm:items-start xl:w-96">
          <div className="self-stretch inline-flex justify-center sm:justify-start items-center gap-5">
            <div className="w-24 h-24 relative rounded-2xl border-2 border-black/10 overflow-hidden shrink-0">
              <Image
                className="object-cover"
                src="/icons/cluster-icon.avif"
                alt="Cluster"
                fill
                sizes="96px"
              />
            </div>
            <div className="inline-flex flex-col justify-start items-start">
              <div className="self-stretch flex flex-col justify-start items-start">
                <div className="self-stretch h-6 justify-center text-white text-[20.31px] font-semibold font-['Inter'] leading-6">
                  Cluster
                </div>
              </div>
              <div className="self-stretch pt-1 flex flex-col justify-start items-start">
                <div className="w-20 flex flex-col justify-start items-start">
                  <div className="self-stretch justify-center text-gray-400 text-[14.67px] font-normal font-['Inter']">
                    Club of Statistician and <br /> Surveyor
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="self-stretch flex flex-col items-center text-center sm:justify-start sm:items-start sm:text-left">
            <div className="w-full sm:w-72 xl:w-72 h-auto justify-center text-2xl sm:text-3xl font-bold leading-8 sm:leading-9 -mt-2 sm:mt-2 mb-6 sm:mb-2 bg-clip-text text-transparent bg-[linear-gradient(250deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.8)_40%,white_60%)]">
              Your Trusted <br /> Partner
              <br />
              In Data Spesialist.
            </div>
          </div>
          <div className="self-stretch inline-flex flex-wrap justify-center sm:justify-start items-center gap-3.5">
            <Link
              href="https://www.tiktok.com/@clusterunair?is_from_webapp=1&sender_device=pc"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer"
            >
              <div className="w-10 h-10 xl:w-11 xl:h-11 relative opacity-90 transition-opacity hover:opacity-100">
                <Image src="/icons/tiktok.svg" alt="TikTok" fill sizes="44px" />
              </div>
            </Link>
            <Link
              href="https://x.com/Clusterunair"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer"
            >
              <div className="w-10 h-10 xl:w-11 xl:h-11 relative opacity-90 transition-opacity hover:opacity-100">
                <Image src="/icons/twitter.svg" alt="Twitter" fill sizes="44px" />
              </div>
            </Link>
            <Link
              href="https://www.linkedin.com/company/cluster-universitas-airlangga/"
              rel="noopener noreferrer"
              target="_blank"
              className="cursor-pointer"
            >
              <div className="w-10 h-10 xl:w-11 xl:h-11 relative opacity-90 transition-opacity hover:opacity-100">
                <Image src="/icons/linked-in.svg" alt="LinkedIn" fill sizes="44px" />
              </div>
            </Link>
            <Link
              href="https://www.instagram.com/clusterunair?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              rel="noopener noreferrer"
              target="_blank"
              className="cursor-pointer"
            >
              <div className="w-10 h-10 xl:w-11 xl:h-11 relative opacity-90 transition-opacity hover:opacity-100">
                <Image src="/icons/instagram.svg" alt="Instagram" fill sizes="44px" />
              </div>
            </Link>
          </div>
        </div>
        <div className="w-full self-stretch inline-flex flex-col justify-start items-center gap-7 sm:items-start xl:w-48">
          <div className="self-stretch flex flex-col justify-start items-start">
            <div className="self-stretch justify-center text-center sm:text-left text-white text-base font-semibold font-['Inter'] uppercase tracking-wider">
              Quick Links
            </div>
          </div>
          <FooterQuickLinks />
        </div>
        <div className="w-full self-stretch inline-flex flex-col justify-start items-center gap-7 sm:items-start xl:w-72">
          <div className="self-stretch flex flex-col justify-start items-start">
            <div className="self-stretch justify-center text-center sm:text-left text-white text-base font-semibold font-['Inter'] uppercase tracking-wider">
              Contact
            </div>
          </div>
          <div className="self-stretch flex flex-col justify-start items-start gap-6">
            <div className="self-stretch flex items-start gap-4 xl:h-36 xl:relative xl:block">
              <a
                href="https://share.google/FNVmiALrx7Dbdqr0H"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get directions"
                className="w-9 h-9 bg-rose-500/10 rounded-[10px] inline-flex justify-center items-center shrink-0 xl:left-0 xl:top-0 xl:absolute"
              >
                <MapPin className="w-4.5 h-4.5 text-[#DB3233]" />
              </a>
              <div className="inline-flex flex-1 flex-col justify-start items-start gap-1 xl:pr-[1.53px] xl:left-[54.17px] xl:top-[-1.13px] xl:absolute">
                <div className="w-full xl:w-32 h-6 justify-center text-white text-base font-medium font-['Inter'] leading-6">
                  Headquarters
                </div>
                <div className="w-full xl:w-56 xl:h-24 justify-center text-gray-400 text-base font-normal font-['Inter'] leading-6">
                  Fakultas Sains dan Teknologi, Kampus C Universitas Airlangga,
                  Jl. Mulyorejo Surabaya 60115
                </div>
              </div>
            </div>
            <div className="self-stretch flex items-start gap-4 xl:h-14 xl:relative xl:block">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=clusterhimasta@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Compose email"
                className="w-9 h-9 bg-rose-500/10 rounded-lg inline-flex justify-center items-center shrink-0 xl:left-0 xl:top-0 xl:absolute"
              >
                <Mail className="w-4.5 h-4.5 text-[#DB3233]" />
              </a>
              <div className="inline-flex flex-1 flex-col justify-start items-start gap-1 xl:left-[54.17px] xl:top-[-1.13px] xl:absolute">
                <div className="w-full xl:w-16 h-6 justify-center text-white text-base font-medium font-['Inter'] leading-6">
                  Email Us
                </div>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=clusterhimasta@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full xl:w-60 h-6 justify-center text-gray-400 text-base font-normal font-['Inter'] leading-6 cursor-pointer"
                >
                  clusterhimasta@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full self-stretch inline-flex flex-col justify-start items-center gap-7 sm:items-start xl:w-72">
          <div className="self-stretch flex flex-col justify-start items-start">
            <div className="self-stretch justify-center text-center sm:text-left text-white text-base font-semibold font-['Inter'] uppercase tracking-wider">
              Location
            </div>
          </div>
          <div className="self-stretch pb-5 bg-zinc-900 rounded-xl outline-1 outline-offset-[-1.13px] outline-black/10 flex flex-col justify-start items-center gap-5 overflow-hidden">
            <div className="self-stretch h-40 relative border-b border-black/10 shrink-0">
              <Image
                className="object-cover"
                src="/background/location-map.avif"
                alt="Location map"
                fill
                sizes="(max-width: 768px) 100vw, 30vw"
              />
            </div>
            <ButtonLink
              href="https://share.google/FNVmiALrx7Dbdqr0H"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-60 p-3.5 rounded-md bg-[#DB3233] hover:bg-[#af1616] text-base font-bold font-['Inter']"
            >
              Get Directions
            </ButtonLink>
          </div>
        </div>
      </div>
      <div className="self-stretch pt-9 flex flex-col gap-6 md:flex-row md:justify-between md:items-center">
        <div className="inline-flex flex-col justify-start items-center md:items-start">
          <div className="w-full h-auto text-center md:text-left justify-center text-gray-400 text-sm sm:text-base font-normal font-['Inter']">
            © 2026 All Rights Reserved. Club of Statistician and Surveyor
          </div>
        </div>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-5 md:items-center md:justify-start">
          <div className="inline-flex flex-col justify-start items-start">
            <div className="w-full h-5 justify-center text-center sm:text-left text-gray-400 text-sm font-normal font-['Inter'] uppercase tracking-wide">
              Supported By
            </div>
          </div>
          <div className="flex justify-start items-center gap-3.5">
            <div className="flex justify-start items-center gap-9">
              <div className="h-10 sm:h-12 w-auto max-w-60 relative flex items-center shrink-0">
                <Image
                  src="/icons/logo-unair-gabungan.avif"
                  alt="Universitas Airlangga"
                  width={240}
                  height={48}
                  style={{ width: "auto", height: "100%" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
