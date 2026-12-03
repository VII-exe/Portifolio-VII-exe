import { m } from 'motion/react'
import { projects } from '../../data/projects'
import { ProjectMedia } from '../../components/projects/ProjectMedia'
import { ProjectLinks, ProjectTags } from '../../components/projects/ProjectLinks'
import { EASE_OUT } from '../../lib/motion'
import { useReducedMotionPref } from '../../hooks/useMediaQuery'

/** Versão mobile/tablet e reduced-motion: composição vertical, sem 3D, mantendo o scroll-in de cada projeto. */
export function ProjectsStack() {
  const reduced = useReducedMotionPref()
  return (
    <div className="px-5 md:px-10">
      <h2 id="projetos-title" className="sr-only">
        Projetos selecionados
      </h2>
      <ol className="mx-auto max-w-[900px] space-y-24 md:space-y-32">
        {projects.map((p, i) => (
          <li key={p.id}>
            <article aria-label={`Projeto ${p.index}: ${p.name}`}>
              {/* scroll-in: a placa se revela ao entrar na tela (com movimento reduzido, só um fade curto) */}
              <m.div
                initial={reduced ? { opacity: 0, y: 20 } : { clipPath: 'inset(0 0 100% 0)' }}
                whileInView={reduced ? { opacity: 1, y: 0 } : { clipPath: 'inset(0 0 -30% 0)' }}
                viewport={{ once: true, margin: '-12% 0px' }}
                transition={{ duration: reduced ? 0.7 : 1.1, ease: EASE_OUT }}
                className={`relative ${i % 2 ? 'md:ml-16' : 'md:mr-16'}`}
              >
                <ProjectMedia project={p} className="aspect-[10/7] w-full overflow-hidden" />
              </m.div>
              <m.div
                className="mt-14"
                initial={{ opacity: 0, y: reduced ? 16 : 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-8% 0px' }}
                transition={{ duration: reduced ? 0.6 : 0.9, delay: reduced ? 0.1 : 0.2, ease: EASE_OUT }}
              >
                <h3 className="font-display text-[clamp(2rem,6vw,3rem)] font-semibold leading-none">{p.name}</h3>
                <p className="mono mt-3 text-wine-hi">{p.category}</p>
                <p className="mt-4 max-w-[46ch] text-bone-dim">{p.description}</p>
                <div className="mt-5">
                  <ProjectTags tags={p.tags} />
                </div>
                <div className="mt-6">
                  <ProjectLinks project={p} />
                </div>
              </m.div>
            </article>
          </li>
        ))}
      </ol>
    </div>
  )
}
