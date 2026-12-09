const BG = 'var(--bg)'   // page background (no pattern on piece pages)

export default function MimeTimePage() {
  return (
    <main className="relative w-full" style={{ minHeight: '100vh', background: BG }}>
      <div className="relative mx-auto" style={{ maxWidth: 1512, minHeight: '100vh' }}>
        <h1
          className="text-[32px] md:text-[40px] leading-none px-5 pt-14 md:px-10"
          style={{ fontFamily: "'Redaction 20', var(--font-dm-sans), sans-serif", letterSpacing: '-0.02em', margin: 0 }}
        >
          Mime Time
        </h1>

        {/* Content — 4-column track system; the video spans multiple columns. */}
        <section
          className="relative grid grid-cols-1 md:grid-cols-4 md:items-center px-5 md:px-10"
          style={{ paddingTop: 64, paddingBottom: 64 }}
        >
          {/* Video — spans the first three columns */}
          <div className="md:col-span-3">
            <div className="mx-0" style={{ background: BG, padding: 5 }}>
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16 / 9',
                }}
              >
                <iframe
                  src="https://www.youtube.com/embed/UW_nHv4-igc"
                  title="Mime Time"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, display: 'block' }}
                />
              </div>
            </div>
          </div>

          {/* Synopsis — last column */}
          <div className="md:col-start-4 mt-12 md:mt-0 md:pl-3 md:pr-2">
            <p
              className="text-[18px]"
              style={{
                fontFamily: 'var(--font-garamond)',
                fontWeight: 400,
                lineHeight: 1.5,
                color: 'var(--text)',
              }}
            >
              A closeted mime watches a small mime troupe perform as musicians. She notices
              the audience mock and ignore the troupe, making her feel bad for wanting to be
              a part of them. Finally, she builds up the courage to ignore the audience and
              join the mimes.
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
