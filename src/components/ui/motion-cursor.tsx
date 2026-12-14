"use client"

import {
  createContext, useContext, useEffect, useRef, useState,
  type CSSProperties, type ReactNode, type RefObject,
} from "react"
import { motion, useMotionValue, useSpring, type Variants } from "motion/react"
import "./motion-cursor-utils/index.css"

type Kind = "default" | "text" | "magnetic"
type CursorState = {
  stageRef: RefObject<HTMLDivElement | null>
  kind: Kind
  caret: number
  targetBoundingBox: DOMRect | null
  pressed: boolean
  zone: string | null
}
const CursorCtx = createContext<CursorState | null>(null)

function useCursorState() {
  const context = useContext(CursorCtx)
  if (!context) throw new Error("Cursor must render inside Stage")
  return context
}

function Stage({ children, className = "cursor-stage" }: { children: ReactNode; className?: string }) {
  const stageRef = useRef<HTMLDivElement>(null)
  const [kind, setKind] = useState<Kind>("default")
  const [caret, setCaret] = useState(18)
  const [targetBoundingBox, setTarget] = useState<DOMRect | null>(null)
  const [pressed, setPressed] = useState(false)
  const [zone, setZone] = useState<string | null>(null)
  const setTargetElement = (element: HTMLElement | null) => {
    const rect = element?.getBoundingClientRect() ?? null
    setTarget((current) =>
      current && rect && current.left === rect.left && current.top === rect.top &&
      current.width === rect.width && current.height === rect.height
        ? current
        : rect,
    )
  }

  return (
    <CursorCtx.Provider value={{ stageRef, kind, caret, targetBoundingBox, pressed, zone }}>
      <div
        ref={stageRef}
        className={className}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => {
          setPressed(false)
          setKind("default")
          setTarget(null)
          setZone(null)
        }}
        onPointerMove={(event) => {
          const target = event.target as HTMLElement
          const zoneElement = target.closest("[data-cursor-zone]") as HTMLElement | null
          setZone(zoneElement?.dataset.cursorZone ?? null)
          const magnetic = target.closest("[data-magnetic]") as HTMLElement | null
          if (magnetic) {
            setKind("magnetic")
            setTargetElement(magnetic)
            return
          }
          const text = target.closest("[data-cursor-text]") as HTMLElement | null
          if (text) {
            const lineHeight = parseFloat(getComputedStyle(text).lineHeight)
            setCaret(Number.isFinite(lineHeight) ? lineHeight : 18)
            setKind("text")
            setTargetElement(text)
            return
          }
          setKind("default")
          setTargetElement(null)
        }}
      >
        {children}
      </div>
    </CursorCtx.Provider>
  )
}

function Cursor({
  follow = false,
  offset = { x: 0, y: 0 },
  spring: springConfig,
  magnetic,
  variants = {},
  style,
  className,
  children,
}: {
  follow?: boolean
  offset?: { x: number; y: number }
  spring?: { stiffness?: number; damping?: number }
  magnetic?: boolean | { morph?: boolean; snap?: number }
  variants?: Variants
  style?: CSSProperties
  className?: string
  children?: ReactNode
}) {
  const { stageRef, kind, caret, targetBoundingBox, pressed } = useCursorState()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const baseWidth = Number(style?.width ?? 16)
  const baseHeight = Number(style?.height ?? 16)
  const width = useMotionValue(baseWidth)
  const height = useMotionValue(baseHeight)
  const springOptions = springConfig ?? (follow ? { stiffness: 140, damping: 18 } : { stiffness: 900, damping: 55 })
  const x = useSpring(rawX, springOptions)
  const y = useSpring(rawY, springOptions)
  const snap = typeof magnetic === "object" ? (magnetic.snap ?? 1) : 1
  const morph = typeof magnetic === "object" ? magnetic.morph !== false : Boolean(magnetic)
  const magneticOn = Boolean(magnetic)

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointerX.set(event.clientX)
      pointerY.set(event.clientY)
    }
    window.addEventListener("pointermove", onMove)
    return () => window.removeEventListener("pointermove", onMove)
  }, [pointerX, pointerY])

  useEffect(() => {
    const sync = () => {
      const stage = stageRef.current
      if (!stage) return
      const rect = stage.getBoundingClientRect()
      const px = pointerX.get() - rect.left + offset.x
      const py = pointerY.get() - rect.top + offset.y
      if (magneticOn && kind === "magnetic" && targetBoundingBox) {
        const tx = targetBoundingBox.left + targetBoundingBox.width / 2 - rect.left
        const ty = targetBoundingBox.top + targetBoundingBox.height / 2 - rect.top
        rawX.set(px + (tx - px) * snap)
        rawY.set(py + (ty - py) * snap)
        width.set(morph ? targetBoundingBox.width : baseWidth)
        height.set(morph ? targetBoundingBox.height : baseHeight)
      } else if (kind === "text") {
        rawX.set(px)
        rawY.set(py)
        width.set(2)
        height.set(caret)
      } else {
        rawX.set(pointerX.get() ? px : rect.width / 2)
        rawY.set(pointerY.get() ? py : rect.height / 2)
        width.set(baseWidth)
        height.set(baseHeight)
      }
    }
    const stage = stageRef.current
    if (stage) {
      const rect = stage.getBoundingClientRect()
      rawX.set(rect.width / 2)
      rawY.set(rect.height / 2)
      sync()
    }
    const unsubscribeX = pointerX.on("change", sync)
    const unsubscribeY = pointerY.on("change", sync)
    window.addEventListener("scroll", sync, { passive: true })
    window.addEventListener("resize", sync)
    return () => {
      unsubscribeX()
      unsubscribeY()
      window.removeEventListener("scroll", sync)
      window.removeEventListener("resize", sync)
    }
  }, [baseHeight, baseWidth, caret, height, kind, magneticOn, morph, offset.x, offset.y, pointerX, pointerY, rawX, rawY, snap, stageRef, targetBoundingBox, width])

  const variantKey = pressed && variants.pressed
    ? "pressed"
    : magneticOn && kind === "magnetic" && variants.magnetic
      ? "magnetic"
      : kind === "text" && variants.text
        ? "text"
        : "default"
  const { width: _width, height: _height, ...restStyle } = style ?? {}

  return (
    <motion.div
      className={className}
      data-cursor=""
      initial={false}
      animate={variantKey}
      variants={variants}
      style={{
        ...restStyle,
        position: "absolute",
        top: 0,
        left: 0,
        x,
        y,
        width,
        height,
        translateX: "-50%",
        translateY: "-50%",
        pointerEvents: "none",
        zIndex: 30,
      }}
    >
      {children}
    </motion.div>
  )
}

export function CursorStage({ children }: { children: ReactNode }) {
  return (
    <Stage>
      {children}
      <Cursor
        className="cursor-dot"
        magnetic={{ morph: true, snap: 1 }}
        style={{ backgroundColor: "#e0703d", width: 14, height: 14 }}
        variants={{
          text: { backgroundColor: "#e0703d", borderRadius: 0 },
          magnetic: { backgroundColor: "rgba(224,112,61,0.12)" },
          pressed: { scale: 0.72 },
        }}
      />
    </Stage>
  )
}

export default function CursorAdaptiveCaret() {
  return (
    <Stage>
      <Cursor className="cursor-dot" style={{ backgroundColor: "#0b1012", width: 16, height: 16 }} />
      <h2 data-cursor-text>Motion+ Cursor</h2>
      <p data-cursor-text>Hover over selectable text and the cursor adjusts to its line height.</p>
    </Stage>
  )
}
