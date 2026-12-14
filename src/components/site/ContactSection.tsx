import { Instagram } from "lucide-react"
import { COMMITTEE, EVENTS, FESTIVAL, FOOTER_LINKS } from "@/content/algorhythm"
import SectionHeading from "./SectionHeading"

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-paper/10 py-20 sm:py-28"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading
            title="Talk to the Technical Council"
            description="Questions about an event or a team? Use the links below."
          />

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${COMMITTEE[0].email}`}
              className="inline-flex min-h-11 items-center bg-ember px-5 py-3 text-sm font-semibold text-[#0a0908] transition hover:bg-emberlight"
            >
              Email the Secretary
            </a>
            <a
              href="#events"
              className="inline-flex min-h-11 items-center border border-paper/20 px-5 py-3 text-sm font-semibold text-paper/85 transition hover:border-paper/50 hover:text-paper"
            >
              Register for an event
            </a>
          </div>

          <div className="mt-8 border-t border-paper/15">
            {COMMITTEE.map((member) => (
              <div
                key={member.email}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-paper/10 py-3.5"
              >
                <span className="text-sm font-medium text-paper">{member.name}</span>
                <span className="text-[13px] text-paper/55">{member.role}</span>
                <a
                  href={`tel:${member.phone.replace(/\s/g, "")}`}
                  className="w-full text-[13px] text-paper/65 underline decoration-paper/20 underline-offset-4 transition hover:text-paper hover:decoration-paper/60 sm:w-auto"
                >
                  {member.phone}
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="border-t border-paper/15 pt-5">
            <p className="text-[13px] text-paper/55">Host institute</p>
            <p className="mt-1 text-lg font-semibold tracking-[-0.01em] text-paper">
              {FESTIVAL.organisation}
            </p>
            <p className="text-sm text-paper/60">{FESTIVAL.city}, India</p>

            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-paper/10 pt-5">
              <div>
                <dt className="text-[13px] text-paper/55">Festival</dt>
                <dd className="mt-0.5 text-sm font-medium text-paper">{FESTIVAL.edition}</dd>
              </div>
              <div>
                <dt className="text-[13px] text-paper/55">Date</dt>
                <dd className="mt-0.5 text-sm font-medium text-paper">{FESTIVAL.dateLabel}</dd>
              </div>
              <div>
                <dt className="text-[13px] text-paper/55">Start</dt>
                <dd className="mt-0.5 text-sm font-medium text-paper">
                  {FESTIVAL.startTime} {FESTIVAL.timeZone}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-paper/55">Events</dt>
                <dd className="mt-0.5 text-sm font-medium text-paper">{EVENTS.length}</dd>
              </div>
            </dl>

            <a
              href={FESTIVAL.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-paper/70 transition hover:text-ember"
            >
              <Instagram aria-hidden="true" className="h-4 w-4" />
              {FESTIVAL.social.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-paper/10 bg-transparent">
      <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="text-xl font-semibold leading-none text-ember">
                Λ
              </span>
              <span className="text-sm font-semibold tracking-[-0.01em] text-paper">
                ALGORHYTHM
              </span>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-paper/60">
              {FESTIVAL.tagline} The annual technical festival of {FESTIVAL.organisation},{" "}
              {FESTIVAL.city}.
            </p>
            <p className="mt-4 text-[13px] text-paper/55">
              {FESTIVAL.edition} · {FESTIVAL.dateLabel}
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-1 gap-x-10 gap-y-1 sm:grid-cols-2">
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="flex min-h-11 items-center text-sm text-paper/60 transition hover:text-ember"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-1">
            <span className="text-[13px] text-paper/55">Follow</span>
            <a
              href={FESTIVAL.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-paper/70 transition hover:text-ember"
            >
              <Instagram aria-hidden="true" className="h-4 w-4" />
              {FESTIVAL.social.instagramHandle}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-paper/10 pt-6 text-[13px] text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Algorhythm · Technical Council VIT</span>
          <a href="#top" className="inline-flex min-h-11 items-center transition hover:text-paper">
            Back to the top
          </a>
        </div>
      </div>
    </footer>
  )
}
