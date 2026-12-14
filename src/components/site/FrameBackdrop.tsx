import { useEffect, useRef, useState } from "react"
import { LANDSCAPE, PORTRAIT, frameUrl, type FrameSet } from "@/lib/frames"

// The festival footage is a still-frame sequence: a ship leaves an airlock and
// travels out through the solar system. It runs behind the whole page, and the
// scroll position of the page drives which frame is on screen.
//
// Smoothness rule: the main thread only draws. All fetching and decoding runs
// in a worker, so the browser never stalls the scroll to unpack a frame.

const CHAPTERS: Array<{ max: number; label: string }> = [
  { max: 0.11, label: "Vidyalankar Institute of Technology" },
  { max: 0.18, label: "Low Earth orbit" },
  { max: 0.34, label: "Chandrayaan-3 relay" },
  { max: 0.46, label: "Lunar terminator flyby" },
  { max: 0.56, label: "Mars approach" },
  { max: 0.69, label: "Jovian atmosphere" },
  { max: 0.8, label: "Saturn ring plane" },
  { max: 0.9, label: "Uranus orbit" },
  { max: 1.01, label: "Neptune, deep space" },
]

const chapterLabel = (progress: number) =>
  (CHAPTERS.find((chapter) => progress < chapter.max) ?? CHAPTERS[CHAPTERS.length - 1]).label

const clamp = (value: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, value))

const WORKER_SOURCE = `
let queue = []
let inFlight = new Set()
let active = 0
let base = ""
let ext = ""
let count = 0
// A worker made from a blob URL has no origin of its own, so the main thread
// sends the full prefix.

const pump = () => {
  while (active < 3 && queue.length > 0) {
    const index = queue.shift()
    if (inFlight.has(index)) continue
    inFlight.add(index)
    active++
    load(index)
      .catch(() => {})
      .then(() => {
        inFlight.delete(index)
        active--
        pump()
      })
  }
}

const load = async (index) => {
  const path = base + String(index + 1).padStart(3, "0") + ext
  const response = await fetch(path)
  if (!response.ok) return
  if (!response.ok) return
  const blob = await response.blob()
  const bitmap = await createImageBitmap(blob)
  self.postMessage({ index, bitmap }, [bitmap])
}

self.onmessage = (event) => {
  const data = event.data
  if (data.base) {
    base = data.base
    ext = data.ext
    count = data.count
  }
  // The newest list wins: anything the visitor scrolled away from is dropped.
  queue = data.indices.filter((index) => index >= 0 && index < count && !inFlight.has(index))
  pump()
}
`

