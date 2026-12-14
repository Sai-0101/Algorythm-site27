import { useEffect, useState } from "react"
import { activeSet, frameUrl } from "@/lib/frames"

// The page is one long film, so the frames are fetched before the visitor can
// scroll. Every frame lands in the browser cache, which makes the scroll start
// on a loaded page instead of a loading one.

// Netlify and most hosts serve over HTTP/2, which carries many files over one
// connection, so a wider window finishes the preload sooner on a cold cache.
const CONCURRENCY = 10
const SAFETY_MS = 15000

// The visitor waits only for the start of the film. The rest of the frames keep
// loading in the background while the first screen is on display.
const OPEN_AFTER = 150

export default function SiteLoader() {
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const set = activeSet()
    const openTarget = Math.min(OPEN_AFTER, set.count)
    const root = document.documentElement
    const previousOverflow = root.style.overflow
    root.style.overflow = "hidden"
    window.scrollTo(0, 0)

    let cancelled = false
    let loaded = 0
    let next = 0
    let active = 0
    let opened = false
    let sincePaint = 0

    const open = () => {
      if (opened || cancelled) return
      opened = true
      root.style.overflow = previousOverflow
      setLeaving(true)
      window.setTimeout(() => setGone(true), 700)
    }

    const pump = () => {
      while (!cancelled && active < CONCURRENCY && next < set.count) {
        const index = next++
        active++
        fetch(frameUrl(set, index))
          .then((response) => (response.ok ? response.blob() : null))
          .catch(() => null)
          .then(() => {
            active--
            loaded++
            sincePaint++
            if (sincePaint >= 10 || loaded === set.count) {
              sincePaint = 0
              if (!cancelled) setProgress(Math.min(loaded, openTarget) / openTarget)
            }
            if (loaded >= openTarget) open()
            pump()
          })
      }
    }

    // A slow line must not keep the site closed: after the safety time the
    // page opens, and the rest of the frames keep loading in the background.
    const safety = window.setTimeout(open, SAFETY_MS)
    pump()

    return () => {
      cancelled = true
      window.clearTimeout(safety)
      root.style.overflow = previousOverflow
    }
  }, [])

  if (gone) return null

  const percent = Math.round(progress * 100)

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink transition-opacity duration-700 ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <p className="text-[11px] uppercase tracking-[0.32em] text-paper/40">
        Tech Fest 2026 · VIT Mumbai
      </p>
      <p className="mt-3 text-[26px] font-semibold tracking-[-0.02em] text-paper">ALGORHYTHM</p>
      <div className="mt-8 h-px w-[220px] bg-paper/15">
        <div
          className="h-px bg-ember transition-[width] duration-300 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-3 flex w-[220px] items-center justify-between text-[11px] text-paper/40">
        <span>Loading the flight footage</span>
        <span className="tabular-nums text-paper/55">{percent}%</span>
      </p>
    </div>
  )
}
