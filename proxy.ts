import { NextResponse, type NextRequest } from 'next/server'

// locations.ronakramnani.com is served by this same app:
//   locations.ronakramnani.com/       → app/locations
//   locations.ronakramnani.com/admin  → app/locations-admin
// Locally the same works at locations.localhost:<port>.
const SUBDOMAIN = 'locations.'
const SUBDOMAIN_PATHS: Record<string, string> = { '/': '/locations', '/admin': '/locations-admin' }
const MAIN_HOSTS = new Set(['ronakramnani.com', 'www.ronakramnani.com'])

export function proxy(request: NextRequest) {
  const host = request.headers.get('host') ?? ''
  const { pathname } = request.nextUrl

  if (host.startsWith(SUBDOMAIN)) {
    const internal = SUBDOMAIN_PATHS[pathname]
    if (internal) {
      const url = request.nextUrl.clone()
      url.pathname = internal
      return NextResponse.rewrite(url)
    }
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

  return NextResponse.next()
}

export const config = {
  // Pages only: skip Next's own files, API routes and anything with an extension.
  matcher: ['/((?!_next/|api/|.*\\..*).*)'],
}
