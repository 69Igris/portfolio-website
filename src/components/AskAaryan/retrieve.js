import { FALLBACK, KB } from './kb'

// Keyword scoring from the prototype: +2 per matched keyword longer than
// 4 characters, +1 for shorter ones. Highest score wins; no match → email.
export function retrieve(query) {
  const q = ' ' + query.toLowerCase().replace(/[^a-z0-9 ]/g, ' ') + ' '
  let best = null
  let bestScore = 0
  for (const entry of KB) {
    let score = 0
    for (const k of entry.k) if (q.includes(k)) score += k.length > 4 ? 2 : 1
    if (score > bestScore) {
      bestScore = score
      best = entry
    }
  }
  return best || FALLBACK
}
