// Password for the locations admin (locations.ronakramnani.com/admin).
//
// The repo is public, so only the password's SHA-256 is kept here. To change
// the password, replace the hash with the output of:
//   printf %s 'new-password' | shasum -a 256
// Changing it signs everyone out, since the cookie holds the password itself.
const PASSWORD_SHA256 = 'a7f32380cf333659452317bd08b287067ac939609b81d093391a047818a38960'

export const ADMIN_COOKIE = 'locations-admin'
export const ADMIN_COOKIE_MAX_AGE = 60 * 60 * 24 * 30 // 30 days

export async function isAdminPassword(password: string | undefined) {
  if (!password) return false
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(password))
  const hex = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
  return hex === PASSWORD_SHA256
}
