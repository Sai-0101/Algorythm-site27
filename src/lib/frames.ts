// The festival footage is a still-frame sequence: a ship leaves an airlock and
// travels out through the solar system. Two sets exist, one framed for wide
// windows and one for tall ones. Both hold all 848 frames.

export type FrameSet = { base: string; ext: string; count: number }

export const LANDSCAPE: FrameSet = { base: "/frames-film/frame_", ext: ".webp", count: 848 }
export const PORTRAIT: FrameSet = { base: "/frames-film-portrait/frame_", ext: ".webp", count: 848 }

export const frameUrl = (set: FrameSet, index: number) =>
  `${set.base}${String(index + 1).padStart(3, "0")}${set.ext}`

export const activeSet = (): FrameSet =>
  window.innerHeight > window.innerWidth ? PORTRAIT : LANDSCAPE
