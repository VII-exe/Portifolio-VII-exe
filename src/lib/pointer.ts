import { onFrame } from './frame'
import { pointerConfig } from './config'

/**
 * Rastreamento central do cursor (singleton, com contagem de uso).
 *  - Só reage a `pointerType === 'mouse'` em dispositivos com (hover: hover) e (pointer: fine),
 *    e nunca com prefers-reduced-motion. Em touch não há posição nem simulação de mouse.
 *  - Listeners passivos na janela; nada é sobreposto à página (não captura eventos).
 *  - A suavização roda no loop compartilhado (frame.ts), antes dos consumidores.
 *  - Coordenadas normalizadas: nx/ny em 0–1 (y para baixo), velocidade em viewport/s.
 */
export interface PointerState {
  /** Há cursor de mouse válido dentro da janela e interação permitida. */
  active: boolean
  /** Posição bruta em px e normalizada. */
  x: number
  y: number
  nx: number
  ny: number
  /** Posição suavizada em px e normalizada. */
  sx: number
  sy: number
  snx: number
  sny: number
  /** Velocidade suavizada (viewport/s) e sua magnitude. */
  vx: number
  vy: number
  speed: number
}

const state: PointerState = {
  active: false,
  x: 0,
  y: 0,
  nx: 0.5,
  ny: 0.5,
  sx: 0,
  sy: 0,
  snx: 0.5,
  sny: 0.5,
  vx: 0,
  vy: 0,
  speed: 0,
}

const finePointer = typeof window !== 'undefined' ? window.matchMedia('(hover: hover) and (pointer: fine)') : null
const reducedMotion = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null

let refs = 0
let off: (() => void) | null = null
let seen = false // já recebeu ao menos um movimento válido
let inside = false
let lastMoveT = 0
let rawVx = 0
let rawVy = 0

/** Interação com o cursor permitida agora (mouse fino e sem redução de movimento). */
// Apenas em desenvolvimento: ?pointer força "ponteiro fino" para QA em ambientes sem mouse real.
const forceFine = import.meta.env.DEV && typeof location !== 'undefined' && location.search.includes('pointer')
export const pointerAllowed = () => (forceFine || Boolean(finePointer?.matches)) && !reducedMotion?.matches

const onMove = (e: PointerEvent) => {
  if (e.pointerType !== 'mouse' || !pointerAllowed()) return
  const w = window.innerWidth || 1
  const h = window.innerHeight || 1
  const nx = e.clientX / w
  const ny = e.clientY / h
  const now = performance.now()
  if (seen && inside) {
    const dt = Math.max((now - lastMoveT) / 1000, 1 / 240)
    rawVx = (nx - state.nx) / dt
    rawVy = (ny - state.ny) / dt
  } else {
    // primeira entrada: cola a posição suavizada, sem salto nem velocidade fantasma
    state.sx = e.clientX
    state.sy = e.clientY
    state.snx = nx
    state.sny = ny
    rawVx = rawVy = 0
  }
  lastMoveT = now
  seen = true
  inside = true
  state.x = e.clientX
  state.y = e.clientY
  state.nx = nx
  state.ny = ny
  state.active = true
}

const onLeave = () => {
  inside = false
  state.active = false
  rawVx = rawVy = 0
}

const onPrefChange = () => {
  if (!pointerAllowed()) onLeave()
}

const update = (dt: number) => {
  const w = window.innerWidth || 1
  const h = window.innerHeight || 1
  const a = 1 - Math.exp(-dt / pointerConfig.positionTau)
  const av = 1 - Math.exp(-dt / pointerConfig.velocityTau)
  // sem movimento recente, a velocidade bruta decai para zero (cursor parado não perturba)
  if (performance.now() - lastMoveT > 60) {
    rawVx *= Math.exp(-dt / 0.08)
    rawVy *= Math.exp(-dt / 0.08)
  }
  if (inside) {
    state.snx += (state.nx - state.snx) * a
    state.sny += (state.ny - state.sny) * a
  }
  state.sx = state.snx * w
  state.sy = state.sny * h
  state.vx += (rawVx - state.vx) * av
  state.vy += (rawVy - state.vy) * av
  state.speed = Math.hypot(state.vx, state.vy)
}

/** Registra o uso do cursor (ref-count). Devolve a função de liberação. */
export function retainPointer(): () => void {
  if (typeof window === 'undefined') return () => {}
  if (refs++ === 0) {
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave, { passive: true })
    window.addEventListener('blur', onLeave, { passive: true })
    finePointer?.addEventListener('change', onPrefChange)
    reducedMotion?.addEventListener('change', onPrefChange)
    off = onFrame(update, -10)
  }
  let released = false
  return () => {
    if (released) return
    released = true
    if (--refs === 0) {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
      finePointer?.removeEventListener('change', onPrefChange)
      reducedMotion?.removeEventListener('change', onPrefChange)
      off?.()
      off = null
      onLeave()
      seen = false
    }
  }
}

export const getPointer = (): Readonly<PointerState> => state

/** Só para diagnóstico em desenvolvimento. */
export const pointerRefCount = () => refs
