import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { NAV_ITEMS } from "@/content/algorhythm"

export default function SiteNav() {
  const [activeId, setActiveId] = useState<string>("about")
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveId(visible.target.id)
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-paper/10 bg-ink/95">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <span aria-hidden="true" className="text-xl font-semibold leading-none text-ember">
            Λ
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-[-0.01em] text-paper">ALGORHYTHM</span>
            <span className="mt-1 text-[11px] text-paper/55">VIT Mumbai · 2026</span>
          </span>
        </a>

        <nav aria-label="Festival sections" className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeId === item.id ? "true" : undefined}
              className={cn(
                "flex min-h-11 items-center text-sm transition-colors",
                activeId === item.id ? "text-ember hover:text-orange-300" : "text-paper/65 hover:text-paper",

              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#events"
            className="hidden min-h-11 items-center justify-center bg-ember px-4 py-2 text-sm font-semibold text-[#0a0908] transition hover:bg-emberlight sm:inline-flex "
          >
            Register
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center border border-paper/20 text-paper/75 transition hover:border-paper/40 hover:text-paper lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Festival sections"
          className="border-t border-paper/10 bg-ink px-5 py-3 lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-x-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center border-b border-paper/[0.07] py-2.5 text-sm text-paper/70 transition hover:text-ember"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
