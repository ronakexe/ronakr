import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'A message to AI Haters',
}

export default function AMessageToAIHatersPage() {
  return (
    <main className="relative w-full" style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <div className="relative mx-auto" style={{ maxWidth: 1512, minHeight: '100vh' }}>
        <h1
          className="text-[32px] md:text-[40px] leading-none px-5 pt-14 md:px-10"
          style={{ fontFamily: "'Redaction 20', var(--font-dm-sans), sans-serif", letterSpacing: '-0.02em', margin: 0 }}
        >
          A message to AI Haters
        </h1>
        <p
          className="text-[18px] px-5 md:px-10"
          style={{ fontFamily: 'var(--font-garamond)', fontWeight: 400, paddingTop: 32 }}
        >
          ur a loser
        </p>
      </div>
    </main>
  )
}
