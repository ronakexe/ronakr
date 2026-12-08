'use client'

import Image, { type StaticImageData } from 'next/image'
import { useEffect, useRef } from 'react'

export type Slide = { src: StaticImageData; alt: string }

const GAP = 8 // px between slides, so each one's rounded corners show while scrolling

// Horizontally scrollable strip that loops forever. The slides are rendered
// three times over; whenever scrolling settles in the first or last copy, the
// scroll position jumps by one copy's width to the matching slide in the
// middle copy. That jump lands on an identical picture, so it can't be seen.
// Mouse users can also drag it, since a plain wheel only scrolls vertically.
export default function PhotoCarousel({ slides }: { slides: Slide[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const n = slides.length

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const step = () => el.clientWidth + GAP
    const jumpTo = (left: number) => {
      // Snapping would fight an instant jump, so it's off for that one frame.
      el.style.scrollSnapType = 'none'
      el.scrollLeft = left
      el.style.scrollSnapType = ''
    }

    // Start on the first slide of the middle copy.
    jumpTo(n * step())

    // Set by the mouse-drag handlers below. Each scrollLeft write during a
    // drag fires its own scrollend, so looping waits until the drag lets go.
    let dragging = false

    const recentre = () => {
      if (dragging) return
      const i = Math.round(el.scrollLeft / step())
      if (i < n) jumpTo((i + n) * step())
      else if (i >= 2 * n) jumpTo((i - n) * step())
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
      const i = Math.round(el.scrollLeft / step())
      jumpTo(i * step())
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
      const base = Math.round(startLeft / step())
      const target = Math.abs(moved) > el.clientWidth * 0.15 ? base + Math.sign(moved) : base
      el.scrollTo({ left: target * step(), behavior: 'smooth' })
      el.style.scrollSnapType = ''
    }
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)

    return () => {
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
          <div key={i} className="relative h-full w-full shrink-0 snap-start" aria-hidden={isCopy || undefined}>
            <Image
              src={slide.src}
              alt={isCopy ? '' : slide.alt}
              fill
              sizes="450px"
              draggable={false}
              className="select-none rounded-[12px] object-cover"
            />
          </div>
        )
      })}
    </div>
  )
}
