"use client"

import React, { useRef, useMemo, useState, useCallback, useEffect } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"

export interface GalleryPhoto {
  src: string
  alt: string
  index: number
}

export interface ParallaxUnfurlingGalleryProps {
  photos?: GalleryPhoto[]
  onSelect?: (index: number) => void
  id?: string
}

const DEFAULT_IMAGES: GalleryPhoto[] = [
  "https://cdn.21st.dev/assets/mirror/a9/a9c2900d44fe6288b344f447cb12a05f7e64c439479a8ccb977d3b20eb371156.jpg",
  "https://cdn.21st.dev/assets/mirror/29/29cf6ad39eb198c05b8d915fca0becfd3d270d510d32eaec1b886c426c681c67.jpg",
  "https://cdn.21st.dev/assets/mirror/61/6154958e9df110914005256ff2319d43a2c2e0fc8bb54e9f8bce7b91fdce5df1.jpg",
  "https://cdn.21st.dev/assets/mirror/6d/6db92aff3c02cce69e2c672a6dd4e99cbf5c55d68fbf08c460527e6c7c5b64ba.jpg",
  "https://cdn.21st.dev/assets/mirror/42/42ad2d0680dba697d578434e5af5620c7ab1c7c55bc36cec3b55eec8b7a79cbf.jpg",
  "https://cdn.21st.dev/assets/mirror/cd/cd3dc09b1bbed97cfc879e2c5e62fdbc68dc4070b6105e476410d70e31d1e459.jpg",
  "https://cdn.21st.dev/assets/mirror/02/0232d63e3e0cb8d3599a77e29f87f8ec4b9fadfd031592296b3f19a730a5348c.jpg",
  "https://cdn.21st.dev/assets/mirror/56/562b212caa6ec06d8b0b313660dac6aa0bbfb729092cc4f16d04558a319af6b1.jpg",
].map((src, index) => ({ src, alt: `Gallery Asset ${index + 1}`, index }))

interface ImageCardProps {
  photo: GalleryPhoto
  onLoad?: () => void
  onSelect?: (index: number) => void
}

const ImageCard = ({ photo, onLoad, onSelect }: ImageCardProps) => {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(photo.index)}
      aria-label={`Open ${photo.alt}`}
      className="relative h-[200px] w-full flex-shrink-0 cursor-pointer overflow-hidden border border-paper/10 bg-surface text-left transition-transform duration-300 will-change-transform hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember sm:h-[280px] md:h-[360px]"
    >
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        onLoad={onLoad}
        className="h-full w-full object-cover opacity-85 transition-opacity duration-300 hover:opacity-100"
      />
    </button>
  )
}

