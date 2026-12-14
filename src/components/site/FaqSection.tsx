import { Plus } from "lucide-react"
import { FAQ } from "@/content/algorhythm"
import SectionHeading from "./SectionHeading"

export default function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-paper/10 py-20 sm:py-28">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading
            title="Questions about the festival"
            description="Short answers on dates, fees and registration."
          />
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-paper/15">
            {FAQ.map((item) => (
              <details key={item.question} className="group border-b border-paper/10">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 text-left">
                  <span className="text-[15px] font-medium text-paper/90">{item.question}</span>
                  <Plus
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-ember/80 transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="max-w-2xl pb-5 text-sm leading-relaxed text-paper/60">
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
