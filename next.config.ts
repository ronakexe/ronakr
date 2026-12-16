import type { NextConfig } from 'next'

// Patch broken localStorage injected by the Claude Code harness
if (typeof localStorage !== 'undefined' && typeof localStorage.getItem !== 'function') {
  const store: Record<string, string> = {}
  ;(globalThis as Record<string, unknown>).localStorage = {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => { store[key] = value },
    removeItem: (key: string) => { delete store[key] },
    clear: () => { Object.keys(store).forEach(k => delete store[k]) },
    key: (i: number) => Object.keys(store)[i] ?? null,
    get length() { return Object.keys(store).length },
  }
}

const nextConfig: NextConfig = {
  // Flashcards moved from /flashcards-draft; keep old links working.
  async redirects() {
    return [
      { source: '/flashcards-draft', destination: '/flashcards', permanent: true },
      { source: '/flashcards-draft/:path*', destination: '/flashcards/:path*', permanent: true },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.public.blob.vercel-storage.com',
      },
      // Linked listing photos on the /locations draft.
      { protocol: 'https', hostname: 'images1.showcase.com' },
      { protocol: 'https', hostname: 'www.dallasparks.org' },
    ],
  },
}

export default nextConfig
