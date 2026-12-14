import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from "lucide-react"
import { COMMITTEE, EVENTS, FESTIVAL, NAV_ITEMS } from "@/content/algorhythm"
import SectionHeading from "./SectionHeading"

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 border-t border-white/10 bg-[#05070d] py-20 sm:py-28"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <SectionHeading
            index="08"
            kicker="Secure channel open"
            title="Talk to the Technical Council"
            description="Questions about an event, a team, or the festival itself? Use the direct links below."
          />

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={`mailto:${COMMITTEE[0].email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-300 px-5 py-3 text-sm font-semibold text-[#05070d] transition hover:bg-amber-200"
            >
              <Mail className="h-4 w-4" />
              Email the Secretary
            </a>
            <a
              href="#events"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white/80 transition hover:border-white/30 hover:text-white"
            >
              Register for an event
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {COMMITTEE.map((member) => (
              <div
                key={member.email}
                className="rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3"
              >
                <p className="text-sm font-semibold text-white">{member.name}</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
                  {member.role}
                </p>
                <a
                  href={`tel:${member.phone.replace(/\s/g, "")}`}
                  className="mt-2 flex items-center gap-1.5 text-[11px] text-white/55 transition hover:text-amber-300"
                >
                  <Phone className="h-3 w-3" />
                  {member.phone}
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:p-7">
            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.24em] text-white/40">
              <MapPin className="h-3.5 w-3.5 text-amber-300/80" />
              Host institute
            </div>
            <p className="mt-3 text-lg font-bold tracking-tight text-white">
              {FESTIVAL.organisation}
            </p>
            <p className="text-sm text-white/55">{FESTIVAL.city}, India</p>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Festival
                </p>
                <p className="mt-1 text-sm font-semibold text-white">{FESTIVAL.edition}</p>
              </div>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Date
                </p>
                <p className="mt-1 text-sm font-semibold text-white">{FESTIVAL.dateLabel}</p>
              </div>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Start
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {FESTIVAL.startTime} {FESTIVAL.timeZone}
                </p>
              </div>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Events
                </p>
                <p className="mt-1 text-sm font-semibold text-white">{EVENTS.length}</p>
              </div>
            </div>

            <a
              href={FESTIVAL.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/30 px-4 py-3 transition hover:border-amber-300/30 hover:bg-black/40"
            >
              <span className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 text-amber-300/80" />
                <span className="text-sm font-medium text-white/80">
                  {FESTIVAL.social.instagramHandle}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-white/35" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#03050a]">
      <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-amber-300/30 bg-amber-300/10 font-mono text-[11px] font-bold text-amber-300">
                Λ
              </span>
              <span className="text-sm font-extrabold tracking-[0.22em] text-white">
                ALGORHYTHM
              </span>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-white/45">
              {FESTIVAL.tagline} The annual technical festival of {FESTIVAL.organisation},{" "}
              {FESTIVAL.city}.
            </p>
            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.2em] text-white/25">
              {FESTIVAL.edition} · {FESTIVAL.dateLabel}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40 transition hover:text-amber-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/30">
              Follow
            </span>
            <a
              href={FESTIVAL.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-amber-300"
            >
              <Instagram className="h-4 w-4" />
              {FESTIVAL.social.instagramHandle}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 font-mono text-[9px] uppercase tracking-[0.18em] text-white/25 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Algorhythm · Technical Council VIT</span>
          <a href="#top" className="transition hover:text-white/60">
            Back to airlock ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
