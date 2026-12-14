import { CalendarDays, Clock, MapPin } from "lucide-react"
import { EVENTS, FESTIVAL } from "@/content/algorhythm"
import SectionHeading from "./SectionHeading"

export default function ScheduleSection() {
  return (
    <section
      id="schedule"
      className="relative scroll-mt-20 border-t border-white/10 bg-[#05070d] py-20 sm:py-28"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHeading
            index="04"
            kicker="Schedule & venue"
            title="One day. Full throttle."
            description="The date, start time and venue below are the facts published by the Technical Council for the 2026 festival."
          />

          <div className="mt-8 space-y-3">
            <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.025] p-4">
              <CalendarDays className="h-5 w-5 shrink-0 text-amber-300" />
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Festival date
                </p>
                <p className="text-sm font-semibold text-white">{FESTIVAL.dateLabel}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.025] p-4">
              <Clock className="h-5 w-5 shrink-0 text-amber-300" />
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Start time
                </p>
                <p className="text-sm font-semibold text-white">
                  {FESTIVAL.startTime} {FESTIVAL.timeZone}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.025] p-4">
              <MapPin className="h-5 w-5 shrink-0 text-amber-300" />
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Venue
                </p>
                <p className="text-sm font-semibold text-white">
                  {FESTIVAL.organisation}, {FESTIVAL.city}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 font-mono text-[10px] leading-relaxed tracking-[0.1em] text-white/30">
            The official festival site publishes this date and start time. Round-wise timings are
            not listed there.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                Event roster
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-300/80">
                {EVENTS.length} events
              </span>
            </div>
            <ul className="divide-y divide-white/[0.07]">
              {EVENTS.map((event) => (
                <li
                  key={event.id}
                  className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3.5 transition hover:bg-white/[0.03]"
                >
                  <span className="font-mono text-[10px] text-white/25">
                    {event.id.padStart(2, "0")}
                  </span>
                  <span className="text-sm font-semibold text-white/85">{event.title}</span>
                  <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                    {FESTIVAL.dateLabel}
                  </span>
                  <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] text-amber-300/90">
                    {event.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
