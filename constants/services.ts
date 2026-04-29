import { ServiceItem } from "@/types";

export const services: ServiceItem[] = [
  {
    id: 1,
    title: "Analisis Data",
    description:
      "Layanan pengolahan dan pemodelan data statistik secara akurat dan komprehensif. Kami membantu menerjemahkan data mentah Anda menjadi output dan wawasan (insight) yang mudah dipahami untuk kebutuhan riset akademik maupun bisnis.",
    icon: "bar-chart",
    startPrice: "",
    badges: ["Output terstruktur", "Siap presentasi"],
    photo: "/images/pages/ourservices/analisis_data_New.png",
  },
  {
    id: 2,
    title: "Konsultasi",
    description:
      "Layanan pendampingan dan diskusi interaktif secara one-on-one bersama ahli statistik kami. Kami siap membantu Anda memecahkan kebingungan terkait metodologi penelitian, pemilihan uji statistik, hingga interpretasi output data.",
    icon: "phone",
    startPrice: "",
    badges: ["Diskusi terarah", "Metode lebih tepat"],
    photo: "/images/pages/ourservices/konsultasi_new.png",
  },
  {
    id: 3,
    title: "Survei",
    description:
      "Jasa perancangan, penyebaran kuesioner, hingga pengumpulan data primer di lapangan yang terstruktur dan reliabel. Kami memastikan data yang Anda dapatkan valid dan siap untuk dianalisis lebih lanjut.",
    icon: "clipboard",
    startPrice: "",
    badges: ["Online & offline", "Terdokumentasi"],
    photo: "/images/pages/ourservices/Survei.png",
  },
];
