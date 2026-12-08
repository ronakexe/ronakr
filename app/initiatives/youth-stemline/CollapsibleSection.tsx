'use client'

import { useId, useState, type CSSProperties, type ReactNode } from 'react'

// A section whose header collapses and expands it on mobile. Starts open.
// The icon at the far right shows what a tap will do: chevrons pointing in
// while open (collapse), pointing out while collapsed (expand). On desktop
// (md+) the icon is hidden, the header isn't tappable and the content always
// shows.
export default function CollapsibleSection({
  title,
  headerClassName,
  headerStyle,
  children,
}: {
  title: string
  headerClassName?: string
  headerStyle?: CSSProperties
  children: ReactNode
}) {
  const [open, setOpen] = useState(true)
  const contentId = useId()

  return (
    <>
      <div className={headerClassName} style={headerStyle}>
        <h2
          className="text-[18px]"
          style={{ fontFamily: 'var(--font-garamond)', fontWeight: 700, color: 'var(--text)', margin: 0 }}
        >
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls={contentId}
            className="flex w-full cursor-pointer items-center justify-between text-left md:pointer-events-none md:cursor-default"
          >
            {title}
            <ChevronsIcon open={open} />
          </button>
        </h2>
      </div>
      <div id={contentId} className={open ? undefined : 'hidden md:block'}>
        {children}
      </div>
    </>
  )
}

function ChevronsIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="shrink-0 md:hidden"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {open ? (
        <>
          <path d="M7 4l5 5 5-5" />
          <path d="M7 20l5-5 5 5" />
        </>
      ) : (
        <>
          <path d="M7 9l5-5 5 5" />
          <path d="M7 15l5 5 5-5" />
        </>
      )}
    </svg>
  )
}
