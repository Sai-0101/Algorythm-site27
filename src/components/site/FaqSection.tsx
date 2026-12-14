import { Plus } from "lucide-react"
import { FAQ } from "@/content/algorhythm"
import SectionHeading from "./SectionHeading"

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="relative scroll-mt-20 border-t border-white/10 bg-[#05070d] py-20 sm:py-28"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <SectionHeading
            index="07"
            kicker="Mission briefing"
            title="Frequently asked questions"
            description="Short answers taken from the official festival information."
          />
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
            {FAQ.map((item) => (
              <details key={item.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-white/[0.03] sm:px-6">
                  <span className="text-sm font-semibold text-white/85 sm:text-[15px]">
                    {item.question}
                  </span>
                  <Plus className="h-4 w-4 shrink-0 text-amber-300/70 transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="px-5 pb-5 text-[13px] leading-relaxed text-white/55 sm:px-6 sm:text-sm">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
