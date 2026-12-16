'use client'

import { useRef } from 'react'

// A bare field: no border, underline, caret or button. Every keystroke is
// checked with the server, and the right password reloads the page, which
// proxy.ts then serves as the admin.
export default function PasswordField() {
  const latest = useRef('')

  async function check(value: string) {
    latest.current = value
    if (!value) return
    const res = await fetch('/api/locations-admin/login', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ password: value }),
    })
    const { ok } = (await res.json()) as { ok: boolean }
    // Ignore answers for text that has since changed.
    if (ok && latest.current === value) window.location.reload()
  }

  return (
    <input
      type="password"
      aria-label="password"
      autoFocus
      autoComplete="off"
      spellCheck={false}
      onChange={(e) => check(e.target.value)}
      className="mt-2 w-full max-w-[240px] cursor-default appearance-none border-0 bg-transparent p-0 text-center text-[17px] outline-none md:text-[19px]"
      style={{ fontFamily: 'var(--font-garamond)', color: 'var(--text)', caretColor: 'transparent' }}
    />
  )
}
