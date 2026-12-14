import { ArrowDown } from "lucide-react"
import { FESTIVAL } from "@/content/algorhythm"

// The first screen. The footage behind it is the start of the frame sequence,
// and scrolling moves that same sequence forward for the rest of the page.
export default function SiteHero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col items-center justify-center px-[clamp(16px,5vw,64px)] pb-24 pt-24 text-center"
    >
      <p className="text-[13px] text-paper/70">
        {FESTIVAL.edition} · {FESTIVAL.dateLabel} · {FESTIVAL.city}
      </p>

      <h1
        id="hero-title"
        data-cursor-text
        className="mt-3 text-[clamp(2.75rem,11vw,7rem)] font-semibold leading-[0.88] tracking-[-0.035em] text-paper"
      >
        {FESTIVAL.name}
      </h1>

      <p className="mt-6 max-w-[46ch] text-[15px] leading-relaxed text-paper/75 sm:text-base">
        {FESTIVAL.tagline}
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href="#events"
          data-magnetic
          className="inline-flex min-h-11 items-center bg-ember px-5 py-2.5 text-sm font-semibold text-[#0a0908] transition hover:bg-emberlight"
        >
          See the eight events
        </a>
        <a
          href="#about"
          data-magnetic
          className="inline-flex min-h-11 items-center border border-paper/25 px-5 py-2.5 text-sm font-medium text-paper transition hover:border-paper/50"
        >
          About the fest
        </a>
      </div>

      <p className="absolute bottom-[clamp(20px,5vh,48px)] flex items-center gap-2 text-[12px] text-paper/55">
        <ArrowDown aria-hidden="true" className="h-3.5 w-3.5" />
        Scroll
      </p>
    </section>
  )
}
