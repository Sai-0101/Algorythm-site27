import { useCallback, useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { GALLERY } from "@/content/algorhythm"
import SectionHeading from "./SectionHeading"

export default function GallerySection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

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
        <SectionHeading
          title="Photos from the festival floor"
          description="Twenty frames. Select one to open it full size."
        />

        <div className="mt-12 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {GALLERY.map((item, index) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Open ${item.alt}`}
              className="relative aspect-square overflow-hidden bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
            >
              <img
                src={item.src}
                srcSet={`${item.srcSmall} 400w, ${item.src} 800w`}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                alt={item.alt}
                width={800}
                height={533}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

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
