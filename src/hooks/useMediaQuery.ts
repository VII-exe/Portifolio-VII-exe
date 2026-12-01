import { useSyncExternalStore } from 'react'

export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', cb)
      return () => mq.removeEventListener('change', cb)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

export function useReducedMotionPref(): boolean {
  const pref = useMediaQuery('(prefers-reduced-motion: reduce)')
  // Apenas em desenvolvimento: ?motion força o modo animado para testes de QA.
  if (import.meta.env.DEV && location.search.includes('motion')) return false
  return pref
}

/** Túnel 3D só em telas largas, com ponteiro preciso e sem redução de movimento. */
export function useImmersive(): boolean {
  const wide = useMediaQuery('(min-width: 1024px)')
  const reduced = useReducedMotionPref()
  return wide && !reduced
}
