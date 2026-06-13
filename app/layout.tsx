import { Montserrat, League_Spartan, Poppins } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const BASE_URL = "https://www.clusterunair.com";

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
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Cluster UNAIR — Jasa Analisis Data, Konsultasi & Survei",
    template: "%s | Cluster UNAIR",
  },
  description:
    "Cluster HIMASTA Universitas Airlangga menyediakan jasa analisis data, konsultasi statistik, dan survei profesional. Solusi olah data terpercaya untuk riset akademik dan bisnis.",
  keywords: [
    "jasa analisis data",
    "jasa olah data",
    "analisis data",
    "olah data",
    "jasa konsultasi data",
    "konsultasi statistik",
    "jasa survei",
    "olah data SPSS",
    "olah data statistik",
    "jasa skripsi statistik",
    "PLS-SEM",
    "uji asumsi klasik",
    "uji ANOVA",
    "cluster unair",
    "HIMASTA UNAIR",
    "Universitas Airlangga",
    "data analyst Surabaya",
  ],
  authors: [
    { name: "Cluster HIMASTA UNAIR", url: BASE_URL },
  ],
  creator: "Cluster HIMASTA Universitas Airlangga",
  publisher: "Cluster HIMASTA Universitas Airlangga",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: BASE_URL,
    siteName: "Cluster UNAIR",
    title: "Cluster UNAIR — Jasa Analisis Data, Konsultasi & Survei",
    description:
      "Layanan analisis data, konsultasi statistik, dan survei profesional dari Cluster HIMASTA Universitas Airlangga. Ubah data mentah menjadi wawasan bermakna.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Cluster UNAIR — Jasa Analisis Data, Konsultasi & Survei",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cluster UNAIR — Jasa Analisis Data, Konsultasi & Survei",
    description:
      "Layanan analisis data, konsultasi statistik, dan survei profesional dari Cluster HIMASTA Universitas Airlangga.",
    images: ["/images/og-image.png"],
    creator: "@Clusterunair",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// JSON-LD Structured Data untuk Google Rich Results
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Cluster HIMASTA UNAIR",
  alternateName: "Club of Statistician and Surveyor",
  url: BASE_URL,
  logo: `${BASE_URL}/icons/cluster-icon.avif`,
  image: `${BASE_URL}/images/og-image.png`,
  description:
    "Cluster HIMASTA Universitas Airlangga menyediakan jasa analisis data, konsultasi statistik, dan survei profesional untuk riset akademik dan bisnis.",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Fakultas Sains dan Teknologi, Kampus C Universitas Airlangga, Jl. Mulyorejo",
    addressLocality: "Surabaya",
    postalCode: "60115",
    addressCountry: "ID",
  },
  email: "clusterhimasta@gmail.com",
  sameAs: [
    "https://www.instagram.com/clusterunair",
    "https://www.tiktok.com/@clusterunair",
    "https://x.com/Clusterunair",
    "https://www.linkedin.com/company/cluster-universitas-airlangga/",
  ],
  serviceType: [
    "Analisis Data",
    "Konsultasi Statistik",
    "Survei",
    "Olah Data SPSS",
  ],
  areaServed: {
    "@type": "Country",
    name: "Indonesia",
  },
  parentOrganization: {
    "@type": "Organization",
    name: "HIMASTA Universitas Airlangga",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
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

