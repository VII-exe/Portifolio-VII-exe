import Lenis from 'lenis'
import { onFrame } from './frame'

/** Curva exponencial de saída: começa rápida, assenta devagar. */
export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1]

let lenis: Lenis | null = null

/** Rolagem suave (Lenis) no loop de quadros compartilhado. */
export function initSmoothScroll(): () => void {
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95 })
  const off = onFrame((_dt, ms) => lenis?.raf(ms), 30)
  return () => {
    off()
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToHash(hash: string) {
  const el = document.querySelector<HTMLElement>(hash)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) })
  else el.scrollIntoView({ behavior: 'auto' })
  history.replaceState(null, '', hash)
}

export function setScrollLocked(locked: boolean) {
  if (!lenis) return
  if (locked) lenis.stop()
  else lenis.start()
}

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))
