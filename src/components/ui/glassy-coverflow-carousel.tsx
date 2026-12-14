"use client"

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react"

const styles = `
.gc-shell{--gc-bg:#0a0908;--gc-fg:#f4ede1;--gc-card:#141110;--gc-muted:#b8afa1;--gc-border:#f4ede133;--gc-primary:#e0703d;--gc-primary-ink:#0a0908;position:relative;isolation:isolate;display:grid;grid-template-rows:52px minmax(0,1fr) auto;width:100%;height:min(760px,82svh);min-height:560px;max-height:850px;padding:0 0 22px;overflow:clip;background:var(--gc-bg);color:var(--gc-fg);font-family:inherit;-webkit-font-smoothing:antialiased;box-sizing:border-box;color-scheme:dark}
.gc-shell *{box-sizing:border-box}.gc-shell button,.gc-shell a{-webkit-tap-highlight-color:transparent}.gc-shell button{font:inherit;color:inherit;cursor:pointer}.gc-shell button:disabled{opacity:.35;cursor:default}.gc-shell button:focus-visible,.gc-shell a:focus-visible{outline:2px solid var(--gc-primary);outline-offset:4px}.gc-atmosphere{position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(ellipse at 50% 44%,color-mix(in srgb,var(--gc-primary) 10%,var(--gc-bg)),transparent 68%)}.gc-header{grid-row:1;display:flex;align-items:center;padding:0 5%;z-index:5}.gc-stage{grid-row:2;position:relative;min-height:0;display:flex;align-items:center;justify-content:center;perspective:1100px;transform-style:preserve-3d;touch-action:pan-y;user-select:none;cursor:grab}.gc-stage[data-dragging]{cursor:grabbing}.gc-floor{position:absolute;bottom:0;left:50%;width:min(600px,80vw);height:35px;transform:translateX(-50%);background:radial-gradient(ellipse,color-mix(in srgb,var(--gc-fg) 20%,transparent),transparent 70%);filter:blur(12px);pointer-events:none}.gc-card{position:absolute;width:var(--gc-card-width);margin:0;padding:6px;display:block;border:1px solid var(--gc-border);border-radius:12px;background:var(--gc-card);box-shadow:inset 0 1px #f4ede114,0 18px 32px #0008;backface-visibility:hidden;transition:transform .7s cubic-bezier(.22,1,.36,1),opacity .5s ease,border-color .25s;will-change:transform;cursor:pointer;outline-offset:7px!important;text-align:center}.gc-card[data-active]{border-color:#e0703d99;box-shadow:inset 0 1px #f4ede120,0 22px 40px #0009}.gc-stage[data-dragging] .gc-card{transition:none}.gc-poster{display:block;position:relative;width:100%;aspect-ratio:4/5;overflow:hidden;border-radius:8px;background:var(--gc-card)}.gc-poster>img{width:100%;height:100%;object-fit:cover;object-position:center;display:block;pointer-events:none}.gc-poster-shade{position:absolute;inset:0;background:#000;opacity:var(--gc-shade,0);transition:opacity .4s;pointer-events:none}.gc-card-info{min-height:70px;padding:12px 7px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left}.gc-card-info>span{display:flex;flex-direction:column;gap:6px;min-width:0}.gc-card-info strong{font-size:14px;line-height:1.25;font-weight:600;letter-spacing:-.2px}.gc-card-info>span>span{font-size:11px;color:var(--gc-muted)}.gc-card-info>svg{flex-shrink:0;color:var(--gc-primary)}.gc-bottom{grid-row:3;position:relative;z-index:12;display:flex;align-items:center;flex-direction:column;gap:12px;padding:8px 20px 0}.gc-active-info{min-height:54px;text-align:center;max-width:100%}.gc-active-info h2{margin:0 0 6px;font-size:24px;font-weight:600;line-height:1.2;letter-spacing:-.5px;text-wrap:balance}.gc-active-info p{margin:0;font-size:12px;line-height:1.5;color:var(--gc-muted)}.gc-dock{display:flex;align-items:center;gap:12px;padding:4px 6px 4px 16px;border:1px solid var(--gc-border);border-radius:40px;background:#141110e8;box-shadow:inset 0 1px #f4ede10d,0 8px 22px #0005;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}.gc-position{display:flex;align-items:center;gap:7px;padding-right:14px;border-right:1px solid var(--gc-border);font-size:11px;font-variant-numeric:tabular-nums;color:var(--gc-muted)}.gc-position>span:first-child{color:var(--gc-fg)}.gc-transport{display:flex;align-items:center;gap:3px}.gc-dock button{border:0;background:none;display:flex;align-items:center;justify-content:center;padding:0;width:42px;height:42px;border-radius:50%;color:var(--gc-fg);transition:background .16s,color .16s}.gc-dock button:hover{background:#f4ede114;color:var(--gc-primary)}.gc-hint{display:flex;align-items:center;gap:7px;margin:0;color:var(--gc-muted);font-size:11px;line-height:1.5}.gc-dialog{padding:0;border:1px solid var(--gc-border);border-radius:14px;width:min(680px,calc(100vw - 32px));max-height:calc(100svh - 32px);background:var(--gc-card);color:var(--gc-fg);box-shadow:0 30px 100px #000b;overflow:auto}.gc-dialog::backdrop{background:#000b;backdrop-filter:blur(10px)}.gc-dialog[open]{animation:gc-modal-in .25s ease-out}.gc-dialog-panel{padding:13px}.gc-dialog-bar{display:flex;align-items:center;justify-content:space-between;padding:0 3px 12px;gap:20px}.gc-dialog-bar>span{display:flex;align-items:center;gap:7px;font-size:12px;color:var(--gc-muted)}.gc-dialog-bar i{width:5px;height:5px;border-radius:50%;background:var(--gc-primary)}.gc-dialog-bar button{background:#f4ede10d;border:1px solid var(--gc-border);border-radius:6px;display:flex;align-items:center;gap:5px;padding:6px 12px;font-size:12px;min-height:44px}.gc-project-preview{aspect-ratio:4/3;border-radius:8px;background:var(--gc-bg);overflow:hidden}.gc-project-preview>img{width:100%;height:100%;object-fit:contain}.gc-dialog-caption{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;padding:18px 5px 6px}.gc-dialog-caption h2{font-weight:600;font-size:22px;letter-spacing:-.4px;margin:0 0 7px}.gc-dialog-caption p{font-size:13px;line-height:1.6;margin:0;color:var(--gc-muted);max-width:520px}.gc-dialog-caption>span{white-space:nowrap;font-size:12px;color:var(--gc-muted);margin-top:5px}.gc-external{display:inline-flex;gap:9px;align-items:center;color:var(--gc-primary-ink)!important;background:var(--gc-primary);text-decoration:none;font-size:12px;font-weight:600;margin:12px 5px 6px;padding:10px 15px;border:1px solid var(--gc-border);border-radius:5px;min-height:44px}.gc-external:hover{filter:brightness(1.1)}.gc-sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}@keyframes gc-modal-in{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}@media(max-width:600px){.gc-shell{height:min(700px,78svh);min-height:540px;padding-bottom:18px}.gc-card{padding:5px;border-radius:10px}.gc-poster{border-radius:6px}.gc-card-info{min-height:60px;padding:9px 4px;gap:6px}.gc-card-info strong{font-size:12px}.gc-card-info>span>span{font-size:10px}.gc-bottom{gap:10px;padding-top:6px}.gc-active-info{min-height:50px}.gc-active-info h2{font-size:21px}.gc-active-info p{font-size:11px}.gc-dialog-caption{flex-direction:column;gap:8px;padding-top:14px}.gc-dialog-caption h2{font-size:19px}.gc-dialog-caption>span{margin:0}}@media(max-height:650px){.gc-shell{height:620px;min-height:520px}.gc-bottom{gap:8px}.gc-active-info{min-height:45px}.gc-active-info h2{font-size:19px;margin-bottom:4px}}@media(prefers-reduced-motion:reduce){.gc-card,.gc-poster-shade{transition:none!important}.gc-dialog[open]{animation:none!important}}
`

