import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ConceptAShowcase } from "@/components/sections/concepts/ConceptAShowcase";
import { ConceptBComparison } from "@/components/sections/concepts/ConceptBComparison";
import { ConceptCEditorial } from "@/components/sections/concepts/ConceptCEditorial";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <AnnouncementBar />
      <Navbar variant="sticky" />
      <main className="flex-1">
        <HeroSection />
        <ConceptAShowcase />
        <ConceptBComparison />
        <ConceptCEditorial />
        <ServicesSection />
      </main>
    </div>
  );
}
