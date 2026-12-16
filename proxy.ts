import { NextResponse, type NextRequest } from 'next/server'
import { ADMIN_COOKIE, isAdminPassword } from '@/lib/locationsAdminAuth'

// locations.ronakramnani.com is served by this same app:
//   locations.ronakramnani.com/       → app/locations
//   locations.ronakramnani.com/admin  → app/locations-admin
// Locally the same works at locations.localhost:<port>.
// The admin is password-gated: without the cookie the password form is shown
// at the same URL (see lib/locationsAdminAuth.ts).
const SUBDOMAIN = 'locations.'
const SUBDOMAIN_PATHS: Record<string, string> = { '/': '/locations', '/admin': '/locations-admin' }
const MAIN_HOSTS = new Set(['ronakramnani.com', 'www.ronakramnani.com'])

export async function proxy(request: NextRequest) {
  const host = request.headers.get('host') ?? ''
  const { pathname } = request.nextUrl

  // The app path this request is for, then swapped for the password form if
  // it's the admin and the visitor hasn't signed in.
  async function serve(internal: string) {
    if (internal === '/locations-admin' && !(await isAdminPassword(request.cookies.get(ADMIN_COOKIE)?.value))) {
      internal = '/locations-admin/login'
    }
    if (internal === pathname) return NextResponse.next()
    const url = request.nextUrl.clone()
    url.pathname = internal
    return NextResponse.rewrite(url)
  }

  if (host.startsWith(SUBDOMAIN)) {
    const internal = SUBDOMAIN_PATHS[pathname]
    if (internal) return serve(internal)
    // The internal paths (the header and clover link to them) get the short URLs.
    const short = Object.keys(SUBDOMAIN_PATHS).find((p) => SUBDOMAIN_PATHS[p] === pathname)
    if (short) {
      const url = request.nextUrl.clone()
      url.pathname = short
      return NextResponse.redirect(url)
    }
    // Every other page belongs to the main site. (Locally this one loops: the
    // dev server counts localhost:<port> as its own origin and trims the
    // redirect to a bare path. It works on the real domains.)
    const { protocol, search } = request.nextUrl
    return NextResponse.redirect(`${protocol}//${host.slice(SUBDOMAIN.length)}${pathname}${search}`)
  }

  // On the main domain, send the locations pages to the subdomain.
  if (MAIN_HOSTS.has(host)) {
    const short = Object.keys(SUBDOMAIN_PATHS).find((p) => SUBDOMAIN_PATHS[p] === pathname)
    if (short) return NextResponse.redirect(`https://locations.ronakramnani.com${short}`)
  }

  return serve(pathname)
}

export const config = {
  // Pages only: skip Next's own files, API routes and anything with an extension.
  matcher: ['/((?!_next/|api/|.*\\..*).*)'],
}