export default function Component({
  photos = DEFAULT_IMAGES,
  onSelect,
  id,
}: ParallaxUnfurlingGalleryProps) {
  const containerRef = useRef<HTMLElement>(null)
  const [isReady, setIsReady] = useState(false)
  const loadedCountRef = useRef(0)

  const handleItemLoad = useCallback(() => {
    loadedCountRef.current += 1
    if (!isReady && loadedCountRef.current >= 1) setIsReady(true)
  }, [isReady])

  useEffect(() => {
    const t = setTimeout(() => setIsReady(true), 1200)
    return () => clearTimeout(t)
  }, [])

  const colMedia = useMemo(() => {
    const col1Base = photos.filter((_, i) => i % 4 === 0)
    const col2Base = photos.filter((_, i) => i % 4 === 1)
    const col3Base = photos.filter((_, i) => i % 4 === 2)
    const col4Base = photos.filter((_, i) => i % 4 === 3)

    return {
      col1: [...col1Base, ...col1Base],
      col2: [...col2Base, ...col2Base],
      col3: [...col3Base, ...col3Base],
      col4: [...col4Base, ...col4Base],
    }
  }, [photos])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 20,
    mass: 0.5,
  })

  // Banner animations
  const bannerWidth = useTransform(smoothProgress, [0, 0.15], ["92vw", "100vw"])
  const bannerHeight = useTransform(smoothProgress, [0, 0.15], ["80vh", "100vh"])
  const bannerRadius = useTransform(smoothProgress, [0, 0.15], ["32px", "0px"])
  const bannerBorderWidth = useTransform(smoothProgress, [0, 0.15], ["1px", "0px"])

  // 3D Matrix animations
  const rotateY = useTransform(smoothProgress, [0.15, 1], [-45, -8])
  const rotateX = useTransform(smoothProgress, [0.15, 1], [25, 4])
  const rotateZ = useTransform(smoothProgress, [0.15, 1], [15, 2])
  const translateZ = useTransform(smoothProgress, [0.15, 1], [-700, 0])

  // Track columns parallax animations
  const yCol1 = useTransform(smoothProgress, [0.15, 1], ["0%", "-40%"])
  const yCol2 = useTransform(smoothProgress, [0.15, 1], ["-40%", "10%"])
  const yCol3 = useTransform(smoothProgress, [0.15, 1], ["0%", "-40%"])
  const yCol4 = useTransform(smoothProgress, [0.15, 1], ["-30%", "20%"])

  return (
    <section
      id={id}
      ref={containerRef}
      className="relative h-[460vh] w-full scroll-mt-20 border-t border-paper/10 bg-transparent text-paper"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        <motion.div
          style={{
            width: bannerWidth,
            height: bannerHeight,
            borderRadius: bannerRadius,
            borderWidth: bannerBorderWidth,
            borderColor: "rgba(244, 237, 225, 0.15)",
          }}
          className="relative mx-auto flex max-w-[1920px] items-center justify-center overflow-hidden bg-transparent will-change-transform"
        >
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            style={{ perspective: "1000px" }}
          >
            {/* Subtle edge vignette keeping the backdrop video visible */}
            <div className="absolute inset-0 z-20 shadow-[inset_0_90px_130px_-60px_rgba(10,9,8,0.85),inset_0_-90px_130px_-60px_rgba(10,9,8,0.85)]" />
            <div className="absolute inset-0 z-20 shadow-[inset_110px_0_130px_-60px_rgba(10,9,8,0.85),inset_-110px_0_130px_-60px_rgba(10,9,8,0.85)]" />

            {/* Parallax Image Grid Matrix */}
            <motion.div
              style={{
                rotateX,
                rotateY,
                rotateZ,
                z: translateZ,
                transformStyle: "preserve-3d",
              }}
              className="flex h-[150vh] w-[120vw] origin-center items-center justify-center gap-4 will-change-transform md:gap-6"
            >
              <motion.div
                style={{ y: yCol1 }}
                className="pointer-events-auto flex w-[22vw] min-w-[180px] flex-col gap-4 md:gap-6"
              >
                {colMedia.col1.map((photo, index) => (
                  <ImageCard
                    key={`col1-${index}`}
                    photo={photo}
                    onLoad={handleItemLoad}
                    onSelect={onSelect}
                  />
                ))}
              </motion.div>

              <motion.div
                style={{ y: yCol2 }}
                className="pointer-events-auto flex w-[22vw] min-w-[180px] flex-col gap-4 md:gap-6"
              >
                {colMedia.col2.map((photo, index) => (
                  <ImageCard
                    key={`col2-${index}`}
                    photo={photo}
                    onLoad={handleItemLoad}
                    onSelect={onSelect}
                  />
                ))}
              </motion.div>

              <motion.div
                style={{ y: yCol3 }}
                className="pointer-events-auto flex w-[22vw] min-w-[180px] flex-col gap-4 md:gap-6"
              >
                {colMedia.col3.map((photo, index) => (
                  <ImageCard
                    key={`col3-${index}`}
                    photo={photo}
                    onLoad={handleItemLoad}
                    onSelect={onSelect}
                  />
                ))}
              </motion.div>

              <motion.div
                style={{ y: yCol4 }}
                className="pointer-events-auto flex w-[22vw] min-w-[180px] flex-col gap-4 md:gap-6"
              >
                {colMedia.col4.map((photo, index) => (
                  <ImageCard
                    key={`col4-${index}`}
                    photo={photo}
                    onLoad={handleItemLoad}
                    onSelect={onSelect}
                  />
                ))}
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
