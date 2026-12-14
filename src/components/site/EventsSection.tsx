import type { CSSProperties } from "react"
import GlassyCarousel, { type GlassyCarouselItem } from "@/components/ui/glassy-coverflow-carousel"
import { EVENTS, FACTION_META } from "@/content/algorhythm"
import SectionHeading from "./SectionHeading"

const eventItems: GlassyCarouselItem[] = EVENTS.map((event) => ({
  id: event.id,
  title: event.title,
  subtitle: `${FACTION_META[event.faction].name} · ${event.price} entry`,
  image: event.image,
  accent: event.price,
  description: event.description,
  href: event.registrationUrl,
  linkLabel: `Register for ${event.title}`,
}))

export default function EventsSection() {
  return (
    <section
      id="events"
      className="scroll-mt-20 border-t border-paper/10 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="The 2026 event roster"
          description="Select an event poster to read its details and open the registration form."
        />
      </div>

      <GlassyCarousel
        items={eventItems}
        initialIndex={0}
        label="ALGORHYTHM 2026 events"
        className="mt-6"
        style={{
          height: "min(760px, 82svh)",
          "--gc-bg": "transparent",
          "--gc-fg": "#f4ede1",
          "--gc-card": "#141110",
          "--gc-muted": "#b8afa1",
          "--gc-border": "#f4ede133",
          "--gc-primary": "#e0703d",
          "--gc-primary-ink": "#0a0908",
        } as CSSProperties}
      />

      <p className="mx-auto mt-6 max-w-7xl px-5 text-sm text-paper/55 sm:px-8">
        Entry fees range from ₹200 to ₹400 per event.
      </p>
    </section>
  )
}
