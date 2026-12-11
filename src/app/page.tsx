import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SolutionsShowcase } from "@/components/sections/SolutionsShowcase";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <AnnouncementBar />
      <Navbar variant="sticky" />
      <main className="flex-1">
        <HeroSection />
        <SolutionsShowcase />
        <BeforeAfterSection />
        <ProcessSection />
        <ServicesSection />
      </main>
    </div>
  );
}
