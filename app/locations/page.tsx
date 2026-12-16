import type { Metadata } from 'next'
import { locations } from './locations'
import LocationGrid from './LocationGrid'
import './locations.css'

// Draft of the film-locations site (destined for locations.ronakramnani.com).
// For now it lives at /locations under the shared SiteChrome header, which
// already gives the wireframe's name-left / clover-right top bar.

export const metadata: Metadata = {
  title: 'Locations — Ronak Ramnani',
  description: 'Film locations scouted by Ronak Ramnani',
  // Draft — keep it out of search until it moves to its own domain.
  robots: { index: false, follow: false },
}

export default function LocationsPage() {
  return (
    <main className="px-5 pb-20 md:px-8 home:px-14">
      <LocationGrid locations={locations} />
    </main>
  )
}
