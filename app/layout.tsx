import type { Metadata } from "next";
import { Montserrat, League_Spartan, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Setup Montserrat
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-heading",
  // variable ini harus sama persis dengan yang di globals.css
});

// Setup League Spartan
const leagueSpartan = League_Spartan({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-spartan",
});

// Setup Poppins
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Cluster HIMASTA Unair",
  description:
    "Data Analysis, Consultation & Survey Services by Cluster HIMASTA Unair",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <title>
          Cluster HIMASTA Unair | Jasa Analisis Data, Konsultasi, Survei
          Profesional UNAIR
        </title>
        <meta
          name="description"
          content="Cluster HIMASTA Unair menyediakan layanan analisis data, konsultasi statistik, dan survei profesional untuk riset akademik maupun bisnis. Didukung tim ahli statistik UNAIR, siap membantu Anda mengubah data menjadi insight bermakna."
        />
        <meta
          name="keywords"
          content="Cluster Unair, HIMASTA, Analisis Data, Konsultasi Statistik, Survei, Jasa Statistik, Universitas Airlangga, Data Science, Konsultan Data, Survei Online, Survei Offline, Predictive Analytics, Data UNAIR, Club of Statistician and Surveyor, Layanan Data Surabaya, Data Analysis, Data Consultation, Data Survey, Jasa Survei Surabaya, Konsultasi Data Surabaya, Statistik UNAIR"
        />
        <meta name="robots" content="index, follow" />
        <meta
          property="og:title"
          content="Cluster HIMASTA Unair | Jasa Analisis Data, Konsultasi, Survei Profesional UNAIR"
        />
        <meta
          property="og:description"
          content="Layanan analisis data, konsultasi statistik, dan survei profesional oleh Cluster HIMASTA UNAIR. Solusi data terpercaya untuk riset dan bisnis Anda."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://clusterunair.com/" />
        <meta
          property="og:image"
          content="https://clusterunair.com/icons/cluster-icon.png"
        />
        <meta property="og:site_name" content="Cluster HIMASTA Unair" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Cluster HIMASTA Unair | Jasa Analisis Data, Konsultasi, Survei Profesional UNAIR"
        />
        <meta
          name="twitter:description"
          content="Layanan analisis data, konsultasi statistik, dan survei profesional oleh Cluster HIMASTA UNAIR. Solusi data terpercaya untuk riset dan bisnis Anda."
        />
        <meta
          name="twitter:image"
          content="https://clusterunair.com/icons/cluster-icon.png"
        />
        <link rel="canonical" href="https://clusterunair.com/" />
      </head>
      {/* 
        Semua variable font diletakkan di body 
        agar bisa diakses oleh seluruh halaman
      */}
      <body
        className={`
        ${montserrat.variable} 
        ${leagueSpartan.variable} 
        ${poppins.variable}
        overflow-x-hidden
      `}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
