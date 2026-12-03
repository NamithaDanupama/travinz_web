import Hero from '@/components/home/Hero';
import CinematicVideoShowcase from '@/components/home/CinematicVideoShowcase';
import ItineraryExplorer from '@/components/home/ItineraryExplorer';
import ServicesAndTrust from '@/components/home/ServicesAndTrust';
import TeamSection from '@/components/home/TeamSection';
import ReviewsSection from '@/components/home/ReviewsSection';

export default function HomePage() {
  return (
    <div className="relative">
      {/* Sticky Hero section: pinned in background with parallax depth */}
      <div className="sticky top-0 z-0">
        <Hero />
      </div>

      {/* Main Content Sheet: smoothly scrolls directly ON TOP of the Hero image */}
      <div className="relative z-10 bg-slate-50 rounded-t-[2.5rem] md:rounded-t-[3.5rem] overflow-hidden shadow-[0_-20px_50px_rgba(0,0,0,0.4)]">
        {/* 1. Cinematic Video Showcase (The Beauty of Ceylon) - Immersive greeting on scroll */}
        <CinematicVideoShowcase />

        {/* 2. Signature Itineraries - Curated private chauffeur tours */}
        <ItineraryExplorer />

        {/* 3. Services & Executive Chauffeur Fleet */}
        <ServicesAndTrust />

        {/* 4. Local Specialists & Chauffeur Team */}
        <TeamSection />

        {/* 5. Verified 5-Star Reviews */}
        <ReviewsSection />
      </div>
    </div>
  );
}
