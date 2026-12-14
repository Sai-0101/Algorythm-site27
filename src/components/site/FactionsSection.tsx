import { cn } from "@/lib/utils"
import { EVENTS, FACTION_META, type FactionId } from "@/content/algorhythm"
import SectionHeading from "./SectionHeading"

const ORDER: FactionId[] = ["rebel", "empire", "neutral"]

export default function FactionsSection() {
  return (
    <section
      id="factions"
      className="scroll-mt-20 border-t border-paper/10 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="Alliance, Empire or neutral."
          description="Each event sits in one faction. The lists below show which events belong to each side."
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12">
          {ORDER.map((id) => {
            const faction = FACTION_META[id]
            const events = EVENTS.filter((event) => event.faction === id)
            return (
              <div key={id} className="border-t-2 border-paper/15 pt-5">
                <div className="flex items-center gap-2">
                  <span className={cn("h-2 w-2", faction.dot)} />
                  <span className={cn("text-[13px] font-medium", faction.accent)}>
                    {faction.name}
                  </span>
                </div>
                <p className="mt-1 text-[13px] text-paper/55">{faction.motto}</p>

                <ul className="mt-5 divide-y divide-paper/10 border-b border-paper/10">
                  {events.map((event) => (
                    <li key={event.id} className="flex items-baseline justify-between gap-3 py-2.5">
                      <span className="text-sm text-paper/90">{event.title}</span>
                      <span className="shrink-0 text-sm tabular-nums text-paper/55">
                        {event.price}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#events"
                  className="mt-4 inline-flex min-h-11 items-center text-[13px] font-medium text-ember underline decoration-ember/40 underline-offset-4 transition hover:decoration-ember"
                >
                  View matching events
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
