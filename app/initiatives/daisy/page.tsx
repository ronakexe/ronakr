const BG = 'var(--bg)'

// TODO: point this at the real Daisy download once it's ready.
const DOWNLOAD_HREF = '#'

// Arrow dropping into a tray — same square caps and stroke as the
// external-link mark on the Youth Stemline page.
function DownloadIcon() {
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
      <path d="M4 15v5h16v-5" />
      {/* Flat end under the arrowhead's mitred tip, as in the external icon. */}
      <path d="M12 3v12" strokeLinecap="butt" />
      <path d="M7 10l5 5 5-5" />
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
              href={DOWNLOAD_HREF}
              download
              className="inline-flex items-baseline gap-1 rounded-[1px] text-[18px] leading-none px-1 pt-0.5 pb-1 no-underline bg-[var(--text)] text-[var(--bg)] hover:underline focus-visible:underline"
              style={{ fontFamily: 'var(--font-garamond)', fontWeight: 400 }}
            >
              download
              <DownloadIcon />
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
