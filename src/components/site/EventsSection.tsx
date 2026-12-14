import { useState } from "react"
import { cn } from "@/lib/utils"
import { EVENTS, FACTION_META, type FestivalEvent } from "@/content/algorhythm"
import SectionHeading from "./SectionHeading"

function EventCard({ event }: { event: FestivalEvent }) {
  const [expanded, setExpanded] = useState(false)
  const faction = FACTION_META[event.faction]
  const isLong = event.description.length > 150

  return (
    <article className="flex flex-col border border-paper/10 bg-surface">
      <div className="aspect-[4/5] w-full overflow-hidden bg-surface">
        <img
          src={event.image}
          srcSet={`${event.imageSmall} 320w, ${event.image} 640w`}
          sizes="(min-width: 1280px) 300px, (min-width: 1024px) 24vw, (min-width: 640px) 46vw, 92vw"
          alt={event.imageAlt}
          width={640}
          height={800}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-[-0.01em] text-paper">{event.title}</h3>
          <span className="shrink-0 text-sm tabular-nums text-paper/60">{event.price}</span>
        </div>
        <p className={cn("text-[13px] font-medium", faction.accent)}>{faction.name}</p>

        <p
          className={cn(
            "mt-1 text-[13px] leading-relaxed text-paper/60",
            isLong && !expanded && "line-clamp-4",
          )}
        >
          {event.description}
        </p>

        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="inline-flex min-h-11 w-fit items-center text-[13px] font-medium text-ember underline decoration-ember/40 underline-offset-4 transition hover:decoration-ember"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        )}

        <a
          href={event.registrationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex min-h-11 w-fit items-center border border-ember/40 px-4 py-2 text-[13px] font-semibold text-ember transition hover:bg-ember hover:text-[#0a0908]"
        >
          Register
        </a>
      </div>
    </article>
  )
}

export default function EventsSection() {
  return (
    <section
      id="events"
      className="scroll-mt-20 border-t border-paper/10 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="The 2026 event roster"
          description="Eight competitions. Each card shows the faction, the entry fee and the link to its registration form."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {EVENTS.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        <p className="mt-8 text-sm text-paper/55">Entry fees range from ₹200 to ₹400 per event.</p>
      </div>
    </section>
  )
}
