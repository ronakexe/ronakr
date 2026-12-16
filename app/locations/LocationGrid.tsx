'use client'

import { useEffect, useRef, useState } from 'react'
import PhotoCarousel from '@/app/initiatives/youth-stemline/PhotoCarousel'
import type { Location } from './locations'

// How a location's photos are shown. Set PHOTO_STYLE to switch:
//   'scaled'   — tilted, overlapping pair whose corners are scaled like the
//                Youth Stemline "visit" button: 1px on a 24px-tall button, so
//                1/24 of each photo's short side. (current)
//   'carousel' — the Youth Stemline photo strip (swipe/drag, loops,
//                auto-advances). Kept working in case we go back to it.
type PhotoStyle = 'scaled' | 'carousel'
const PHOTO_STYLE: PhotoStyle = 'scaled'

const BUTTON_RADIUS_RATIO = 1 / 24

export default function LocationGrid({ locations }: { locations: Location[] }) {
  return (
    <ul className="mt-12 grid grid-cols-1 gap-x-12 gap-y-16 md:mt-16 md:grid-cols-2 home:grid-cols-3">
      {locations.map((location) => (
        <li key={location.name}>
          <LocationCard location={location} photoStyle={PHOTO_STYLE} />
        </li>
      ))}
    </ul>
  )
}

// Each photo gets a region of the stack box (percentages) and keeps its own
// shape inside it — no cropping. A landscape shot fills the region's width, a
// portrait one its height. `align` pins the photo toward the region's outer
// edge so a pair overlaps in the middle. `r` is the resting tilt, `rh` the
// hover tilt (each photo leans a little further out, so the pair fans open).
type Slot = {
  left: string
  top: string
  width: string
  height: string
  align: 'flex-start' | 'center' | 'flex-end'
  r: string
  rh: string
}

const MAX_PHOTOS = 2

const LAYOUTS: Record<number, Slot[]> = {
  1: [{ left: '6%', top: '4%', width: '88%', height: '92%', align: 'center', r: '-6deg', rh: '-9deg' }],
  2: [
    { left: '0%', top: '12%', width: '64%', height: '80%', align: 'flex-start', r: '-9deg', rh: '-13deg' },
    { left: '36%', top: '2%', width: '64%', height: '80%', align: 'flex-end', r: '8deg', rh: '12deg' },
  ],
}

// A photo is a URL, a path in public/ (e.g. /locations/ranch-1.jpg), or a CSS
// gradient standing in for one. Remote photos go through Next's image
// optimizer (hosts allowed in next.config.ts), so a 4000px original arrives
// resized and the listing sites never see this site as the referrer.
function photoSrc(photo: string) {
  return photo.startsWith('http') ? `/_next/image?url=${encodeURIComponent(photo)}&w=1200&q=75` : photo
}

const isPlaceholder = (photo: string) => photo.includes('gradient(')

function LocationCard({ location, photoStyle }: { location: Location; photoStyle: PhotoStyle }) {
  const photos = location.photos.slice(0, MAX_PHOTOS)

  return (
    <article className="loc-card">
      <div className="relative w-full" style={{ aspectRatio: '3 / 2' }}>
        {photoStyle === 'carousel' ? (
          <CarouselPhotos location={location} photos={photos} />
        ) : (
          <StackedPhotos location={location} photos={photos} />
        )}
      </div>

      <h2
        className="mt-6 text-[17px] font-bold md:text-[19px]"
        style={{ fontFamily: 'var(--font-garamond), serif' }}
      >
        {location.name}
      </h2>
      <p className="mt-1 text-[17px]" style={{ opacity: 0.7 }}>
        {location.address}
      </p>
    </article>
  )
}

function CarouselPhotos({ location, photos }: { location: Location; photos: string[] }) {
  // Placeholder cards have no real images to scroll, so they show one block.
  if (photos.every(isPlaceholder)) {
    return (
      <div
        role="img"
        aria-label={`${location.name} photo`}
        className="h-full w-full rounded-[12px]"
        style={{ background: photos[0] }}
      />
    )
  }
  const slides = photos
    .filter((p) => !isPlaceholder(p))
    .map((p, i) => ({ src: photoSrc(p), alt: `${location.name} photo ${i + 1}` }))
  // One photo has nothing to scroll to (the loop would just show slivers of
  // itself either side), so it sits alone at the strip's height.
  if (slides.length === 1) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={slides[0].src} alt={slides[0].alt} className="block h-auto max-h-full w-auto max-w-full rounded-[12px]" />
      </div>
    )
  }
  return <PhotoCarousel label={`${location.name} photos`} slides={slides} />
}

function StackedPhotos({ location, photos }: { location: Location; photos: string[] }) {
  const slots = LAYOUTS[photos.length] ?? LAYOUTS[1]
  return (
    <>
      {photos.map((photo, i) => {
        const slot = slots[i]
        return (
          <div
            key={i}
            // The region is bigger than its photo, so only the photo itself
            // takes the pointer; hovering it lifts its region above the other.
            className="loc-photo-region pointer-events-none absolute flex items-center"
            style={{
              left: slot.left,
              top: slot.top,
              width: slot.width,
              height: slot.height,
              justifyContent: slot.align,
            }}
          >
            <StackPhoto
              photo={photo}
              alt={`${location.name} photo ${i + 1}`}
              tilt={slot.r}
              hoverTilt={slot.rh}
            />
          </div>
        )
      })}
    </>
  )
}

// Motion lives in locations.css (.loc-card / .loc-photo-region / .loc-photo).
function StackPhoto({
  photo,
  alt,
  tilt,
  hoverTilt,
}: {
  photo: string
  alt: string
  tilt: string
  hoverTilt: string
}) {
  const ref = useRef<HTMLElement>(null)
  const [radius, setRadius] = useState(0)

  // Corners track the photo's rendered size (layout size, so the hover zoom
  // doesn't change them).
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => setRadius(Math.min(el.offsetWidth, el.offsetHeight) * BUTTON_RADIUS_RATIO)
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const style = {
    borderRadius: radius,
    '--r': tilt,
    '--rh': hoverTilt,
  } as React.CSSProperties

  if (isPlaceholder(photo)) {
    return (
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        role="img"
        aria-label={alt}
        className="loc-photo pointer-events-auto block"
        style={{ ...style, height: '100%', aspectRatio: '4 / 3', maxWidth: '100%', background: photo }}
      />
    )
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref as React.RefObject<HTMLImageElement>}
      src={photoSrc(photo)}
      alt={alt}
      className="loc-photo pointer-events-auto block h-auto max-h-full w-auto max-w-full"
      style={style}
    />
  )
}
