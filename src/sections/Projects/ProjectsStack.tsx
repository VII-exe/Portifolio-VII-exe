import { motion } from 'motion/react'
import { projects } from '../../data/projects'
import { ProjectMedia } from '../../components/projects/ProjectMedia'
import { ProjectLinks, ProjectTags } from '../../components/projects/ProjectLinks'
import { EASE_OUT } from '../../lib/motion'
import { useReducedMotionPref } from '../../hooks/useMediaQuery'

/** Versão mobile/tablet e reduced-motion: composição editorial vertical, sem 3D pesado. */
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
              <motion.div
                initial={{ clipPath: reduced ? 'inset(0 0 -30% 0)' : 'inset(0 0 100% 0)' }}
                whileInView={{ clipPath: 'inset(0 0 -30% 0)' }}
                viewport={{ once: true, margin: '-12% 0px' }}
                transition={{ duration: reduced ? 0 : 1.1, ease: EASE_OUT }}
                className={`relative ${i % 2 ? 'md:ml-16' : 'md:mr-16'}`}
              >
                <ProjectMedia project={p} className="aspect-[10/7] w-full overflow-hidden" />
                <span aria-hidden="true" className="font-display pointer-events-none absolute -bottom-9 right-3 text-[5rem] font-semibold leading-none text-transparent [-webkit-text-stroke:1px_rgb(239_232_228/0.55)]">
                  {p.index}
                </span>
              </motion.div>
              <div className="mt-14">
                <h3 className="font-display text-[clamp(2rem,6vw,3rem)] font-semibold leading-none">{p.name}</h3>
                <p className="mono mt-3 text-wine-hi">{p.category}</p>
                <p className="mt-4 max-w-[46ch] text-bone-dim">{p.description}</p>
                <div className="mt-5">
                  <ProjectTags tags={p.tags} />
                </div>
                <div className="mt-6">
                  <ProjectLinks project={p} />
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </div>
  )
}
