import Link from 'next/link'
import teamPhoto from '../youth stemline/people-newspapers-team.webp'
import sketchLesson from '../youth stemline/workshops/sketch-lesson.jpg'
import cloudInAJar from '../youth stemline/workshops/cloud-in-a-jar.jpg'
import worksheetHelp from '../youth stemline/workshops/worksheet-help.jpg'
import airplanesReading from '../youth stemline/workshops/airplanes-reading.jpg'
import PhotoCarousel, { type Slide } from './PhotoCarousel'
import CollapsibleSection from './CollapsibleSection'

const BG = 'var(--bg)'

const PHOTOS: Slide[] = [
  { src: teamPhoto, alt: 'Ronak and three Youth Stemline teammates smiling in a library' },
  { src: sketchLesson, alt: 'Ronak leading a TomorrowMakers lesson on sketching a prototype, with kids around a table' },
  { src: cloudInAJar, alt: 'Ronak helping kids with a cloud-in-a-jar experiment' },
  { src: worksheetHelp, alt: 'Ronak going over a worksheet with two kids' },
  { src: airplanesReading, alt: 'Ronak reading an article about how airplanes fly with a student' },
]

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

export default function YouthStemlinePage() {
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
          <CollapsibleSection
            title="About the project"
            headerClassName="px-5 md:px-10"
            headerStyle={{ paddingTop: '48px' }}
          >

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
          </CollapsibleSection>
        </div>

        {/* Media coverage — top of the right half on desktop, after the overview on mobile */}
        <section className="px-5 md:px-10 pt-12 pb-16">
          <CollapsibleSection title="Media coverage">
          {/* Same row style as the Initiatives / Pieces lists on the home page.
              On wide screens (lg+) the links fill two columns of two, top to bottom. */}
          <ul className="list-none lg:grid lg:grid-flow-col lg:grid-rows-2 lg:justify-start lg:gap-x-11" style={{ margin: 0, padding: 0, paddingTop: '16px', color: 'var(--text)' }}>
            {COVERAGE.map((item) => (
              <li key={item.href}>
                {'internal' in item ? (
                  <Link
                    href={item.href}
                    className="flex items-baseline gap-1 whitespace-nowrap py-[3px] text-[17px] md:text-[19px] no-underline transition-opacity hover:opacity-60"
                    style={{ fontFamily: 'var(--font-garamond), serif', color: 'var(--text)' }}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-baseline gap-1 whitespace-nowrap py-[3px] text-[17px] md:text-[19px] no-underline transition-opacity hover:opacity-60"
                    style={{ fontFamily: 'var(--font-garamond), serif', color: 'var(--text)' }}
                  >
                    {item.label}
                    <ExternalIcon />
                  </a>
                )}
              </li>
            ))}
          </ul>
          {/* Mobile and tablet: the same carousel, under the links. */}
          <div className="mt-6 aspect-[45/29] w-full md:hidden">
            <PhotoCarousel slides={PHOTOS} />
          </div>

          {/* Desktop only: looping photo carousel in a fixed box under the links. */}
          <div className="mt-10 hidden aspect-[45/29] w-full max-w-[450px] md:block">
            <PhotoCarousel slides={PHOTOS} />
          </div>
          </CollapsibleSection>
        </section>
        </div>
      </div>
    </main>
  )
}
