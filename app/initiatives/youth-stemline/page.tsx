'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import teamPhoto from '../youth stemline/people-newspapers-team.webp'

const BG = 'var(--bg)'

const COVERAGE = [
  {
    label: 'Preston Hollow Advocate',
    href: 'https://prestonhollow.advocatemag.com/2026/09/03/stemline-hockaday-students/',
  },
  {
    label: 'People Newspapers',
    href: 'https://www.peoplenewspapers.com/schools/2026/11/hockaday-greenhill-students-take-stem-from-classroom-to-community/',
  },
  {
    label: 'The Hockaday Fourcast',
    href: 'https://hockadayfourcast.org/26118/community/people/hidden-school-gems-the-publications-of-emporio-and-youth-stemline/',
  },
  {
    // Print-only article, so it gets its own page with the scan and transcript.
    label: 'The Greenhill Evergreen',
    href: '/initiatives/youth-stemline/evergreen',
    internal: true,
  },
]

// Box-with-arrow mark for links that leave the site — square corners and caps.
function ExternalIcon() {
  return (
    <svg
      aria-hidden="true"
      className="shrink-0 translate-y-[0.75px]"
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      strokeLinejoin="miter"
    >
      <path d="M10 4H4v16h16v-6" />
      <path d="M14 4h6v6" />
      {/* Flat end tucked under the arrowhead's mitred corner — a square cap
          here would poke out past the tip diagonally. */}
      <path d="M20 4l-9 9" strokeLinecap="butt" />
    </svg>
  )
}

// Mobile-only collapsible block: rows animate 0fr → 1fr so opening it pushes
// whatever follows down, while the content fades in. On desktop (md+) the
// overrides keep it permanently open.
function Reveal({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <div
      className={`grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-out md:visible md:grid-rows-[1fr] md:opacity-100 ${
        open ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
      }`}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  )
}

// 0 = only the headers, 1 = overview open, 2 = media coverage open.
type Stage = 0 | 1 | 2

// On mobile, a swipe (or wheel) moves between stages: down from the closed
// state opens the overview; once the overview has been read to the bottom,
// another swipe swaps it for the media coverage. Swiping back up at the top
// of the page steps back.
function useMobileStages() {
  const [stage, setStage] = useState<Stage>(0)
  const stageRef = useRef<Stage>(0)

  const jump = (next: Stage) => {
    stageRef.current = next
    setStage(next)
    if (next === 2) window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 767px)')
    let lockUntil = 0
    let lastScroll = 0

    const atTop = () => window.scrollY <= 1
    const atBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2

    const go = (next: Stage) => {
      const now = Date.now()
      if (now < lockUntil || next === stageRef.current) return
      lockUntil = now + 700
      jump(next)
    }

    const advance = (bottom: boolean) => {
      if (stageRef.current === 0) go(1)
      else if (stageRef.current === 1 && bottom) go(2)
    }
    const retreat = (top: boolean) => {
      if (!top) return
      if (stageRef.current === 2) go(1)
      else if (stageRef.current === 1) go(0)
    }

    // Edge state is read at the start of each swipe, so the swipe that scrolls
    // to the end of the overview doesn't also flip to the next stage.
    let startY = 0
    let startTop = true
    let startBottom = false
    let handled = false
    const onTouchStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY
      startTop = atTop()
      startBottom = atBottom()
      handled = false
    }
    const onTouchMove = (e: TouchEvent) => {
      if (handled || !mobile.matches) return
      const dy = startY - e.touches[0].clientY
      if (dy > 40) {
        handled = true
        advance(startBottom)
      } else if (dy < -40) {
        handled = true
        retreat(startTop)
      }
    }

    // Wheel only counts once the page has come to rest at an edge, so scroll
    // momentum that carries into the edge doesn't flip the stage by itself.
    const onScroll = () => {
      lastScroll = Date.now()
    }
    const onWheel = (e: WheelEvent) => {
      if (!mobile.matches || Date.now() - lastScroll < 250) return
      if (e.deltaY > 0) advance(atBottom())
      else if (e.deltaY < 0) retreat(atTop())
    }

    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('wheel', onWheel, { passive: true })
    return () => {
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('wheel', onWheel)
    }
  }, [])

  return [stage, jump] as const
}

// Section header that doubles as the mobile tap target for its section.
function SectionHeader({ open, onOpen, children }: { open: boolean; onOpen: () => void; children: React.ReactNode }) {
  return (
    <h2 className="text-[18px]" style={{ fontFamily: 'var(--font-garamond)', fontWeight: 700, color: 'var(--text)', margin: 0 }}>
      <button type="button" onClick={onOpen} aria-expanded={open} className="cursor-pointer text-left md:cursor-default">
        {children}
      </button>
    </h2>
  )
}

