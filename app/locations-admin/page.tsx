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

// Thumbnails are as tall as the row's text (1em), with the same button-scaled
// corners as the public cards: 1/24 of the short side.
const THUMB_HEIGHT = '1em'
const THUMB_RADIUS = 'calc(1em / 24)'
// Every cell uses the site's regular list text size.
// px-3 keeps text off the edge of the striped rows; the table's -mx-3 pulls
// it back so the text still lines up with the heading above.
const CELL = 'px-3 py-1.5 text-[17px] whitespace-nowrap md:text-[19px]'

export default function LocationsAdminPage() {
  return (
    <main className="px-5 pb-20 md:px-8 home:px-14">
      <h1 className="section-label mt-12 text-[13px] md:mt-16 md:text-[14px]">admin</h1>
      <p className="mt-2 max-w-[560px] text-[17px]" style={{ opacity: 0.6 }}>
        Read-only for now. Locations live in <code className="text-[15px]">app/locations/locations.ts</code>;
        adding and editing them from here isn&rsquo;t hooked up yet.
      </p>

      {/* Laid out like a sheet: a header row and one row per location, in
          columns. Scrolls sideways on narrow screens rather than wrapping. */}
      <div className="-mx-3 mt-10 overflow-x-auto">
        {/* border-separate (spacing 0): collapsed tables ignore rounded corners on cells. */}
        <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left">
          <thead>
            <tr>
              {['Name', 'Address', 'Photos'].map((col) => (
                <th key={col} className="section-label px-3 pb-3 text-[13px] font-bold md:text-[14px]">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {locations.map((location) => (
              <tr
                key={location.name}
                // Every other row a little darker than the page, with rounded
                // ends. The shade goes on the cells, which can be rounded.
                className="align-middle even:[&>td]:bg-[color-mix(in_srgb,var(--bg),black_22%)] [&>td:first-child]:rounded-l-[10px] [&>td:last-child]:rounded-r-[10px]"
              >
                <td className={CELL}>{location.name}</td>
                <td className={CELL}>
                  {location.address}
                </td>
                <td className={CELL}>
                  <div className="flex items-center gap-2">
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
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
