import { useState } from "react"
import { ArrowUpRight, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { EVENTS, FACTION_META, type FestivalEvent } from "@/content/algorhythm"
import SectionHeading from "./SectionHeading"

function EventCard({ event }: { event: FestivalEvent }) {
  const [expanded, setExpanded] = useState(false)
  const faction = FACTION_META[event.faction]
  const isLong = event.description.length > 150

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] transition duration-300 hover:border-amber-300/30 hover:bg-white/[0.04]">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0a0e17]">
        <img
          src={event.image}
          alt={`${event.title} poster`}
          loading="lazy"
          className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070d] via-[#05070d]/15 to-transparent" />
        <span
          className={cn(
            "absolute left-3 top-3 rounded-full border px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] backdrop-blur-md",
            faction.badge,
          )}
        >
          {faction.name}
        </span>
        <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[10px] font-semibold text-white/85 backdrop-blur-md">
          {event.price}
        </span>
        <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-2">
          <h3 className="text-xl font-extrabold tracking-tight text-white">{event.title}</h3>
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
            E{event.id.padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <p
          className={cn(
            "text-[13px] leading-relaxed text-white/60",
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
            className="inline-flex w-fit items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-300/80 transition hover:text-amber-200"
          >
            {expanded ? "Show less" : "Read more"}
            <ChevronDown
              className={cn("h-3 w-3 transition-transform", expanded && "rotate-180")}
            />
          </button>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-3">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
            Entry {event.price}
          </span>
          <a
            href={event.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-amber-300 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#05070d] transition hover:bg-amber-200"
          >
            Register
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>
    </article>
  )
}

export default function EventsSection() {
  return (
    <section
      id="events"
      className="relative scroll-mt-20 border-t border-white/10 bg-[#05070d] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            index="02"
            kicker="Incoming transmissions"
            title="Eight events. One festival."
            description="Robots, code, drones and arenas. Every event below comes with its published entry fee and its official registration form."
          />
          <div className="flex shrink-0 flex-wrap gap-2">
            {(["rebel", "empire", "neutral"] as const).map((id) => (
              <span
                key={id}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em]",
                  FACTION_META[id].badge,
                )}
              >
                <span className={cn("h-1.5 w-1.5 rounded-full", FACTION_META[id].dot)} />
                {FACTION_META[id].name}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {EVENTS.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">
          Entry fees range from ₹200 to ₹400 per event.
        </p>
      </div>
    </section>
  )
}
