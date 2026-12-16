'use client'

import { usePathname, useSelectedLayoutSegment } from 'next/navigation'

// On locations.ronakramnani.com, proxy.ts serves /locations at "/" and
// /locations-admin at "/admin", so the browser's pathname isn't the page's.
// This returns the app path either way, so the header and transitions treat
// the subdomain's "/" as the locations page rather than the home page. It
// goes by the matched route segment, which the server and the browser agree
// on (the pathname alone differs between them under a rewrite). Call it only
// from components rendered by the root layout.
const REWRITTEN_SEGMENTS = new Set(['locations', 'locations-admin'])

export function useSitePath() {
  const pathname = usePathname()
  const segment = useSelectedLayoutSegment()
  if (segment && REWRITTEN_SEGMENTS.has(segment) && !pathname.startsWith(`/${segment}`)) {
    return `/${segment}`
  }
  return pathname
}
