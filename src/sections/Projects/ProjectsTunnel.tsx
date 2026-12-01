import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, clamp, scrollToHash } from '../../lib/motion'
import { projects } from '../../data/projects'
import { ProjectMedia } from '../../components/projects/ProjectMedia'
import { ProjectLinks, ProjectTags } from '../../components/projects/ProjectLinks'

const N = projects.length
const DEPTH = 1100 // distância em z entre projetos
const RINGS = 9

/**
 * Túnel 3D controlado pelo scroll: a seção fica fixa e a rolagem move a "câmera"
 * (t de 0 a N-1) por uma fila de painéis em profundidade. Cada painel é calculado
 * a partir de d = i - t. Só transform e opacity são animados.
 */
export function ProjectsTunnel() {
  const root = useRef<HTMLDivElement>(null)
  const panels = useRef<(HTMLElement | null)[]>([])
  const rings = useRef<(HTMLDivElement | null)[]>([])
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const setters = panels.current.map((p) => (p ? gsap.quickSetter(p, 'css') : null))
    let last = -1

    const render = (t: number) => {
      panels.current.forEach((p, i) => {
        const set = setters[i]
        if (!p || !set) return
        const d = i - t // >0: ainda à frente; <0: já passou da câmera
        const side = i % 2 === 0 ? -1 : 1
        let z: number, opacity: number, x: number, ry: number
        if (d >= 0) {
          z = -d * DEPTH
          opacity = d < 1 ? 1 - d * 0.78 : clamp(0.22 - (d - 1) * 0.22)
          x = side * d * 16 // vw
          ry = side * -d * 10
        } else {
          z = -d * 520
          opacity = clamp(1 + d * 2.6)
          x = side * d * -10
          ry = side * d * 6
        }
        set({
          transform: `translate3d(${x}vw,0,${z}px) rotateY(${ry}deg)`,
          opacity,
          visibility: opacity <= 0.01 ? 'hidden' : 'visible',
          pointerEvents: Math.abs(d) < 0.45 ? 'auto' : 'none',
        })
        // texto e numeral só aparecem no painel atual; os vizinhos ficam como "fantasma" da arte
        const focus = String(clamp(1 - Math.abs(d) * 3))
        p.querySelectorAll<HTMLElement>('[data-focus]').forEach((n) => {
          n.style.opacity = focus
        })
        // a placa do painel vizinho fica mais apagada que o resto, para não riscar a coluna de texto do atual
        const plate = p.querySelector<HTMLElement>('[data-plate]')
        if (plate) plate.style.opacity = String(clamp(1 - Math.abs(d) * 1.4))
      })
      rings.current.forEach((r, k) => {
        if (!r) return
        const pos = (((k - t * 1.1) % RINGS) + RINGS) % RINGS // 0..RINGS
        const z = -pos * 330 + 400
        const o = clamp(1 - pos / RINGS) * (pos < 0.4 ? pos / 0.4 : 1)
        r.style.transform = `translate3d(0,0,${z}px)`
        r.style.opacity = String(o * 0.85)
      })
      const idx = Math.round(t)
      if (idx !== last) {
        last = idx
        setCurrent(idx)
      }
    }

    render(0)
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: () => `+=${(N - 1) * window.innerHeight * 0.95}`,
      pin: true,
      scrub: 0.6,
      onUpdate: (self) => render(self.progress * (N - 1)),
    })
    return () => st.kill()
  }, [])

  const goTo = (i: number) => {
    const st = ScrollTrigger.getAll().find((s) => s.trigger === root.current)
    if (!st) return
    const y = st.start + (i / (N - 1)) * (st.end - st.start)
    window.scrollTo({ top: y, behavior: 'smooth' })
  }

  return (
    <div>
    {/* wrapper pertence ao React; o ScrollTrigger move só o filho (pin-spacer) */}
    <div ref={root} className="relative h-[100svh] w-full overflow-hidden">

      <div className="absolute inset-0 [perspective:1200px] [perspective-origin:50%_46%]">
        <div className="absolute inset-0 [transform-style:preserve-3d]" aria-hidden="true">
          {Array.from({ length: RINGS }).map((_, k) => (
            <div
              key={k}
              ref={(n) => {
                rings.current[k] = n
              }}
              className="absolute left-1/2 top-1/2 h-[78vh] w-[78vw] -translate-x-1/2 -translate-y-1/2 will-change-transform"
            >
              <div className="h-full w-full border border-wine/50" />
            </div>
          ))}
        </div>

        <div className="absolute inset-0 [transform-style:preserve-3d]">
          {projects.map((p, i) => {
            const flip = i % 2 === 1
            return (
              <article
                key={p.id}
                ref={(n) => {
                  panels.current[i] = n
                }}
                aria-label={`Projeto ${p.index}: ${p.name}`}
                aria-hidden={i !== current}
                inert={i !== current}
                className="absolute inset-0 mx-auto grid max-w-[1500px] grid-cols-12 items-center gap-x-8 px-10 will-change-transform"
              >
                <div className={`col-span-7 ${flip ? 'col-start-6 row-start-1' : 'col-start-1'}`}>
                  <div className="relative" data-plate>
                    <ProjectMedia
                      project={p}
                      className="aspect-[10/7] w-full overflow-hidden shadow-[0_50px_100px_-40px_rgb(0_0_0/0.95)]"
                    />
                    <span
                      aria-hidden="true"
                      data-focus
                      className="font-display pointer-events-none absolute -bottom-[0.5em] right-[3%] text-[clamp(6rem,13vw,11rem)] font-semibold leading-none text-transparent [-webkit-text-stroke:1px_rgb(239_232_228/0.55)]"
                    >
                      {p.index}
                    </span>
                  </div>
                </div>

                <div className={`col-span-4 ${flip ? 'col-start-1 row-start-1 text-left' : 'col-start-9'} relative z-10 min-w-0`} data-focus>
                  <h3
                    className={`font-display font-semibold leading-[1] [overflow-wrap:anywhere] ${
                      p.name.length > 14 ? 'text-[clamp(1.4rem,2.3vw,2.3rem)]' : 'text-[clamp(1.8rem,2.9vw,2.9rem)]'
                    }`}
                  >
                    {p.name}
                  </h3>
                  <p className="mono mt-3 text-wine-hi">{p.category}</p>
                  <p className="mt-5 max-w-[40ch] text-bone-dim">{p.description}</p>
                  <div className="mt-6">
                    <ProjectTags tags={p.tags} />
                  </div>
                  <div className="mt-7">
                    <ProjectLinks project={p} />
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <div className="absolute inset-x-0 top-24 z-20 mx-auto flex max-w-[1600px] items-baseline justify-between px-10">
        <h2 id="projetos-title" className="sr-only">
          Projetos selecionados
        </h2>
        <p className="mono ml-auto text-bone" aria-live="polite" translate="no">
          {String(current + 1).padStart(2, '0')} <span className="text-bone-dim">/ {String(N).padStart(2, '0')}</span>
        </p>
      </div>

      <ol className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-3" aria-label="Ir para projeto">
        {projects.map((p, i) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Projeto ${p.index}: ${p.name}`}
              aria-current={i === current}
              className="group flex h-8 items-center px-1"
            >
              <span className={`block h-px transition-all duration-500 ease-[var(--ease-out-expo)] ${i === current ? 'w-12 bg-wine' : 'w-6 bg-bone/30 group-hover:bg-bone/70'}`} />
            </button>
          </li>
        ))}
      </ol>
      <button type="button" className="sr-only" onClick={() => scrollToHash('#contato')}>
        Pular projetos
      </button>
    </div>
    </div>
  )
}
