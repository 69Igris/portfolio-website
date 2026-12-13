import { useSyncExternalStore } from 'react'

/** Live boolean for a media query, e.g. useMedia('(max-width: 799px)'). */
export default function useMedia(query) {
  return useSyncExternalStore(
    (cb) => {
      const mq = matchMedia(query)
      mq.addEventListener('change', cb)
      return () => mq.removeEventListener('change', cb)
    },
    () => matchMedia(query).matches,
  )
}
