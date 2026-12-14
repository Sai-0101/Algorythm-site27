import { ABOUT_PARAGRAPHS, EVENTS, FESTIVAL } from "@/content/algorhythm"
import SectionHeading from "./SectionHeading"

const FACTS = [
  { term: "Festival", value: `${FESTIVAL.name} · ${FESTIVAL.edition}` },
  {
    term: "Host",
    value: `${FESTIVAL.organisation}, ${FESTIVAL.city}`,
  },
  {
    term: "Date",
    value: `${FESTIVAL.dateLabel} · ${FESTIVAL.startTime} ${FESTIVAL.timeZone}`,
  },
  {
    term: "Competition areas",
    value: "Robotics, code, drones, autonomous navigation, water robotics",
  },
  { term: "Open events", value: String(EVENTS.length) },
]

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-paper/10 py-20 sm:py-28"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeading title="A battleground of intellect." description={FESTIVAL.tagline} />

          <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-paper/65 sm:text-base">
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p key={index}>
                {paragraph.highlight && (
                  <span className="font-semibold text-ember">{paragraph.highlight} </span>
                )}
                {paragraph.highlight
                  ? paragraph.text.replace(paragraph.highlight, "").replace(/^\s*-\s*/, "")
                  : paragraph.text}
              </p>
            ))}
          </div>

          <a
            href="#events"
            className="mt-8 inline-flex min-h-11 items-center text-[13px] font-medium text-ember underline decoration-ember/40 underline-offset-4 transition hover:decoration-ember"
          >
            See the eight events and their entry fees
          </a>
        </div>

        <aside className="lg:col-span-5">
          <dl className="border-t border-paper/15">
            {FACTS.map((fact) => (
              <div
                key={fact.term}
                className="grid grid-cols-1 gap-1 border-b border-paper/10 py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-4"
              >
                <dt className="text-[13px] text-paper/55">{fact.term}</dt>
                <dd className="text-sm font-medium text-paper">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  )
}
