import { gsap } from './motion'

/**
 * Loop de quadros único e compartilhado. Reaproveita o ticker do GSAP (um só
 * requestAnimationFrame, o mesmo que já conduz o Lenis e o ScrollTrigger) e distribui
 * o `dt` (s, limitado) para quem se inscreve, em ordem crescente.
 * Sem inscritos, o ticker não é tocado.
 */
type FrameCallback = (dt: number) => void

interface Sub {
  cb: FrameCallback
  order: number
}

const subs: Sub[] = []
let attached = false
let last = 0

const tick = (time: number) => {
  // `time` vem em segundos; o primeiro quadro (ou o retorno de aba oculta) usa dt pequeno.
  const dt = last ? Math.min(Math.max(time - last, 0), 0.05) : 1 / 60
  last = time
  for (let i = 0; i < subs.length; i++) subs[i].cb(dt)
}

export function onFrame(cb: FrameCallback, order = 0): () => void {
  const sub: Sub = { cb, order }
  subs.push(sub)
  subs.sort((a, b) => a.order - b.order)
  if (!attached) {
    attached = true
    last = 0
    gsap.ticker.add(tick)
  }
  return () => {
    const i = subs.indexOf(sub)
    if (i >= 0) subs.splice(i, 1)
    if (!subs.length && attached) {
      attached = false
      gsap.ticker.remove(tick)
    }
  }
}

/** Só para diagnóstico em desenvolvimento. */
export const frameSubscriberCount = () => subs.length
