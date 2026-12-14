import FrameBackdrop from "@/components/site/FrameBackdrop"
import SiteLoader from "@/components/site/SiteLoader"
import SiteHero from "@/components/site/SiteHero"
import SiteNav from "@/components/site/SiteNav"
import AboutSection from "@/components/site/AboutSection"
import EventsSection from "@/components/site/EventsSection"
import FactionsSection from "@/components/site/FactionsSection"
import ScheduleSection from "@/components/site/ScheduleSection"
import GallerySection from "@/components/site/GallerySection"
import CommitteeSection from "@/components/site/CommitteeSection"
import FaqSection from "@/components/site/FaqSection"
import { ContactSection, SiteFooter } from "@/components/site/ContactSection"
import { CursorStage } from "@/components/ui/motion-cursor"

export default function Demo({ onNavigate }: { onNavigate?: (path: string) => void }) {
  void onNavigate

  return (
    <CursorStage>
      <main id="top" className="relative min-h-screen w-full bg-ink text-paper">
        <FrameBackdrop />

        <div className="relative z-10">
          <SiteHero />
          <SiteNav />
          <AboutSection />
          <EventsSection />
          <FactionsSection />
          <ScheduleSection />
          <GallerySection />
          <CommitteeSection />
          <FaqSection />
          <ContactSection />
          <SiteFooter />
        </div>

        <SiteLoader />
      </main>
    </CursorStage>
  )
}
