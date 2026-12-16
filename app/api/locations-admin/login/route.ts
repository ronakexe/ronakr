import { NextResponse } from 'next/server'
import { ADMIN_COOKIE, ADMIN_COOKIE_MAX_AGE, isAdminPassword } from '@/lib/locationsAdminAuth'

// The admin's password field checks each keystroke here. Right password: set
// the cookie proxy.ts checks, and the page reloads into the admin.
export async function POST(req: Request) {
  const { password } = (await req.json().catch(() => ({}))) as { password?: unknown }
  if (typeof password !== 'string' || !(await isAdminPassword(password))) {
    // A plain "no", not a 401: partial passwords are expected while typing.
    return NextResponse.json({ ok: false })
  }

  const res = NextResponse.json({ ok: true })
  res.cookies.set(ADMIN_COOKIE, password, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: ADMIN_COOKIE_MAX_AGE,
  })
  return res
}
