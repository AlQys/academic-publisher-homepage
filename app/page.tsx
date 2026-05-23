import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { SearchSection } from "@/components/search-section";
import { JournalCards } from "@/components/journal-cards";
import { InfoCards } from "@/components/info-cards";
import { PublicationStats } from "@/components/publication-stats";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <SearchSection />
        <JournalCards />
        <InfoCards />
        <PublicationStats />
      </main>
      <Footer />
    </div>
  );
}
