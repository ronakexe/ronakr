import type { Metadata } from 'next'
import { INPUT, INPUT_STYLE, MUTED, TEXT_BUTTON, UI } from '@/app/flashcards/_components/ui'

// Shown in place of the admin (same URL) until the password cookie is set;
// proxy.ts does the swap. The form posts to app/api/locations-admin/login.

export const metadata: Metadata = {
  title: 'Locations admin — Ronak Ramnani',
  robots: { index: false, follow: false },
}

export default async function LocationsAdminLogin({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const { error } = await searchParams

  return (
    <main className="px-5 pb-20 md:px-8 home:px-14">
      <h1 className="section-label mt-12 text-[13px] md:mt-16 md:text-[14px]">admin</h1>
      <form method="post" action="/api/locations-admin/login" className="mt-6 max-w-[360px]" style={UI}>
        <label className="section-label block text-[13px]" htmlFor="loc-password">
          Password
        </label>
        <input
          id="loc-password"
          name="password"
          type="password"
          autoFocus
          required
          autoComplete="current-password"
          className={`${INPUT} mt-2`}
          style={INPUT_STYLE}
        />
        <div className="mt-4 flex items-baseline gap-6">
          <button type="submit" className={TEXT_BUTTON}>
            Continue
          </button>
          {error && (
            <span className="text-[15px]" style={MUTED}>
              Wrong password
            </span>
          )}
        </div>
      </form>
    </main>
  )
}
