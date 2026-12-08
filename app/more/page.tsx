import type { Metadata } from 'next'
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
      <div className="invisible" aria-hidden inert>
        <Home />
      </div>
    </>
  )
}
