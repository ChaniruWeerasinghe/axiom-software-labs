import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SolutionsShowcase } from "@/components/sections/SolutionsShowcase";
import { TeamSection } from "@/components/sections/TeamSection";
import { WorkShowcase } from "@/components/sections/WorkShowcase";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <AnnouncementBar />
      <Navbar variant="sticky" />
      <main className="flex-1 pt-[40px]">
        <HeroSection />
        <div className="relative z-20">
          <SolutionsShowcase />
          <BeforeAfterSection />
          <ProcessSection />
          <ServicesSection />
          <WorkShowcase />
          <TeamSection />
          <ContactSection />
          <Footer />
        </div>
      </main>
    </div>
  );
}
