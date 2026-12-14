import { useEffect, useRef, useState } from "react"

// The festival footage is a still-frame sequence: a ship leaves an airlock and
// travels out through the solar system. It runs behind the whole page, and the
// scroll position of the page drives which frame is on screen. So the film
// moves forward as the visitor reads, and every section sits on a later frame.
//
// Both frame sets hold all 848 frames of the sequence, at a size that suits a
// dimmed background: 1152×648 for wide windows and 576×1024 for tall ones.

type FrameSet = { base: string; ext: string; count: number }

const LANDSCAPE: FrameSet = { base: "/frames-film/frame_", ext: ".webp", count: 848 }
const PORTRAIT: FrameSet = { base: "/frames-film-portrait/frame_", ext: ".webp", count: 848 }

const CHAPTERS: Array<{ max: number; label: string }> = [
  { max: 0.11, label: "Airlock depressurization" },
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

type FrameSource = ImageBitmap | HTMLImageElement

const closeFrame = (frame: FrameSource) => {
  if ("close" in frame && typeof frame.close === "function") frame.close()
}

const imageFromBlob = (blob: Blob) =>
  new Promise<HTMLImageElement | null>((resolve) => {
    const url = URL.createObjectURL(blob)
    const image = new Image()
    image.decoding = "async"
    image.onload = () => {
      URL.revokeObjectURL(url)
      resolve(image)
    }
    image.onerror = () => {
      URL.revokeObjectURL(url)
      resolve(null)
    }
    image.src = url
  })

export default function FrameBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chapterRef = useRef<HTMLSpanElement>(null)
  const [ready, setReady] = useState(false)
  const [portrait, setPortrait] = useState(
    () => typeof window !== "undefined" && window.innerHeight > window.innerWidth,
  )

  // Portrait and landscape frames are framed differently, so the engine is
  // rebuilt when the window changes shape.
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
    const dprCap = window.innerWidth < 900 ? 1.25 : 1.6

    let cancelled = false
    let target = 0
    let shown = 0
    let drawn = -1
    let rafId = 0
    let firstFrame = false
    let lastChapter = ""
    let scrollMax = 1

    const blobs: Array<Blob | null> = new Array(count).fill(null)
    const bitmaps = new Map<number, FrameSource>()
    const decoding = new Set<number>()

    // ── Canvas sizing ────────────────────────────────────────────────────────
    const sizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap)
      const width = Math.round(window.innerWidth * dpr)
      const height = Math.round(window.innerHeight * dpr)
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
        ctx.imageSmoothingEnabled = true
        ctx.imageSmoothingQuality = "medium"
        drawn = -1
      }
    }

    const measurePage = () => {
      scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    }

    // ── Network: fetch frame blobs, the current view first ───────────────────
    const fetchQueue: number[] = []
    const fetchWanted = new Set<number>()
    let fetchActive = 0

    const pumpFetch = () => {
      while (fetchActive < 6 && fetchQueue.length > 0) {
        const index = fetchQueue.shift()!
        if (blobs[index]) {
          fetchWanted.delete(index)
          continue
        }
        fetchActive++
        const path = `${set.base}${String(index + 1).padStart(3, "0")}${set.ext}`
        fetch(path)
          .then((response) => (response.ok ? response.blob() : null))
          .then((blob) => {
            if (!blob || cancelled) return
            blobs[index] = blob
            // The scroll may already sit on this frame while its blob lands.
            const shownIndex = Math.round(shown * (count - 1))
            if (Math.abs(index - shownIndex) <= 8) queueDecode(index)
          })
          .catch(() => {
            /* keep the last good frame on screen */
          })
          .finally(() => {
            fetchWanted.delete(index)
            fetchActive--
            if (!cancelled) pumpFetch()
          })
      }
    }

    const wantFrame = (index: number, urgent = false) => {
      if (index < 0 || index >= count || blobs[index] || fetchWanted.has(index)) return
      fetchWanted.add(index)
      if (urgent) fetchQueue.unshift(index)
      else fetchQueue.push(index)
      pumpFetch()
    }

    // ── Decode: only frames near the scroll position stay in memory ─────────
    const decodeQueue: number[] = []
    const queued = new Set<number>()
    let decodeActive = 0

    const pumpDecode = () => {
      while (decodeActive < 3 && decodeQueue.length > 0) {
        const index = decodeQueue.shift()!
        queued.delete(index)
        const blob = blobs[index]
        if (cancelled || !blob || bitmaps.has(index) || decoding.has(index)) continue
        decoding.add(index)
        decodeActive++
        void (async () => {
          let frame: FrameSource | null = null
          try {
            frame = await createImageBitmap(blob)
          } catch {
            frame = await imageFromBlob(blob)
          }
          if (!frame) return
          if (cancelled) {
            closeFrame(frame)
            return
          }
          const previous = bitmaps.get(index)
          if (previous && previous !== frame) closeFrame(previous)
          bitmaps.set(index, frame)
          if (!firstFrame) {
            firstFrame = true
            setReady(true)
          }
          drawn = -1
          if (reduceMotion) draw()
        })().finally(() => {
          decoding.delete(index)
          decodeActive--
          if (!cancelled) pumpDecode()
        })
      }
    }

    const queueDecode = (index: number, urgent = false) => {
      if (index < 0 || index >= count || bitmaps.has(index) || decoding.has(index) || queued.has(index)) return
      if (!blobs[index]) {
        wantFrame(index, urgent)
        return
      }
      queued.add(index)
      if (urgent) decodeQueue.unshift(index)
      else decodeQueue.push(index)
      pumpDecode()
    }

    const evict = (center: number) => {
      // A decoded frame is about 3 MB in memory, so the cache stays small and
      // holds only the frames around the scroll position.
      const keep = window.innerWidth < 900 ? 14 : 24
      if (bitmaps.size <= keep) return
      const ordered = [...bitmaps.keys()].sort(
        (a, b) => Math.abs(a - center) - Math.abs(b - center),
      )
      for (const index of ordered.slice(keep)) {
        const frame = bitmaps.get(index)
        if (frame) {
          bitmaps.delete(index)
          closeFrame(frame)
        }
      }
    }

    const findNearest = (index: number): FrameSource | null => {
      const exact = bitmaps.get(index)
      if (exact) return exact
      for (let offset = 1; offset <= 80; offset++) {
        const before = bitmaps.get(index - offset)
        if (before) return before
        const after = bitmaps.get(index + offset)
        if (after) return after
      }
      return null
    }

    // ── Draw one frame, cropped to cover the viewport ───────────────────────
    const draw = () => {
      const index = Math.round(shown * (count - 1))
      const frame = findNearest(index)
      if (!frame) return
      const cw = canvas.width
      const ch = canvas.height
      const iw = "naturalWidth" in frame ? frame.naturalWidth : frame.width
      const ih = "naturalHeight" in frame ? frame.naturalHeight : frame.height
      if (!cw || !ch || !iw || !ih) return
      const scale = Math.max(cw / iw, ch / ih)
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = "medium"
      ctx.drawImage(frame, (cw - iw * scale) * 0.5, (ch - ih * scale) * 0.5, iw * scale, ih * scale)
      drawn = index
    }

    // Thumbnail-order preload: every fourth frame first, so a fast scroll into
    // an unloaded stretch still has a frame within two steps to show.
    const seed = () => {
      for (let index = 0; index < Math.min(8, count); index++) queueDecode(index, true)
      for (let index = 0; index < count; index += 4) wantFrame(index)
    }

    const ensureWindow = (index: number) => {
      for (let offset = 1; offset <= 30; offset++) wantFrame(index + offset)
      for (let offset = 1; offset <= 14; offset++) wantFrame(index - offset)
      for (let offset = -4; offset <= 4; offset++) {
        const at = index + offset
        if (at < 0 || at >= count) continue
        if (blobs[at]) queueDecode(at, offset === 0)
        else wantFrame(at, true)
      }
      // decode a little ahead, so a quick flick does not wait on a decode
      for (let offset = 5; offset <= 10; offset++) queueDecode(index + offset)
      evict(index)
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
      shown += (target - shown) * Math.min(0.4, 0.16 + gap * 2.5)
      if (Math.abs(target - shown) < 0.00004) shown = target
      const index = Math.round(shown * (count - 1))
      if (index !== drawn) {
        draw()
        updateChapter(shown)
        ensureWindow(index)
      }
      rafId = requestAnimationFrame(tick)
    }

    sizeCanvas()
    measurePage()
    onScroll()

    const onResize = () => {
      measurePage()
      sizeCanvas()
      drawn = -1
      draw()
    }
    window.addEventListener("resize", onResize, { passive: true })
    const pageObserver =
      typeof ResizeObserver === "function" ? new ResizeObserver(measurePage) : null
    pageObserver?.observe(document.body)

    if (reduceMotion) {
      target = shown = 0
      seed()
      updateChapter(0)
    } else {
      window.addEventListener("scroll", onScroll, { passive: true })
      seed()
      rafId = requestAnimationFrame(tick)
    }

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
      pageObserver?.disconnect()
      for (const frame of bitmaps.values()) closeFrame(frame)
      bitmaps.clear()
    }
  }, [portrait])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink">
      <canvas
        ref={canvasRef}
        className="h-full w-full"
        style={{ opacity: ready ? 0.6 : 0, transition: "opacity 1.4s ease" }}
      />
      {/* Flat scrim: the footage stays a background, and the copy stays readable. */}
      <div className="absolute inset-0 bg-ink/[0.68]" />
      <p className="absolute bottom-5 left-[clamp(16px,5vw,64px)] hidden text-[12px] text-paper/45 sm:block">
        <span ref={chapterRef}>Airlock depressurization</span>
      </p>
    </div>
  )
}
