import Image from "next/image";
import Link from "next/link";

const CTASection = () => {
  return (
    <section className="relative w-full h-168 overflow-hidden flex items-center justify-center">

      {/* Background image — paling atas dari halaman, di-overlay dengan konten */}
      {/* <div className="absolute inset-0 z-0">
        <Image
          src="/background/beautiful-shot-starry-night-sky1.png"
          alt=""
          fill
          className="object-cover object-center opacity-70"
          aria-hidden="true"
        />
      </div> */}

      {/* CTA Card */}
      <div className="group relative z-10 w-full max-w-250 mx-auto px-10 py-20 rounded-3xl shadow-[0px_20px_40px_0px_rgba(0,0,0,0.40)] outline-2 -outline-offset-2 outline-white/20 hover:outline-white hover:shadow-[0px_0px_60px_0px_rgba(255,255,255,0.25)] transition-all duration-500 flex flex-col items-center gap-10"
        style={{
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(166,31,98,0.20) 0%, rgba(72,6,22,0.20) 100%)",
        }}
      >
        {/* Bintang.svg — pojok kiri atas card, floating animation */}
        <div className="absolute -top-14 -left-14 w-40 h-40 pointer-events-none select-none animate-float">
          <Image
            src="/icons/Bintang.svg"
            alt=""
            fill
            className="object-contain"
            aria-hidden="true"
          />
        </div>

        {/* Bintang 2.svg — pojok kanan bawah card, floating animation (delayed) */}
        <div className="absolute -bottom-14 -right-14 w-40 h-40 pointer-events-none select-none animate-float-delayed">
          <Image
            src="/icons/Bintang 2.svg"
            alt=""
            fill
            className="object-contain"
            aria-hidden="true"
          />
        </div>

        {/* Heading */}
        <h2
          className="text-center text-white text-3xl font-bold font-heading max-w-170.5"
          style={{ textShadow: "0px 4px 30px rgba(251, 232, 232, 0.70)" }}
        >
          Siap memecahkan masalah data Anda bersama Cluster?
        </h2>

        {/* Contact Us button */}
        <Link
          href="https://api.whatsapp.com/message/JETFKOMUOV7ON1?autoload=1&app_absent=0"
          target="_blank"
          rel="noopener noreferrer"
          className="w-72 h-14 px-7 py-3.5 bg-pink-950 rounded-2xl shadow-[0px_0px_22.5px_0px_rgba(156,55,73,1.00)] outline-[3px] -outline-offset-[3px] outline-white flex items-center justify-center gap-3.5 transition-all duration-200 hover:bg-rose-800 hover:shadow-[0px_0px_40px_0px_rgba(220,38,90,0.80)] hover:scale-105 hover:-outline-offset-[3px] hover:outline-rose-300 active:scale-95"
        >
          <span className="text-white text-2xl font-bold font-body">Contact Us</span>
        </Link>
      </div>

    </section>
  );
};

export default CTASection;
