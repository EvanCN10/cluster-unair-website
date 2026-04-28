import EventHero from "@/components/sections/events/EventHero";
import EventActivitiesSection from "@/components/sections/events/EventActivitiesSection";
import DocumentationSection from "@/components/sections/events/DocumentationSection";

export default function EventsPage() {
  return (
    <main
      className="bg-[url('/background/main-bg.png')] bg-cover bg-center"
    >
      <EventHero />
      {/* Rectangle strip below hero */}
      <div className="w-full h-11 bg-linear-to-b from-orange-200/30 to-pink-900/0" />
      <EventActivitiesSection />
      <DocumentationSection />
    </main>
  );
}
