import { CalendarDays, MapPin, Ticket, Zap } from "lucide-react"
import { EVENTS, FESTIVAL } from "@/content/algorhythm"

const FACTS = [
  {
    icon: CalendarDays,
    label: "Date",
    value: FESTIVAL.dateLabel,
    detail: `Starts ${FESTIVAL.startTime} ${FESTIVAL.timeZone}`,
  },
  {
    icon: MapPin,
    label: "Venue",
    value: FESTIVAL.organisation,
    detail: FESTIVAL.city,
  },
  {
    icon: Zap,
    label: "Events",
    value: `${EVENTS.length} competitions`,
    detail: "Robotics, code, drones and arenas",
  },
  {
    icon: Ticket,
    label: "Entry",
    value: "₹200 – ₹400",
    detail: "Fee per event",
  },
]

export default function OverviewSection() {
  return (
    <section
      id="overview"
      aria-label="Festival overview"
      className="relative scroll-mt-20 border-t border-white/10 bg-[#05070d]"
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-3 bg-[#05070d] p-5 sm:p-6">
              <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.24em] text-white/35">
                <fact.icon className="h-3.5 w-3.5 text-amber-300/80" />
                {fact.label}
              </div>
              <p className="text-lg font-bold leading-snug tracking-tight text-white">{fact.value}</p>
              <p className="mt-auto font-mono text-[10px] uppercase tracking-[0.12em] text-white/40">
                {fact.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
