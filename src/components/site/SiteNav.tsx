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
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#05070d]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-amber-300/30 bg-amber-300/10 font-mono text-[11px] font-bold text-amber-300">
            Λ
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-extrabold tracking-[0.22em] text-white">ALGORHYTHM</span>
            <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">
              VIT Mumbai · 2026
            </span>
          </span>
        </a>

        <nav aria-label="Festival sections" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={cn(
                "relative rounded-full px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors",
                activeId === item.id
                  ? "text-amber-300"
                  : "text-white/45 hover:text-white/85",
              )}
            >
              {item.label}
              {activeId === item.id && (
                <span className="absolute inset-x-3 -bottom-0.5 h-px bg-amber-300/70" />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#events"
            className="hidden rounded-full bg-amber-300 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#05070d] transition hover:bg-amber-200 sm:inline-flex"
          >
            Register
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white/70 transition hover:border-white/30 hover:text-white lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Festival sections"
          className="border-t border-white/10 bg-[#05070d]/95 px-5 py-3 lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-md px-2 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white/60 transition hover:bg-white/5 hover:text-amber-300"
                >
                  <span className="text-white/25">{item.index}</span>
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