export interface GlassyCarouselItem {
  id: string
  title: string
  subtitle: string
  image: string
  accent?: string
  description?: string
  href?: string
  linkLabel?: string
}

export interface GlassyCarouselProps {
  items: GlassyCarouselItem[]
  initialIndex?: number
  label?: string
  className?: string
  style?: CSSProperties
}

const wrap = (value: number, length: number) => ((value % length) + length) % length

export default function GlassyCarousel({
  items,
  initialIndex = 0,
  label = "Media collection",
  className = "",
  style,
}: GlassyCarouselProps) {
  const [index, setIndex] = useState(Number.isFinite(initialIndex) ? Math.trunc(initialIndex) : 0)
  const [reduced, setReduced] = useState(false)
  const [drag, setDrag] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [stageWidth, setStageWidth] = useState(900)
  const [preview, setPreview] = useState<GlassyCarouselItem | null>(null)
  const stage = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const gesture = useRef<{ x: number; y: number; time: number; horizontal: boolean } | null>(null)
  const suppressClickUntil = useRef(0)
  const focusSelection = useRef(false)
  const id = useId()
  const activeIndex = items.length ? wrap(index, items.length) : 0
  const active = items[activeIndex]
  const cardWidth = Math.min(360, stageWidth * 0.58)
  const step = cardWidth * 0.78
  const before = Math.min(2, Math.floor((items.length - 1) / 2))
  const after = Math.min(2, Math.ceil((items.length - 1) / 2))
  const slots = items.length > 1
    ? Array.from({ length: before + after + 3 }, (_, position) => index + position - before - 1)
    : [index]

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    const element = stage.current
    if (!element) return
    const measure = () => setStageWidth(element.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [items.length])

  useEffect(() => {
    if (preview && dialog.current && !dialog.current.open) dialog.current.showModal()
    if (!preview && dialog.current?.open) dialog.current.close()
  }, [preview])

  useEffect(() => {
    if (!focusSelection.current) return
    stage.current?.querySelector<HTMLButtonElement>(".gc-card[data-active]")?.focus({ preventScroll: true })
    focusSelection.current = false
  }, [index])

  if (!active) return null

  const select = (next: number) => {
    setIndex(next)
    setDrag(0)
  }
  const pointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return
    gesture.current = { x: event.clientX, y: event.clientY, time: performance.now(), horizontal: false }
  }
  const pointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = gesture.current
    if (!start) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (!start.horizontal && Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
      gesture.current = null
      return
    }
    if (!start.horizontal && Math.abs(dx) > 8) {
      start.horizontal = true
      event.currentTarget.setPointerCapture(event.pointerId)
      setDragging(true)
    }
    if (start.horizontal) setDrag(Math.max(-1.2, Math.min(1.2, dx / step)))
  }
  const pointerUp = (event: PointerEvent<HTMLDivElement>, cancel = false) => {
    const start = gesture.current
    gesture.current = null
    if (start?.horizontal) {
      const dx = event.clientX - start.x
      const velocity = Math.abs(dx) / Math.max(1, performance.now() - start.time)
      if (!cancel && (Math.abs(dx) > Math.min(55, cardWidth * 0.18) || (Math.abs(dx) > 14 && velocity > 0.35))) {
        setIndex((current) => current + (dx < 0 ? 1 : -1))
      }
      suppressClickUntil.current = performance.now() + 300
    }
    setDrag(0)
    setDragging(false)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
  }

  return (
    <section
      data-layout="poster"
      className={`gc-shell ${className}`}
      aria-label={label}
      aria-roledescription="carousel"
      style={{ "--gc-card-width": `${cardWidth}px`, ...style } as CSSProperties}
      onKeyDown={(event) => {
        if (preview || event.altKey || event.ctrlKey || event.metaKey) return
        if (["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) {
          focusSelection.current = (event.target as HTMLElement).closest(".gc-card") !== null
        }
        if (event.key === "ArrowRight") { event.preventDefault(); select(index + 1) }
        if (event.key === "ArrowLeft") { event.preventDefault(); select(index - 1) }
        if (event.key === "Home") { event.preventDefault(); select(0) }
        if (event.key === "End") { event.preventDefault(); select(items.length - 1) }
      }}
    >
      <style>{styles}</style>
      <div className="gc-atmosphere" aria-hidden="true" />
      <header className="gc-header">
        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-paper/55">
          ALGORHYTHM · 2026
        </span>
      </header>
      <div
        className="gc-stage"
        ref={stage}
        data-dragging={dragging || undefined}
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={(event) => pointerUp(event)}
        onPointerCancel={(event) => pointerUp(event, true)}
      >
        <div className="gc-floor" aria-hidden="true" />
        {slots.map((slot) => {
          const item = items[wrap(slot, items.length)]
          const distance = slot - index
          const offset = distance + drag
          const abs = Math.abs(offset)
          const selected = slot === index
          return (
            <button
              key={slot}
              type="button"
              className="gc-card"
              data-active={selected || undefined}
              tabIndex={selected ? 0 : -1}
              aria-label={selected ? `View ${item.title} details` : `Select ${item.title}`}
              aria-current={selected ? "true" : undefined}
              aria-hidden={(distance < -before || distance > after) || undefined}
              onClick={() => {
                if (performance.now() < suppressClickUntil.current) return
                selected ? setPreview(item) : select(index + distance)
              }}
              style={{
                transform: `translate3d(${offset * step}px,0,${-Math.min(abs, 3) * 130}px) rotateY(${-Math.max(-42, Math.min(42, offset * 30))}deg) scale(${1 - Math.min(abs, 3) * 0.08})`,
                opacity: distance < -before || distance > after ? 0 : 1,
                zIndex: 10 - Math.abs(distance),
                pointerEvents: distance < -before || distance > after ? "none" : undefined,
                "--gc-shade": reduced ? 0 : Math.min(abs, 2) * 0.19,
              } as CSSProperties}
            >
              <span className="gc-poster">
                <img
                  src={item.image}
                  alt={item.title}
                  draggable={false}
                  loading={Math.abs(distance) < 2 ? "eager" : "lazy"}
                />
                <span className="gc-poster-shade" aria-hidden="true" />
              </span>
              <span className="gc-card-info">
                <span><strong>{item.title}</strong><span>{item.subtitle}</span></span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </button>
          )
        })}
      </div>
      <div className="gc-bottom">
        <div className="gc-active-info" aria-live="polite" aria-atomic="true">
          <h2>{active.title}</h2>
          <p>{active.subtitle}</p>
        </div>
        <div className="gc-dock" role="group" aria-label="Event carousel controls">
          <span className="gc-position" aria-hidden="true">
            <span>{String(activeIndex + 1).padStart(2, "0")}</span><span>/</span><span>{String(items.length).padStart(2, "0")}</span>
          </span>
          <div className="gc-transport">
            <button type="button" onClick={() => select(index - 1)} aria-label="Previous event" disabled={items.length < 2}><ChevronLeft size={19} /></button>
            <button type="button" onClick={() => select(index + 1)} aria-label="Next event" disabled={items.length < 2}><ChevronRight size={19} /></button>
          </div>
        </div>
        <p className="gc-hint"><span>Drag to explore</span><span aria-hidden="true">or</span><ArrowLeft size={12} /><ArrowRight size={12} /><span>to browse</span></p>
      </div>
      <dialog
        ref={dialog}
        className="gc-dialog"
        aria-labelledby={`${id}-title`}
        onCancel={() => setPreview(null)}
        onClose={() => setPreview(null)}
        onClick={(event) => { if (event.target === event.currentTarget) setPreview(null) }}
      >
        {preview && (
          <div className="gc-dialog-panel">
            <div className="gc-dialog-bar">
              <span><i /> {preview.subtitle}</span>
              <button type="button" onClick={() => setPreview(null)}><X size={15} /> Close</button>
            </div>
            <div className="gc-project-preview"><img src={preview.image} alt={preview.title} /></div>
            <div className="gc-dialog-caption">
              <div><h2 id={`${id}-title`}>{preview.title}</h2><p>{preview.description || preview.subtitle}</p></div>
              <span>{preview.accent}</span>
            </div>
            {preview.href && (
              <a className="gc-external" href={preview.href} target="_blank" rel="noreferrer">
                {preview.linkLabel || "Register for this event"}<ArrowUpRight size={15} />
              </a>
            )}
          </div>
        )}
      </dialog>
    </section>
  )
}
