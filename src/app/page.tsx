import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { HeroSection } from "@/components/sections/HeroSection";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <AnnouncementBar />
      <main className="flex-1">
        <HeroSection />
      </main>
    </div>
  );
}
