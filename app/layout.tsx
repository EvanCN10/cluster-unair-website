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
