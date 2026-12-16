import type { Metadata } from 'next'
import PasswordField from './PasswordField'

// Shown in place of the admin (same URL) until the password cookie is set;
// proxy.ts does the swap. Just the word and a bare field under it.

export const metadata: Metadata = {
  title: 'Locations admin — Ronak Ramnani',
  robots: { index: false, follow: false },
}

export default function LocationsAdminLogin() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
      <p className="text-[17px] font-bold md:text-[19px]" style={{ fontFamily: 'var(--font-garamond)' }}>
        password
      </p>
      <PasswordField />
    </main>
  )
}
