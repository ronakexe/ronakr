'use client'

import Image, { type StaticImageData } from 'next/image'
import { useEffect, useRef } from 'react'

export type Slide = { src: StaticImageData; alt: string }

const GAP = 8 // px between slides
const AUTO_ADVANCE_MS = 10_000 // moves on to the next photo after this long untouched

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
    const jumpTo = (left: number) => {
      // Snapping would fight an instant jump, so it's off for that one frame.
      el.style.scrollSnapType = 'none'
      el.scrollLeft = left
      el.style.scrollSnapType = ''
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

    // Auto-advance one photo every AUTO_ADVANCE_MS. Any touch, drag or wheel
    // on the strip restarts the countdown, so it never moves out from under
    // someone browsing it. A hidden tab skips its turn. Looping past the last
    // photo is handled by recentre, the same as a manual scroll.
    let autoTimer: ReturnType<typeof setTimeout> | undefined
    const scheduleAdvance = () => {
      clearTimeout(autoTimer)
      autoTimer = setTimeout(advance, AUTO_ADVANCE_MS)
    }
    const advance = () => {
      if (!dragging && !document.hidden) {
        const next = Math.min(nearest(el.scrollLeft) + 1, 3 * n - 1)
        el.scrollTo({ left: slideLeft(next), behavior: 'smooth' })
      }
      scheduleAdvance()
    }
    scheduleAdvance()
    el.addEventListener('pointerdown', scheduleAdvance)
    el.addEventListener('touchstart', scheduleAdvance, { passive: true })
    el.addEventListener('wheel', scheduleAdvance, { passive: true })

    return () => {
      clearTimeout(autoTimer)
      el.removeEventListener('pointerdown', scheduleAdvance)
      el.removeEventListener('touchstart', scheduleAdvance)
      el.removeEventListener('wheel', scheduleAdvance)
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
      className="flex h-full w-full cursor-grab rounded-[12px] snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
              className="block h-full w-auto max-w-none select-none"
            />
          </div>
        )
      })}
    </div>
  )
}
