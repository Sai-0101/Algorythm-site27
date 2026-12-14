import { EVENTS, FESTIVAL } from "@/content/algorhythm"
import SectionHeading from "./SectionHeading"

const WHEN = [
  { term: "Festival date", value: FESTIVAL.dateLabel },
  { term: "Start time", value: `${FESTIVAL.startTime} ${FESTIVAL.timeZone}` },
  { term: "Venue", value: `${FESTIVAL.organisation}, ${FESTIVAL.city}` },
]

export default function ScheduleSection() {
  return (
    <section
      id="schedule"
      className="scroll-mt-20 border-t border-paper/10 py-20 sm:py-28"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            title="When and where"
            description="The festival runs on one day at the Vidyalankar Institute of Technology in Mumbai."
          />

          <dl className="mt-8 border-t border-paper/15">
            {WHEN.map((item) => (
              <div key={item.term} className="border-b border-paper/10 py-3.5">
                <dt className="text-[13px] text-paper/55">{item.term}</dt>
                <dd className="mt-0.5 text-sm font-medium text-paper">{item.value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-5 text-[13px] leading-relaxed text-paper/55">
            Round-wise timings are not listed.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="border-t border-paper/15">
            <div className="flex items-center justify-between border-b border-paper/10 py-3 text-[13px] text-paper/55">
              <span>Event</span>
              <span>Entry fee</span>
            </div>
            <ul className="divide-y divide-paper/[0.07]">
              {EVENTS.map((event) => (
                <li key={event.id} className="flex items-baseline justify-between gap-4 py-3.5">
                  <span className="text-sm font-medium text-paper/90">{event.title}</span>
                  <span className="shrink-0 text-sm tabular-nums text-paper/60">
                    {event.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-4 text-[13px] text-paper/55">
            All eight events run on {FESTIVAL.dateLabel}.
          </p>
        </div>
      </div>
    </section>
  )
}
