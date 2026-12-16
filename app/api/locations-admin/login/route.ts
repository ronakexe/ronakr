import { NextResponse } from 'next/server'
import { ADMIN_COOKIE, ADMIN_COOKIE_MAX_AGE, isAdminPassword } from '@/lib/locationsAdminAuth'

// The admin's password form posts here. Right password: set the cookie
// proxy.ts checks and go back to the admin. Wrong: back to the form with an error.
export async function POST(req: Request) {
  const form = await req.formData()
  const password = form.get('password')
  const ok = typeof password === 'string' && (await isAdminPassword(password))

  // On the subdomain the admin lives at /admin; elsewhere (locally) at /locations-admin.
  const host = req.headers.get('host') ?? ''
  const adminPath = host.startsWith('locations.') ? '/admin' : '/locations-admin'
  // A bare path, so the browser stays on whichever host it posted from.
  const res = new NextResponse(null, {
    status: 303,
    headers: { Location: ok ? adminPath : `${adminPath}?error=1` },
  })

  if (ok) {
    res.cookies.set(ADMIN_COOKIE, password, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: ADMIN_COOKIE_MAX_AGE,
    })
  }
  return res
}
