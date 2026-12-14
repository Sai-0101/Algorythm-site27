import { COMMITTEE } from "@/content/algorhythm"
import SectionHeading from "./SectionHeading"

export default function CommitteeSection() {
  return (
    <section
      id="committee"
      className="scroll-mt-20 border-t border-paper/10 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="Office bearers"
          description="Three contacts for event and registration questions."
        />

        <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {COMMITTEE.map((member) => (
            <div key={member.email} className="border-t border-paper/15 pt-5">
              <h3 className="text-lg font-semibold tracking-[-0.01em] text-paper">
                {member.name}
              </h3>
              <p className="mt-1 text-[13px] text-ember/90">{member.role}</p>

              <div className="mt-4 space-y-1.5">
                <a
                  href={`mailto:${member.email}`}
                  className="block truncate text-sm text-paper/65 underline decoration-paper/20 underline-offset-4 transition hover:text-paper hover:decoration-paper/60"
                >
                  {member.email}
                </a>
                <a
                  href={`tel:${member.phone.replace(/\s/g, "")}`}
                  className="block text-sm text-paper/65 underline decoration-paper/20 underline-offset-4 transition hover:text-paper hover:decoration-paper/60"
                >
                  {member.phone}
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-[13px] text-paper/55">
          Technical Council, Vidyalankar Institute of Technology, Mumbai
        </p>
      </div>
    </section>
  )
}
