import { Sparkles } from "lucide-react"
import { ABOUT_PARAGRAPHS, EVENTS, FESTIVAL } from "@/content/algorhythm"
import SectionHeading from "./SectionHeading"

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-[#05070d] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: "radial-gradient(rgba(148,163,184,0.16) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-amber-400/5 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <SectionHeading
            index="01"
            kicker="About the festival"
            title="A battleground of intellect."
            description={FESTIVAL.tagline}
          />

          <div className="mt-8 space-y-5">
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p
                key={index}
                className="text-[15px] leading-relaxed text-white/65 sm:text-base"
              >
                {paragraph.highlight && (
                  <span className="font-semibold text-amber-300">{paragraph.highlight} </span>
                )}
                {paragraph.highlight
                  ? paragraph.text.replace(paragraph.highlight, "").replace(/^\s*-\s*/, "")
                  : paragraph.text}
              </p>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="rounded-2xl border border-amber-300/20 bg-gradient-to-b from-amber-300/[0.07] to-transparent p-6 backdrop-blur-sm sm:p-7">
            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.24em] text-amber-300/80">
              <Sparkles className="h-3.5 w-3.5" />
              Mission brief
            </div>

            <dl className="mt-6 space-y-5">
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Festival
                </dt>
                <dd className="mt-1 text-sm font-semibold text-white">
                  {FESTIVAL.name} · {FESTIVAL.edition}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Host
                </dt>
                <dd className="mt-1 text-sm font-semibold text-white">
                  {FESTIVAL.organisation}, {FESTIVAL.city}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Date
                </dt>
                <dd className="mt-1 text-sm font-semibold text-white">
                  {FESTIVAL.dateLabel} · {FESTIVAL.startTime} {FESTIVAL.timeZone}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Competition areas
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-white/70">
                  Robotics · Code · Drones · Autonomous navigation · Water robotics
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                Open events
              </span>
              <span className="font-mono text-xs font-bold tracking-[0.12em] text-amber-300">
                {String(EVENTS.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
