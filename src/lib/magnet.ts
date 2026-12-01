import { useEffect, useRef } from 'react'
import { onFrame } from './frame'
import { getPointer, pointerAllowed, retainPointer } from './pointer'
import { magnetConfig } from './config'

/**
 * Efeito magnético compartilhado: um único registro de elementos, atualizado no loop
 * comum, lendo o cursor do módulo central (pointer.ts). Só desloca visualmente
 * (propriedade `translate`, com teto em px); a área de clique e o layout não mudam.
 * Desligado em touch e com prefers-reduced-motion (checado a cada quadro).
 */
interface Item {
  el: HTMLElement
  x: number
  y: number
  strength: number
  maxPx: number
}

const items = new Set<Item>()
let off: (() => void) | null = null
let release: (() => void) | null = null

const frame = (dt: number) => {
  const p = getPointer()
  const on = p.active && pointerAllowed()
  const a = 1 - Math.exp(-dt / magnetConfig.tau)
  // 1) leituras
  const rects: (DOMRect | null)[] = []
  items.forEach((it) => {
    const resting = Math.abs(it.x) < 0.05 && Math.abs(it.y) < 0.05
    rects.push(on || !resting ? it.el.getBoundingClientRect() : null)
  })
  // 2) escritas
  let i = 0
  items.forEach((it) => {
    const r = rects[i++]
    if (!r) return
    let tx = 0
    let ty = 0
    if (on) {
      // o retângulo já inclui o deslocamento atual: recupera o centro "natural"
      const cx = r.left + r.width / 2 - it.x
      const cy = r.top + r.height / 2 - it.y
      const dx = p.x - cx
      const dy = p.y - cy
      const nearX = Math.max(Math.abs(dx) - r.width / 2, 0)
      const nearY = Math.max(Math.abs(dy) - r.height / 2, 0)
      const dist = Math.hypot(nearX, nearY)
      if (dist < magnetConfig.range) {
        const fall = 1 - dist / magnetConfig.range
        tx = Math.max(-it.maxPx, Math.min(it.maxPx, dx * it.strength * fall))
        ty = Math.max(-it.maxPx, Math.min(it.maxPx, dy * it.strength * fall))
      }
    }
    it.x += (tx - it.x) * a
    it.y += (ty - it.y) * a
    if (!on && Math.abs(it.x) < 0.05 && Math.abs(it.y) < 0.05) {
      it.x = it.y = 0
      it.el.style.translate = ''
    } else {
      it.el.style.translate = `${it.x.toFixed(2)}px ${it.y.toFixed(2)}px`
    }
  })
}

function add(item: Item) {
  items.add(item)
  if (items.size === 1) {
    release = retainPointer()
    off = onFrame(frame, 10)
  }
  return () => {
    items.delete(item)
    item.el.style.translate = ''
    if (!items.size) {
      off?.()
      release?.()
      off = release = null
    }
  }
}

/** Torna o elemento (ref devolvido) levemente magnético. */
export function useMagnetic<T extends HTMLElement>(opts?: { strength?: number; maxPx?: number }) {
  const ref = useRef<T>(null)
  const strength = opts?.strength ?? magnetConfig.strength
  const maxPx = opts?.maxPx ?? magnetConfig.maxPx
  useEffect(() => {
    const el = ref.current
    if (!el) return
    return add({ el, x: 0, y: 0, strength, maxPx })
  }, [strength, maxPx])
  return ref
}

/** Só para diagnóstico em desenvolvimento. */
export const magnetCount = () => items.size
