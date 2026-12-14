import { useCallback, useEffect, useMemo, useState } from "react"
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react"
import { GALLERY } from "@/content/algorhythm"
import PolaroidLineCarousel, { pad2, type Slide } from "@/components/ui/polaroid-line-carousel"
import SectionHeading from "./SectionHeading"

export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const slides: Slide[] = useMemo(
    () =>
      GALLERY.map((item, i) => ({
        image: item.src,
        title: `Frame ${pad2(i + 1)}`,
        caption: item.alt,
        alt: item.alt,
      })),
    [],
  )

  const close = useCallback(() => setOpenIndex(null), [])
  const step = useCallback((delta: number) => {
    setOpenIndex((current) =>
      current === null ? current : (current + delta + GALLERY.length) % GALLERY.length,
    )
  }, [])

  useEffect(() => {
    if (openIndex === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
      if (event.key === "ArrowRight") step(1)
      if (event.key === "ArrowLeft") step(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [openIndex, close, step])

  return (
    <section
      id="gallery"
      className="scroll-mt-20 border-t border-paper/10 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            title="Photos from the festival floor"
            description="Twenty frames. Drag the line or use the arrows to browse."
          />
          <button
            type="button"
            onClick={() => setOpenIndex(activeIndex)}
            className="inline-flex items-center gap-2 border border-paper/15 bg-surface px-4 py-2.5 text-xs font-medium uppercase tracking-widest text-paper/80 transition hover:border-paper/40 hover:text-paper"
          >
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            View full size
          </button>
        </div>
      </div>

      <PolaroidLineCarousel
        slides={slides}
        height="clamp(460px, 68vh, 640px)"
        cardWidth={280}
        background="transparent"
        ink="#f4ede1"
        string="rgba(244, 237, 225, 0.28)"
        onChange={setActiveIndex}
        ariaLabel="Festival photos polaroid line carousel"
        className="mt-8"
      />

      {openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 p-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close gallery"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center border border-paper/20 text-paper/80 transition hover:border-paper/50 hover:text-paper"
          >
            <X className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Previous image"
            onClick={(event) => {
              event.stopPropagation()
              step(-1)
            }}
            className="absolute left-3 inline-flex h-11 w-11 items-center justify-center border border-paper/20 text-paper/80 transition hover:border-paper/50 hover:text-paper sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <img
            src={GALLERY[openIndex].srcLarge}
            alt={GALLERY[openIndex].alt}
            width={1600}
            height={1067}
            decoding="async"
            onClick={(event) => event.stopPropagation()}
            className="max-h-[85vh] w-auto max-w-full border border-paper/10 object-contain"
          />
          <button
            type="button"
            aria-label="Next image"
            onClick={(event) => {
              event.stopPropagation()
              step(1)
            }}
            className="absolute right-3 inline-flex h-11 w-11 items-center justify-center border border-paper/20 text-paper/80 transition hover:border-paper/50 hover:text-paper sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <span className="absolute bottom-5 text-[13px] tabular-nums text-paper/60">
            {openIndex + 1} of {GALLERY.length}
          </span>
        </div>
      )}
    </section>
  )
}
