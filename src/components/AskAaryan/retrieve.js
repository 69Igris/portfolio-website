import { FALLBACK, KB } from './kb'

// Keyword retrieval over the résumé chunks in kb.js.
//
// A keyword matches when:
//   - it contains a space and appears in the question ("project management"), or
//   - a word in the question starts with it ("hallucinat" → "hallucinating"), or
//   - it is 6+ characters and a question word is one typo away
//     ("intership" → "internship", "projets" → "projects").
// Scoring: a matched phrase scores 2 per word; a single keyword scores 2 if it
// is longer than 4 characters, else 1. Each question word counts once per
// entry (its best keyword). Catch-all entries marked `generic` score half.
// Highest score wins; ties go to the specific entry, then the one that matched
// more question words, then the earlier one. No match → the email fallback.

const normalise = (text) => text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim()

/** True when a and b differ by at most one insert, delete or substitution. */
function withinOneEdit(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0
  let j = 0
  let edits = 0
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++
      j++
      continue
    }
    if (++edits > 1) return false
    if (a.length > b.length) i++
    else if (a.length < b.length) j++
    else {
      i++
      j++
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1
}

/** Index of the question word this keyword matches, or -1. */
function matchWord(keyword, words, phrase) {
  if (keyword.includes(' ')) return phrase.includes(keyword) ? -2 : -1
  for (let i = 0; i < words.length; i++) {
    const w = words[i]
    if (w.startsWith(keyword)) return i
    if (keyword.length >= 6 && w.length >= 5 && withinOneEdit(w, keyword)) return i
  }
  return -1
}

export function retrieve(query) {
  const phrase = ' ' + normalise(query) + ' '
  const words = phrase.trim().split(' ').filter(Boolean)

  let best = null
  for (const entry of KB) {
    // Best weight per matched question word (or per matched phrase).
    const hits = new Map()
    for (const k of entry.k) {
      const at = matchWord(k, words, phrase)
      if (at === -1) continue
      const key = at === -2 ? k : at
      const weight = at === -2 ? 2 * k.split(' ').length : k.length > 4 ? 2 : 1
      hits.set(key, Math.max(hits.get(key) ?? 0, weight))
    }
    if (!hits.size) continue
    let score = 0
    for (const w of hits.values()) score += w
    if (entry.generic) score /= 2
    const rank = [score, entry.generic ? 0 : 1, hits.size]
    if (!best || beats(rank, best.rank)) best = { entry, rank }
  }
  return best ? best.entry : FALLBACK
}

/** Lexicographic "a > b" over [score, specificity, distinct words]; ties keep the earlier entry. */
function beats(a, b) {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] > b[i]
  return false
}
