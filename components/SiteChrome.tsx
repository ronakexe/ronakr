'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useSitePath } from '@/lib/useSitePath'
import CloverIcon from '@/components/CloverIcon'

// Secret gesture on the clover: tap, tap, then press and hold on the third
// tap to open /more (or /locations-admin from the locations pages).
const TAP_MAX_MS = 300 // longer than this and a press isn't a "tap"
const TAP_GAP_MS = 400 // max pause between one tap's release and the next press
const HOLD_MS = 600 // how long the third press must be held

function useTripleTapHold(onTrigger: () => void) {
  const taps = useRef(0)
  const lastUp = useRef(0)
  const downAt = useRef(0)
  const holdTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  function onPointerDown() {
    const now = performance.now()
    if (now - lastUp.current > TAP_GAP_MS) taps.current = 0
    downAt.current = now
    if (taps.current === 2) {
      holdTimer.current = setTimeout(() => {
        taps.current = 0
        onTrigger()
      }, HOLD_MS)
    }
  }

  function onPointerEnd() {
    clearTimeout(holdTimer.current)
    const now = performance.now()
    const wasTap = now - downAt.current < TAP_MAX_MS
    taps.current = wasTap && taps.current < 2 ? taps.current + 1 : 0
    lastUp.current = now
  }

  return {
    onPointerDown,
    onPointerUp: onPointerEnd,
    onPointerCancel: onPointerEnd,
    onPointerLeave: () => clearTimeout(holdTimer.current),
    // Keep a long press from opening the iOS callout / context menu.
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  }
}

const LABELS = ['initiatives', 'pieces'] as const

// Rendered once in the root layout and never unmounted — PageShell's
// padding-top (not this component's own) moves the whole block between a
// vertically-centered (home) and top-docked (everywhere else) position via
// a plain CSS transition, so it stays put across navigation.
export default function SiteChrome() {
  const pathname = useSitePath()
  const router = useRouter()
  // The film-locations site (locations.ronakramnani.com, see proxy.ts) and its
  // admin carry their own title in the name's spot, linking back to the
  // locations index, and the clover gesture there opens the admin instead of
  // /more. On the subdomain, proxy.ts turns these links into "/" and "/admin".
  const isLocations =
    pathname === '/locations' || pathname.startsWith('/locations/') || pathname === '/locations-admin'
  const cloverGesture = useTripleTapHold(() => router.push(isLocations ? '/locations-admin' : '/more'))
  // /more shows only the name and clover, in exactly their home-page spots.
  const isMore = pathname === '/more'
  // Section labels only belong on the home index. Elsewhere they're hidden
  // but keep their space, so the header block doesn't jump on navigation.
  const hideLabels = pathname !== '/'
  // The home page keeps its wider mobile gutter; entry pages sit tighter so
  // the header lines up with their body text.
  const sidePadding = pathname === '/' || isMore ? 'px-8' : 'px-5 md:px-8'

  return (
    <header className={`${sidePadding} home:px-14`}>
      <div className="flex items-center justify-between gap-8">
        <Link
          href={isLocations ? '/locations' : '/'}
          className="text-[32px] leading-none md:text-[44px]"
          style={{ fontFamily: "'Redaction 50', serif", color: 'var(--name)' }}
        >
          {isLocations ? 'Locations' : 'Ronak Ramnani'}
        </Link>
        <span
          {...cloverGesture}
          className="shrink-0 select-none"
          style={{ touchAction: 'manipulation', WebkitTouchCallout: 'none' }}
        >
          <CloverIcon width={44} height={42} className="block" />
        </span>
      </div>

      {/* Switches at the custom `home` breakpoint alongside the grid on the
          home page — see app/page.tsx for why it isn't `md`. */}
      <nav
        className={`mt-4 hidden grid-cols-3 gap-x-12 home:grid ${hideLabels ? 'invisible' : ''}`}
        aria-hidden={hideLabels || undefined}
      >
        {LABELS.map((label) => (
          <Link
            key={label}
            href="/"
            className="section-label text-[13px] transition-opacity hover:opacity-60 md:text-[14px]"
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
