'use client'

import { getImageProps, type StaticImageData } from 'next/image'
import { useEffect, useRef } from 'react'

export type Slide = { src: StaticImageData; alt: string }

const GAP = 8 // px between slides, so each one's rounded corners show while scrolling

// Near the left and right ends the strip bends away as if wrapped around a
// drum. To get a smooth curve rather than whole photos hinging like flat
// panels, each photo is drawn as STRIPS thin vertical slices, and every slice
// is placed on the curve by itself. The middle FLAT_ZONE of the box stays
// flat; past that, slices follow a circle of radius RADIUS, foreshortened by
// a PERSPECTIVE camera.
const STRIPS = 24
const FLAT_ZONE = 0.3 // fraction of the half-width that stays flat
const RADIUS = 120 // px — smaller bends harder
const PERSPECTIVE = 600 // px
const MAX_ANGLE = Math.PI / 2 - 0.03 // slices past the side of the drum stay squeezed there

// Horizontally scrollable strip that loops forever. Photos keep their own
// proportions at the strip's full height, so the next one may peek in beside
// the current one. The slides are rendered three times over; whenever
// scrolling settles in the first or last copy, the scroll position jumps by
// one copy's width to the same spot in the middle copy. That jump lands on an
// identical picture, so it can't be seen. Mouse users can also drag it, since
// a plain wheel only scrolls vertically.
export default function PhotoCarousel({ slides }: { slides: Slide[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const n = slides.length

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const slideLeft = (i: number) =>
      (el.children[i] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft
    const copyWidth = () => slideLeft(n)
    const nearest = (left: number) => {
      let best = 0
      for (let i = 1; i < 3 * n; i++) {
        if (Math.abs(slideLeft(i) - left) < Math.abs(slideLeft(best) - left)) best = i
      }
      return best
    }
    // Place every slice on the drum. A slice at distance x from the box's
    // centre stays put inside the flat zone; beyond it, the leftover distance
    // is wrapped around the circle (angle = arc / radius), then projected:
    // it slides toward the middle, narrows by cos(angle) and shrinks with depth.
    let frame = 0
    const curve = () => {
      frame = 0
      const half = el.clientWidth / 2
      const flat = half * FLAT_ZONE
      const mid = el.scrollLeft + half
      const base = (el.children[0] as HTMLElement).offsetLeft
      for (let i = 0; i < el.children.length; i++) {
        const slide = el.children[i] as HTMLElement
        const sliceW = slide.offsetWidth / STRIPS
        const left = slide.offsetLeft - base
        // Slides wholly inside the flat zone need no per-slice work.
        if (left - mid >= -flat && left + slide.offsetWidth - mid <= flat) {
          for (const slice of slide.children) (slice as HTMLElement).style.transform = ''
          continue
        }
        for (let j = 0; j < STRIPS; j++) {
          const slice = slide.children[j] as HTMLElement
          const x = left + (j + 0.5) * sliceW - mid
          const arc = Math.abs(x) - flat
          if (arc <= 0) {
            slice.style.transform = ''
            continue
          }
          const angle = Math.min(arc / RADIUS, MAX_ANGLE)
          const depth = RADIUS * (1 - Math.cos(angle)) // how far back it sits
          const k = PERSPECTIVE / (PERSPECTIVE + depth)
          const projected = Math.sign(x) * (flat + RADIUS * Math.sin(angle)) * k
          // Slightly over 1 so neighbouring slices overlap instead of showing seams.
          const sx = Math.cos(angle) * k * 1.04
          slice.style.transform = `translateX(${projected - x}px) scale(${sx}, ${k})`
        }
      }
    }
    const requestCurve = () => {
      if (!frame) frame = requestAnimationFrame(curve)
    }
    el.addEventListener('scroll', requestCurve, { passive: true })

    const jumpTo = (left: number) => {
      // Snapping would fight an instant jump, so it's off for that one frame.
      el.style.scrollSnapType = 'none'
      el.scrollLeft = left
      el.style.scrollSnapType = ''
      curve()
    }

    // Start on the first slide of the middle copy.
    jumpTo(copyWidth())

    // Set by the mouse-drag handlers below. Each scrollLeft write during a
    // drag fires its own scrollend, so looping waits until the drag lets go.
    let dragging = false

    const recentre = () => {
      if (dragging) return
      if (el.scrollLeft < copyWidth() - 1) jumpTo(el.scrollLeft + copyWidth())
      else if (el.scrollLeft >= 2 * copyWidth() - 1) jumpTo(el.scrollLeft - copyWidth())
    }

    // `scrollend` where the browser has it; otherwise wait for scrolling to pause.
    let timer: ReturnType<typeof setTimeout> | undefined
    const onScroll = () => {
      clearTimeout(timer)
      timer = setTimeout(recentre, 150)
    }
    const supportsScrollEnd = 'onscrollend' in window
    if (supportsScrollEnd) el.addEventListener('scrollend', recentre)
    else el.addEventListener('scroll', onScroll, { passive: true })

    // Keep the current slide in place if the box is resized.
    const observer = new ResizeObserver(() => {
      jumpTo(slideLeft(nearest(el.scrollLeft)))
    })
    observer.observe(el)

    // Click-and-drag for mice (touch and trackpads scroll natively).
    let startX = 0
    let startLeft = 0
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      dragging = true
      startX = e.clientX
      startLeft = el.scrollLeft
      el.style.scrollSnapType = 'none'
      el.setPointerCapture(e.pointerId)
      el.style.cursor = 'grabbing'
    }
    const onMove = (e: PointerEvent) => {
      if (dragging) el.scrollLeft = startLeft - (e.clientX - startX)
    }
    const onUp = (e: PointerEvent) => {
      if (!dragging) return
      dragging = false
      el.releasePointerCapture(e.pointerId)
      el.style.cursor = ''
      // Settle on whichever slide is nearest, then loop if needed.
      const moved = startX - e.clientX
      const base = nearest(startLeft)
      const target = Math.abs(moved) > el.clientWidth * 0.15 ? base + Math.sign(moved) : base
      el.scrollTo({ left: slideLeft(Math.min(Math.max(target, 0), 3 * n - 1)), behavior: 'smooth' })
      el.style.scrollSnapType = ''
    }
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)

    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('scroll', requestCurve)
      clearTimeout(timer)
      if (supportsScrollEnd) el.removeEventListener('scrollend', recentre)
      else el.removeEventListener('scroll', onScroll)
      observer.disconnect()
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
    }
  }, [n])

  const looped = [...slides, ...slides, ...slides]

  return (
    <div
      ref={ref}
      role="region"
      aria-label="Workshop photos"
      className="flex h-full w-full cursor-grab snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      style={{ gap: GAP }}
    >
      {looped.map((slide, i) => {
        const isCopy = i < n || i >= 2 * n
        const { width, height } = slide.src
        // Optimised URL for a ~600px-wide display (Next serves a 2x version).
        const url = getImageProps({ src: slide.src, alt: '', width: 600, height: Math.round((600 * height) / width) }).props.src
        return (
          <div
            key={i}
            role={isCopy ? undefined : 'img'}
            aria-label={isCopy ? undefined : slide.alt}
            aria-hidden={isCopy || undefined}
            className="relative h-full shrink-0 snap-start select-none"
            style={{ aspectRatio: `${width} / ${height}` }}
          >
            {Array.from({ length: STRIPS }, (_, j) => (
              <div
                key={j}
                className="absolute top-0 h-full"
                style={{
                  left: `${(j * 100) / STRIPS}%`,
                  width: `${100 / STRIPS}%`,
                  backgroundImage: `url(${url})`,
                  backgroundSize: `${STRIPS * 100}% 100%`,
                  backgroundPosition: `${(j * 100) / (STRIPS - 1)}% 0`,
                  // Round only the photo's outer corners, matching the visit button.
                  borderRadius: j === 0 ? '12px 0 0 12px' : j === STRIPS - 1 ? '0 12px 12px 0' : undefined,
                }}
              />
            ))}
          </div>
        )
      })}
    </div>
  )
}