export default function FrameBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chapterRef = useRef<HTMLSpanElement>(null)
  const labelRef = useRef<HTMLParagraphElement>(null)
  const [ready, setReady] = useState(false)
  const [portrait, setPortrait] = useState(
    () => typeof window !== "undefined" && window.innerHeight > window.innerWidth,
  )

  useEffect(() => {
    const onResize = () => setPortrait(window.innerHeight > window.innerWidth)
    window.addEventListener("resize", onResize, { passive: true })
    window.addEventListener("orientationchange", onResize, { passive: true })
    return () => {
      window.removeEventListener("resize", onResize)
      window.removeEventListener("orientationchange", onResize)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d", { alpha: false })
    if (!canvas || !ctx) return

    const set: FrameSet = portrait ? PORTRAIT : LANDSCAPE
    const count = set.count
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const isSmall = window.innerWidth < 900
    const dprCap = isSmall ? 1.2 : 1.6

    let cancelled = false
    let target = 0
    let shown = 0
    let drawn = -1
    let rafId = 0
    let lastChapter = ""
    let scrollMax = 1
    let needsDraw = false
    let requested = -1
    let firstFrame = false
    let labelShown = true

    const frames = new Map<number, ImageBitmap>()

    // ── Worker: fetch + decode, off the main thread ──────────────────────────
    let worker: Worker | null = null
    let workerUrl = ""
    try {
      workerUrl = URL.createObjectURL(new Blob([WORKER_SOURCE], { type: "text/javascript" }))
      worker = new Worker(workerUrl)
    } catch {
      worker = null
    }

    const store = (index: number, bitmap: ImageBitmap) => {
      if (cancelled) {
        bitmap.close()
        return
      }
      const previous = frames.get(index)
      if (previous) previous.close()
      frames.set(index, bitmap)
      needsDraw = true
      if (!firstFrame) {
        firstFrame = true
        setReady(true)
      }
    }

    if (worker) {
      worker.onmessage = (event: MessageEvent<{ index: number; bitmap: ImageBitmap }>) =>
        store(event.data.index, event.data.bitmap)
    }

    // Fallback for a browser without workers: decode on the main thread, but
    // only for the frames nearest the scroll position.
    const decodeHere = (index: number) => {
      void fetch(frameUrl(set, index))
        .then((response) => (response.ok ? response.blob() : null))
        .then(async (blob) => {
          if (!blob || cancelled) return
          const bitmap = await createImageBitmap(blob)
          store(index, bitmap)
        })
        .catch(() => {})
    }

    // ── Canvas sizing ────────────────────────────────────────────────────────
    const sizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap)
      const width = Math.round(window.innerWidth * dpr)
      const height = Math.round(window.innerHeight * dpr)
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
        drawn = -1
        needsDraw = true
      }
    }

    const measurePage = () => {
      scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    }

    // ── Ask for the frames around the scroll position, nearest first ─────────
    const requestWindow = (index: number) => {
      const ahead = 34
      const behind = 16
      const wanted: Array<{ index: number; cost: number }> = []
      for (let offset = -behind; offset <= ahead; offset++) {
        const at = index + offset
        if (at < 0 || at >= count || frames.has(at)) continue
        // Ahead matters more: a flick moves forward.
        const cost = offset < 0 ? -offset * 2.4 : offset
        wanted.push({ index: at, cost })
      }
      wanted.sort((a, b) => a.cost - b.cost)
      const list = wanted.slice(0, 40).map((item) => item.index)
      if (worker)
        worker.postMessage({
          base: new URL(set.base, window.location.href).href,
          ext: set.ext,
          count,
          indices: list,
        })
      else for (const at of list) decodeHere(at)
    }

    const evict = (center: number) => {
      const keep = isSmall ? 34 : 52
      if (frames.size <= keep) return
      const ordered = [...frames.keys()].sort((a, b) => Math.abs(a - center) - Math.abs(b - center))
      for (const index of ordered.slice(keep)) {
        const frame = frames.get(index)
        if (frame) {
          frames.delete(index)
          frame.close()
        }
      }
    }

    // Keep the last good frame rather than jump to a distant one: a wrong jump
    // reads as a glitch, a short hold does not.
    const findNearest = (index: number): ImageBitmap | null => {
      const limit = 26
      for (let offset = 0; offset <= limit; offset++) {
        const exact = frames.get(index + offset) ?? frames.get(index - offset)
        if (exact) return exact
      }
      return null
    }

    // ── Draw one frame, cropped to cover the viewport ────────────────────────
    const draw = () => {
      needsDraw = false
      const index = Math.round(shown * (count - 1))
      const frame = findNearest(index)
      if (!frame) return
      const cw = canvas.width
      const ch = canvas.height
      const iw = frame.width
      const ih = frame.height
      if (!cw || !ch || !iw || !ih) return
      const scale = Math.max(cw / iw, ch / ih)
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = "low"
      ctx.drawImage(frame, (cw - iw * scale) * 0.5, (ch - ih * scale) * 0.5, iw * scale, ih * scale)
      drawn = index
    }

    const onScroll = () => {
      target = clamp(window.scrollY / scrollMax, 0, 1)
    }

    const updateChapter = (progress: number) => {
      const label = chapterLabel(progress)
      if (label !== lastChapter && chapterRef.current) {
        chapterRef.current.textContent = label
        lastChapter = label
      }
    }

    const tick = () => {
      if (cancelled) return
      // A larger gap catches up faster, so the film keeps up with the scroll.
      const gap = Math.abs(target - shown)
      shown += (target - shown) * Math.min(0.42, 0.18 + gap * 2.5)
      if (Math.abs(target - shown) < 0.00004) shown = target
      const index = Math.round(shown * (count - 1))
      if (index !== drawn || needsDraw) {
        draw()
        updateChapter(shown)
      }
      if (index !== requested) {
        requested = index
        requestWindow(index)
        evict(index)
      }
      // The chapter line belongs to the opening frame only; past the hero it
      // would sit on top of body copy.
      const showLabel = window.scrollY < window.innerHeight * 0.8
      if (showLabel !== labelShown && labelRef.current) {
        labelShown = showLabel
        labelRef.current.style.opacity = showLabel ? "1" : "0"
      }
      rafId = requestAnimationFrame(tick)
    }

    sizeCanvas()
    measurePage()
    onScroll()

    const onResize = () => {
      measurePage()
      sizeCanvas()
      onScroll()
      draw()
    }
    window.addEventListener("resize", onResize, { passive: true })
    const pageObserver =
      typeof ResizeObserver === "function" ? new ResizeObserver(measurePage) : null
    pageObserver?.observe(document.body)

    if (reduceMotion) {
      target = shown = 0
      requested = 0
      requestWindow(0)
      updateChapter(0)
    } else {
      window.addEventListener("scroll", onScroll, { passive: true })
      requested = 0
      requestWindow(0)
      rafId = requestAnimationFrame(tick)
    }

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
      pageObserver?.disconnect()
      if (worker) {
        worker.onmessage = null
        worker.terminate()
      }
      if (workerUrl) URL.revokeObjectURL(workerUrl)
      for (const frame of frames.values()) frame.close()
      frames.clear()
    }
  }, [portrait])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink"
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full"
        style={{ opacity: ready ? 0.6 : 0, transition: "opacity 1.4s ease" }}
      />
      {/* Flat scrim: the footage stays a background, and the copy stays readable. */}
      <div className="absolute inset-0 bg-ink/[0.68]" />
      <p
        ref={labelRef}
        className="absolute bottom-5 left-[clamp(16px,5vw,64px)] hidden text-[12px] text-paper/45 transition-opacity duration-500 sm:block"
      >
        <span ref={chapterRef}>Airlock depressurization</span>
      </p>
    </div>
  )
}
