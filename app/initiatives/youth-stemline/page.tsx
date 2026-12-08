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
]

// Box-with-arrow mark for links that leave the site.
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
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
      <path d="M14 4h6v6" />
      <path d="M20 4l-9 9" />
    </svg>
  )
}

export default function YouthStemlinePage() {
  return (
    <main className="relative w-full" style={{ minHeight: '100vh', background: BG }}>
      <div className="relative mx-auto" style={{ maxWidth: 1512, minHeight: '100vh' }}>
        <div className="md:grid md:grid-cols-2">
        {/* Text column — capped at 1.5x the pieces-page synopsis width (338px * 1.5 = 507px, plus 40px side padding) */}
        <div className="md:max-w-[587px]">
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

          <h2
            className="text-[18px] px-5 md:px-10"
            style={{ fontFamily: 'var(--font-garamond)', fontWeight: 700, color: 'var(--text)', margin: 0, paddingTop: '48px' }}
          >
            About the project
          </h2>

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
        </div>

        {/* Coverage — top of the right half on desktop, after the overview on mobile */}
        <section className="px-5 md:px-10 pt-12 md:pt-[56px] pb-16">
          <h2
            className="text-[18px]"
            style={{ fontFamily: 'var(--font-garamond)', fontWeight: 700, color: 'var(--text)', margin: 0 }}
          >
            Coverage
          </h2>
          {/* Same row style as the Initiatives / Pieces lists on the home page */}
          <ul className="list-none" style={{ margin: 0, padding: 0, paddingTop: '16px', color: 'var(--text)' }}>
            {COVERAGE.map((item) => (
              <li key={item.href}>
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
              </li>
            ))}
          </ul>
        </section>
        </div>
      </div>
    </main>
  )
}
