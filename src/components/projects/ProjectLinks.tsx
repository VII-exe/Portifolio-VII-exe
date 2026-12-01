import { ArrowUpRight } from 'lucide-react'
import { MagneticAnchor } from '../ui/MagneticAnchor'
import { isPlaceholder } from '../../data/projects'
import type { Project } from '../../types'

function Link({ href, label, name }: { href: string; label: string; name: string }) {
  const pending = isPlaceholder(href)
  const cls =
    'group inline-flex items-center gap-2 border-b border-bone/30 pb-1 text-sm transition-colors duration-300 hover:border-wine hover:text-bone'
  if (pending)
    return (
      <span className={`${cls} cursor-not-allowed text-bone-dim hover:border-bone/30`} title="Link ainda não configurado">
        {label}
        <span className="mono text-xs text-wine-hi">em breve</span>
      </span>
    )
  return (
    <MagneticAnchor href={href} target="_blank" rel="noreferrer noopener" className={cls} aria-label={`${label} — ${name}`}>
      {label}
      <ArrowUpRight size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </MagneticAnchor>
  )
}

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
      <Link href={project.github} label="GitHub" name={project.name} />
      {project.liveUrl && <Link href={project.liveUrl} label="Live demo" name={project.name} />}
    </div>
  )
}

export function ProjectTags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tecnologias e escopo">
      {tags.map((t) => (
        <li key={t} className="mono border border-bone/15 px-2.5 py-1 text-bone-dim">
          {t}
        </li>
      ))}
    </ul>
  )
}
