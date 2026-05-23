import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { JournalCards } from "@/components/journal-cards";
import { OurJournals } from "@/components/our-journals";
import { InfoCards } from "@/components/info-cards";
import { PublicationStats } from "@/components/publication-stats";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <JournalCards />
        <OurJournals />
        <InfoCards />
        <PublicationStats />
      </main>
      <Footer />
    </div>
  );
}
