// The festival footage is a still-frame sequence: a ship leaves an airlock and
// travels out through the solar system. Two sets exist, one framed for wide
// windows and one for tall ones. Both hold all 848 frames.

export type FrameSet = { base: string; ext: string; count: number }

// Bump this number when the images are re-encoded. The frames are cached for a
// year, so a new number is the only way to make browsers fetch the new ones.
const VERSION = "2"
const EXT = `.webp?v=${VERSION}`

// 424 frames, each about 17 kB. The scroll position picks the frame, so the
// page can drop every second frame without the motion looking broken.
export const LANDSCAPE: FrameSet = { base: "/frames-film/frame_", ext: EXT, count: 424 }
export const PORTRAIT: FrameSet = { base: "/frames-film-portrait/frame_", ext: EXT, count: 424 }

export const frameUrl = (set: FrameSet, index: number) =>
  `${set.base}${String(index + 1).padStart(3, "0")}${set.ext}`

export const activeSet = (): FrameSet =>
  window.innerHeight > window.innerWidth ? PORTRAIT : LANDSCAPE
