import AirlockHero from "@/components/ui/airlock-spaceship-hero"
import SiteNav from "@/components/site/SiteNav"
import OverviewSection from "@/components/site/OverviewSection"
import AboutSection from "@/components/site/AboutSection"
import EventsSection from "@/components/site/EventsSection"
import FactionsSection from "@/components/site/FactionsSection"
import ScheduleSection from "@/components/site/ScheduleSection"
import GallerySection from "@/components/site/GallerySection"
import CommitteeSection from "@/components/site/CommitteeSection"
import FaqSection from "@/components/site/FaqSection"
import { ContactSection, SiteFooter } from "@/components/site/ContactSection"

export default function Demo({ onNavigate }: { onNavigate?: (path: string) => void }) {
  return (
    <main id="top" className="min-h-screen w-full bg-[#05070d] text-[#f2f4f8]">
      <AirlockHero
        desktopFrameBasePath="/frames/frame_"
        mobileFrameBasePath="/frames-mobile/frame_"
        desktopFrameCount={848}
        mobileFrameCount={678}
        desktopFrameExtension=".jpg"
        mobileFrameExtension=".webp"
        title="ALGORHYTHM"
        tagline="Vidyalankar Institute of Technology · 28 January 2026"
        skipLabel="Skip intro"
        onNavigate={onNavigate}
      />

      <SiteNav />
      <OverviewSection />
      <AboutSection />
      <EventsSection />
      <FactionsSection />
      <ScheduleSection />
      <GallerySection />
      <CommitteeSection />
      <FaqSection />
      <ContactSection />
      <SiteFooter />
    </main>
  )
}