export default function YouthStemlinePage() {
  const [stage, jump] = useMobileStages()

  // The photo is sized to the coverage column's height (header + links), so
  // the two sit as one block. CSS can't derive the image's width from a
  // stretched height, so the column is measured instead.
  const coverageRef = useRef<HTMLDivElement>(null)
  const [coverageHeight, setCoverageHeight] = useState<number>()
  useEffect(() => {
    const el = coverageRef.current
    if (!el) return
    const observer = new ResizeObserver(() => setCoverageHeight(el.getBoundingClientRect().height))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <main className="relative w-full" style={{ minHeight: '100vh', background: BG }}>
      <div className="relative mx-auto" style={{ maxWidth: 1512, minHeight: '100vh' }}>
        <div className="md:grid md:grid-cols-2">
        {/* Title + tagline span the full width so the two sections below share a
            starting row. Text is capped at 1.5x the pieces-page synopsis width
            (338px * 1.5 = 507px, plus 40px side padding). */}
        <div className="md:col-span-2 md:max-w-[587px]">
          <div className="flex items-center gap-3 px-5 md:px-10" style={{ paddingTop: '56px' }}>
            <h1
              className="text-[32px] md:text-[40px] leading-none"
              style={{ fontFamily: "'Redaction 20', var(--font-dm-sans), sans-serif", letterSpacing: '-0.02em', margin: 0 }}
            >
              Youth Stemline
            </h1>
            <a
              href="https://youthstemline.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-baseline gap-1 rounded-[1px] text-[18px] leading-none px-1 pt-0.5 pb-1 no-underline bg-[var(--text)] text-[var(--bg)] hover:underline focus-visible:underline"
              style={{ fontFamily: 'var(--font-garamond)', fontWeight: 400 }}
            >
              visit
              <ExternalIcon />
            </a>
          </div>

          <p
            className="text-[18px] px-5 md:px-10"
            style={{
              fontFamily: 'var(--font-garamond)',
              fontWeight: 400,
              lineHeight: 1.5,
              color: 'var(--text)',
              margin: 0,
              paddingTop: '16px',
            }}
          >
            A youth-led STEM publication hosting workshops across the Dallas area.
          </p>
        </div>

        <div className="md:max-w-[587px]">

          <div className="px-5 md:px-10" style={{ paddingTop: '48px' }}>
            <SectionHeader open={stage === 1} onOpen={() => jump(1)}>
              About the project
            </SectionHeader>
          </div>

          <Reveal open={stage === 1}>

          <p
            className="text-[18px] px-5 md:px-10"
            style={{
              fontFamily: 'var(--font-garamond)',
              fontWeight: 400,
              lineHeight: 1.5,
              color: 'var(--text)',
              margin: 0,
              paddingTop: '16px',
            }}
          >
            As an online publication, we&apos;ve created a community of 40+ student writers
            sharing their passion for STEM with the world. The organization provides an outlet
            for students to express their interests without a high pressure structure or any
            deadlines. Moreover, for readers, we make STEM information accessible and engaging
            for teens. That same mission extends beyond the website and into our hands-on
            workshops.
          </p>

          <p
            className="text-[18px] px-5 md:px-10"
            style={{
              fontFamily: 'var(--font-garamond)',
              fontWeight: 400,
              lineHeight: 1.5,
              color: 'var(--text)',
              margin: 0,
              paddingTop: '12px',
            }}
          >
            TomorrowMakers is a program for kids where we explore STEM topics in an
            interactive environment, built around project-based learning and group discussions.
            At our core, we believe reading and writing are indispensable, so each lesson
            includes a Youth Stemline article, paired with a worksheet to test learning before
            and after. We&apos;ve run sessions with the Dallas Police Association and{' '}
            <a
              href="https://dallaslibrary.librarymarket.com/event/stem-fun-534355"
              target="_blank"
              rel="noopener noreferrer"
            >
              Preston Royal Branch Library
            </a>
            , with more planned at University Park Public Library and
            Farmers Branch Manske Library.
          </p>

          <p
            className="text-[18px] px-5 md:px-10"
            style={{
              fontFamily: 'var(--font-garamond)',
              fontWeight: 400,
              lineHeight: 1.5,
              color: 'var(--text)',
              margin: 0,
              paddingTop: '12px',
            }}
          >
            Together, we hope to use these initiatives to build curiosity in kids by making
            STEM pressure free and accessible.
          </p>
          </Reveal>
        </div>

        {/* Media coverage — top of the right half on desktop, after the overview on mobile */}
        <section className="px-5 md:px-10 pt-12 pb-16 md:flex md:items-start md:gap-10">
          <div ref={coverageRef} className="md:shrink-0">
          <SectionHeader open={stage === 2} onOpen={() => jump(2)}>
            Media coverage
          </SectionHeader>
          <Reveal open={stage === 2}>
          {/* Same row style as the Initiatives / Pieces lists on the home page */}
          <ul className="list-none" style={{ margin: 0, padding: 0, paddingTop: '16px', color: 'var(--text)' }}>
            {COVERAGE.map((item) => (
              <li key={item.href}>
                {'internal' in item ? (
                  <Link
                    href={item.href}
                    className="flex items-baseline gap-1 py-[3px] text-[17px] md:text-[19px] no-underline transition-opacity hover:opacity-60"
                    style={{ fontFamily: 'var(--font-garamond), serif', color: 'var(--text)' }}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-baseline gap-1 py-[3px] text-[17px] md:text-[19px] no-underline transition-opacity hover:opacity-60"
                    style={{ fontFamily: 'var(--font-garamond), serif', color: 'var(--text)' }}
                  >
                    {item.label}
                    <ExternalIcon />
                  </a>
                )}
              </li>
            ))}
          </ul>
          </Reveal>
          </div>

          {/* Wide screens only (lg+), as tall as the coverage column beside it */}
          <Image
            src={teamPhoto}
            alt="Ronak and three Youth Stemline teammates smiling in a library"
            sizes="400px"
            className="hidden w-auto lg:block"
            style={{ height: coverageHeight, visibility: coverageHeight ? 'visible' : 'hidden' }}
          />
        </section>
        </div>
      </div>
    </main>
  )
}
