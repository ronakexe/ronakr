import type { Metadata } from 'next'
import { locations } from '@/app/locations/locations'

// Placeholder admin for the film-locations draft. Reached by the clover's
// tap-tap-hold on /locations (see components/SiteChrome.tsx). Read-only for
// now: it lists what's in app/locations/locations.ts; nothing here edits it.

export const metadata: Metadata = {
  title: 'Locations admin — Ronak Ramnani',
  robots: { index: false, follow: false },
}

function photoSrc(photo: string) {
  return photo.startsWith('http') ? `/_next/image?url=${encodeURIComponent(photo)}&w=256&q=75` : photo
}

// Thumbnails use the same button-scaled corners as the public cards: 1/24 of
// the short side, so 2px on these 48px-tall thumbs.
const THUMB_HEIGHT = 48
const THUMB_RADIUS = THUMB_HEIGHT / 24

export default function LocationsAdminPage() {
  return (
    <main className="px-5 pb-20 md:px-8 home:px-14">
      <h1 className="section-label mt-12 text-[13px] md:mt-16 md:text-[14px]">admin</h1>
      <p className="mt-2 max-w-[560px] text-[17px]" style={{ opacity: 0.6 }}>
        Read-only for now. Locations live in <code className="text-[15px]">app/locations/locations.ts</code>;
        adding and editing them from here isn&rsquo;t hooked up yet.
      </p>

      <ul className="mt-10 max-w-[760px]" style={{ borderTop: '0.5px solid var(--text)' }}>
        {locations.map((location) => (
          <li
            key={location.name}
            className="flex items-center justify-between gap-6 py-4"
            style={{ borderBottom: '0.5px solid var(--text)' }}
          >
            <div className="min-w-0">
              <span className="block text-[17px] font-bold md:text-[19px]">{location.name}</span>
              <span className="block text-[15px]" style={{ opacity: 0.6 }}>
                {location.address}
              </span>
              <span className="block text-[13px] italic" style={{ opacity: 0.45 }}>
                {location.photos.length} {location.photos.length === 1 ? 'photo' : 'photos'}
              </span>
            </div>
            <div className="flex shrink-0 gap-2">
              {location.photos.map((photo, i) =>
                photo.includes('gradient(') ? (
                  <div
                    key={i}
                    style={{ height: THUMB_HEIGHT, aspectRatio: '4 / 3', borderRadius: THUMB_RADIUS, background: photo }}
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={i}
                    src={photoSrc(photo)}
                    alt={`${location.name} photo ${i + 1}`}
                    className="block w-auto"
                    style={{ height: THUMB_HEIGHT, borderRadius: THUMB_RADIUS }}
                  />
                ),
              )}
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}
