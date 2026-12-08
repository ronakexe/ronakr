'use client'

import { useEffect } from 'react'

export default function LockScroll() {
  useEffect(() => {
    const root = document.documentElement
    const prev = root.style.overflow
    root.style.overflow = 'hidden'
    window.scrollTo(0, 0)
    return () => {
      root.style.overflow = prev
    }
  }, [])
  return null
}
