import { cn } from "@/lib/utils"
import { EVENTS, FACTION_META, type FactionId } from "@/content/algorhythm"
import SectionHeading from "./SectionHeading"

const ORDER: FactionId[] = ["rebel", "empire", "neutral"]

export default function FactionsSection() {
  return (
    <section
      id="factions"
      className="relative scroll-mt-20 border-t border-white/10 bg-[#05070d] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          kicker="Choose your allegiance"
          title="Three factions. One arena."
          description="Every event is assigned to a faction. Pick a side, or stay neutral and take on any challenge on the roster."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {ORDER.map((id) => {
            const faction = FACTION_META[id]
            const events = EVENTS.filter((event) => event.faction === id)
            return (
              <div
                key={id}
                className={cn(
                  "flex flex-col rounded-2xl border p-6 transition duration-300 hover:-translate-y-0.5",
                  faction.accent,
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-[0.24em] opacity-70">
                      {faction.motto}
                    </span>
                    <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white">
                      {faction.name}
                    </h3>
                  </div>
                  <span className="font-mono text-2xl font-bold text-white/15">
                    {String(events.length).padStart(2, "0")}
                  </span>
                </div>

                <ul className="mt-6 space-y-2">
                  {events.map((event) => (
                    <li
                      key={event.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-black/25 px-3 py-2.5"
                    >
                      <span className="flex items-center gap-2 text-sm font-medium text-white/85">
                        <span className={cn("h-1.5 w-1.5 rounded-full", faction.dot)} />
                        {event.title}
                      </span>
                      <span className="font-mono text-[10px] text-white/45">{event.price}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#events"
                  className="mt-6 inline-flex w-fit font-mono text-[10px] uppercase tracking-[0.18em] text-white/55 transition hover:text-white"
                >
                  View all events →
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
