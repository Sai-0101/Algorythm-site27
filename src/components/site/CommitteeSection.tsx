import { Mail, Phone, UserRound } from "lucide-react"
import { COMMITTEE } from "@/content/algorhythm"
import SectionHeading from "./SectionHeading"

export default function CommitteeSection() {
  return (
    <section
      id="committee"
      className="relative scroll-mt-20 border-t border-white/10 bg-[#05070d] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          kicker="Command structure"
          title="Organising committee"
          description="The office bearers published on the official contact page. Reach them directly for event, registration or sponsorship questions."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMMITTEE.map((member) => (
            <div
              key={member.email}
              className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition duration-300 hover:border-amber-300/30 hover:bg-white/[0.04]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-amber-300/80">
                  <UserRound className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold tracking-tight text-white">{member.name}</h3>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-amber-300/70">
                    {member.role}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-2 border-t border-white/10 pt-4">
                <a
                  href={`mailto:${member.email}`}
                  className="flex items-center gap-2 text-[13px] text-white/65 transition hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 text-white/35" />
                  <span className="truncate">{member.email}</span>
                </a>
                <a
                  href={`tel:${member.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 text-[13px] text-white/65 transition hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-white/35" />
                  {member.phone}
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.16em] text-white/30">
          Technical Council · {`Vidyalankar Institute of Technology, Mumbai`}
        </p>
      </div>
    </section>
  )
}
