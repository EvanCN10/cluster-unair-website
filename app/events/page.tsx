import type { Metadata } from "next";
import EventHero from "@/components/sections/events/EventHero";
import EventActivitiesSection from "@/components/sections/events/EventActivitiesSection";
import DocumentationSection from "@/components/sections/events/DocumentationSection";
import ScrollSection from "@/components/ui/ScrollSection";

export const metadata: Metadata = {
  title: "Event & Kegiatan — Workshop Olah Data, Studi Banding",
  description:
    "Event dan kegiatan Cluster HIMASTA UNAIR: Workshop Olah Data, Visit Company, Studi Banding, dan Cluster Innovation Forum. Ikuti acara data science terbaru kami.",
  alternates: {
    canonical: "https://www.clusterunair.com/events",
  },
  openGraph: {
    url: "https://www.clusterunair.com/events",
  },
};

export default function EventsPage() {
  return (
    <main className="bg-[url('/background/main-bg.avif')] bg-cover bg-center">
      <ScrollSection className="relative z-10 flex justify-center">
        <EventHero />
      </ScrollSection>

      {/* Rectangle strip below hero */}
      <div className="w-full h-11 bg-linear-to-b from-orange-200/30 to-pink-900/0" />

      <EventActivitiesSection />

      <ScrollSection className="relative z-10 flex justify-center">
        <DocumentationSection />
      </ScrollSection>
    </main>
  );
}
