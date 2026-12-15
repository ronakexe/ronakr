const BG = 'var(--bg)'

const SITE_HREF = 'https://daisy.ronakramnani.com'

// Box-with-arrow mark for links that leave the site — same as the
// Youth Stemline page's "visit" button.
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

export default function DaisyPage() {
  return (
    <main className="relative w-full" style={{ minHeight: '100vh', background: BG }}>
      <div className="relative mx-auto" style={{ maxWidth: 1512, minHeight: '100vh' }}>
        <div className="md:max-w-[587px]">
          <div className="flex items-center gap-3 px-5 md:px-10" style={{ paddingTop: '56px' }}>
            <h1
              className="text-[32px] md:text-[40px] leading-none"
              style={{ fontFamily: "'Redaction 20', var(--font-dm-sans), sans-serif", letterSpacing: '-0.02em', margin: 0 }}
            >
              Daisy
            </h1>
            <a
              href={SITE_HREF}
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
            The simplest &amp; best way to chat with LLM&apos;s locally.
          </p>
        </div>
      </div>
    </main>
  )
}
