'use client'

import Image, { type StaticImageData } from 'next/image'
import { useEffect, useRef } from 'react'

export type Slide = { src: StaticImageData; alt: string }

const GAP = 8 // px between slides, so each one's rounded corners show while scrolling

// Near the left and right ends the photos bend away in 3D, as if the strip
// wraps around a cylinder. Flat while a photo's centre is within the middle
// FLAT_ZONE of the box, then turning up to MAX_TURN as it reaches the edge.
const FLAT_ZONE = 0.35 // fraction of the half-width that stays flat
const MAX_TURN = 55 // degrees
const PERSPECTIVE = 700 // px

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
    // Bend each slide by how far its centre sits from the box's centre.
    let frame = 0
    const curve = () => {
      frame = 0
      const half = el.clientWidth / 2
      const mid = el.scrollLeft + half
      for (let i = 0; i < el.children.length; i++) {
        const slide = el.children[i] as HTMLElement
        const d = (slide.offsetLeft - (el.children[0] as HTMLElement).offsetLeft + slide.offsetWidth / 2 - mid) / half
        const t = Math.min(Math.max((Math.abs(d) - FLAT_ZONE) / (1 - FLAT_ZONE), 0), 1)
        if (t === 0) {
          slide.style.transform = ''
          continue
        }
        // Pivot on the side facing the centre, so the outer side recedes.
        slide.style.transformOrigin = d > 0 ? 'left center' : 'right center'
        slide.style.transform = `perspective(${PERSPECTIVE}px) rotateY(${(d > 0 ? 1 : -1) * MAX_TURN * t}deg)`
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
        return (
          <div key={i} className="h-full shrink-0 snap-start" aria-hidden={isCopy || undefined}>
            <Image
              src={slide.src}
              alt={isCopy ? '' : slide.alt}
              sizes="400px"
              draggable={false}
              className="block h-full w-auto max-w-none select-none rounded-[12px]"
            />
          </div>
        )
      })}
    </div>
  )
}
