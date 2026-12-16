'use client'

import Image, { type StaticImageData } from 'next/image'
import { useEffect, useRef } from 'react'

// `src` is a bundled image, or a URL/path string (used by the /locations draft).
export type Slide = { src: StaticImageData | string; alt: string }

const GAP = 8 // px between slides
const AUTO_ADVANCE_MS = 5_000 // moves on to the next photo this often, until the visitor takes over

// Horizontally scrollable strip that loops forever. Photos keep their own
// proportions at the strip's full height, so the next one may peek in beside
// the current one. The slides are rendered three times over; whenever
// scrolling settles in the first or last copy, the scroll position jumps by
// one copy's width to the same spot in the middle copy. That jump lands on an
// identical picture, so it can't be seen. Mouse users can also drag it, since
// a plain wheel only scrolls vertically.
export default function PhotoCarousel({
  slides,
  label = 'Workshop photos',
}: {
  slides: Slide[]
  label?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const n = slides.length

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const slideLeft = (i: number) =>
      (el.children[i] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft
    const copyWidth = () => slideLeft(n)
    // The scroll position that puts slide i in the middle of the box.
    const slidePos = (i: number) =>
      slideLeft(i) + (el.children[i] as HTMLElement).offsetWidth / 2 - el.clientWidth / 2
    const nearest = (left: number) => {
      let best = 0
      for (let i = 1; i < 3 * n; i++) {
        if (Math.abs(slidePos(i) - left) < Math.abs(slidePos(best) - left)) best = i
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
    jumpTo(slidePos(n))

    // Set by the mouse-drag handlers below. Each scrollLeft write during a
    // drag fires its own scrollend, so looping waits until the drag lets go.
    let dragging = false

    const recentre = () => {
      if (dragging) return
      const i = nearest(el.scrollLeft)
      if (i < n) jumpTo(el.scrollLeft + copyWidth())
      else if (i >= 2 * n) jumpTo(el.scrollLeft - copyWidth())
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

    // Keep the current slide in place if the box is resized. This also runs
    // when a carousel that started out hidden (zero width) first appears, so
    // it gets moved into the middle copy and can scroll either way.
    const observer = new ResizeObserver(() => {
      jumpTo(slidePos(nearest(el.scrollLeft)))
      recentre()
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
      el.scrollTo({ left: slidePos(Math.min(Math.max(target, 0), 3 * n - 1)), behavior: 'smooth' })
      el.style.scrollSnapType = ''
    }
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)

    // Auto-advance one photo every AUTO_ADVANCE_MS, until the visitor scrolls
    // the strip themselves: after that it never moves on its own again. Only
    // sideways input counts, so scrolling the page past it doesn't stop it.
    // A hidden tab skips its turn. Looping past the last photo is handled by
    // recentre, the same as a manual scroll.
    let autoTimer: ReturnType<typeof setTimeout> | undefined
    let autoStopped = false
    const advance = () => {
      if (autoStopped) return
      if (!dragging && !document.hidden) {
        const next = Math.min(nearest(el.scrollLeft) + 1, 3 * n - 1)
        el.scrollTo({ left: slidePos(next), behavior: 'smooth' })
      }
      autoTimer = setTimeout(advance, AUTO_ADVANCE_MS)
    }
    autoTimer = setTimeout(advance, AUTO_ADVANCE_MS)
    const stopAuto = () => {
      autoStopped = true
      clearTimeout(autoTimer)
    }
    const onMouseDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button === 0) stopAuto()
    }
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || (e.shiftKey && e.deltaY !== 0)) stopAuto()
    }
    let touchX = 0
    let touchY = 0
    const onTouchStart = (e: TouchEvent) => {
      touchX = e.touches[0].clientX
      touchY = e.touches[0].clientY
    }
    const onTouchMove = (e: TouchEvent) => {
      const dx = Math.abs(e.touches[0].clientX - touchX)
      const dy = Math.abs(e.touches[0].clientY - touchY)
      if (dx > 8 && dx > dy) stopAuto()
    }
    el.addEventListener('pointerdown', onMouseDown)
    el.addEventListener('wheel', onWheel, { passive: true })
    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('touchmove', onTouchMove, { passive: true })

    return () => {
      clearTimeout(autoTimer)
      el.removeEventListener('pointerdown', onMouseDown)
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchmove', onTouchMove)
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
      aria-label={label}
      className="flex h-full w-full cursor-grab rounded-[12px] snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      style={{ gap: GAP }}
    >
      {looped.map((slide, i) => {
        const isCopy = i < n || i >= 2 * n
        return (
          <div key={i} className="h-full shrink-0 snap-center" aria-hidden={isCopy || undefined}>
            {typeof slide.src === 'string' ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={slide.src}
                alt={isCopy ? '' : slide.alt}
                draggable={false}
                className="block h-full w-auto max-w-none select-none"
              />
            ) : (
              <Image
                src={slide.src}
                alt={isCopy ? '' : slide.alt}
                sizes="400px"
                draggable={false}
                className="block h-full w-auto max-w-none select-none"
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
