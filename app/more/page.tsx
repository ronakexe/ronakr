import type { Metadata } from 'next'
import Link from 'next/link'
import Home from '@/app/page'
import LockScroll from './LockScroll'

export const metadata: Metadata = {
  title: 'Ronak Ramnani',
}

// Reached by the triple-tap-and-hold on the clover. Shows only the name and
// clover, in exactly the spots they sit on the home page: the home index is
// rendered invisibly underneath so the header is laid out against the same
// content height, and scrolling is locked so the empty space can't be explored.
export default function MorePage() {
  return (
    <>
      <LockScroll />
      <p
        className="fixed inset-0 flex items-center justify-center px-8 text-center text-[clamp(14px,4.5vw,18px)]"
        style={{ fontFamily: 'var(--font-garamond)', color: 'var(--text)', pointerEvents: 'none' }}
      >
        {/* "flashcards" is what's centred; the domain hangs off its left edge. */}
        <span className="relative" style={{ pointerEvents: 'auto' }}>
          <strong className="absolute right-full whitespace-nowrap" style={{ fontWeight: 700 }}>
            ronakramnani.com/
          </strong>
          <Link href="/flashcards" className="underline underline-offset-2" style={{ color: 'var(--text)' }}>
            flashcards
          </Link>
        </span>
      </p>
      <div className="invisible" aria-hidden inert>
        <Home />
      </div>
    </>
  )
}
