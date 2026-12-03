/**
 * Loop de quadros único e compartilhado: UM requestAnimationFrame que distribui o `dt`
 * (s, limitado) para quem se inscreve, em ordem crescente (cursor, ímãs, fundo, Lenis).
 * Sem inscritos, o rAF não roda.
 */
type FrameCallback = (dt: number, nowMs: number) => void

interface Sub {
  cb: FrameCallback
  order: number
}

const subs: Sub[] = []
let raf = 0
let last = 0

const tick = (ms: number) => {
  raf = requestAnimationFrame(tick)
  // primeiro quadro (ou retorno de aba oculta): dt limitado, sem salto
  const dt = last ? Math.min(Math.max((ms - last) / 1000, 0), 0.05) : 1 / 60
  last = ms
  for (let i = 0; i < subs.length; i++) subs[i].cb(dt, ms)
}

export function onFrame(cb: FrameCallback, order = 0): () => void {
  const sub: Sub = { cb, order }
  subs.push(sub)
  subs.sort((a, b) => a.order - b.order)
  if (!raf) {
    last = 0
    raf = requestAnimationFrame(tick)
  }
  return () => {
    const i = subs.indexOf(sub)
    if (i >= 0) subs.splice(i, 1)
    if (!subs.length && raf) {
      cancelAnimationFrame(raf)
      raf = 0
    }
  }
}

/** Só para diagnóstico em desenvolvimento. */
export const frameSubscriberCount = () => subs.length
