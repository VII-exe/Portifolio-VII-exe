import type { Project } from '../../types'

/**
 * Área de imagem do projeto. Sem `project.image` ela fica vazia (só um plano liso
 * com filete), pronta para receber a captura real. Instruções na documentação interna do projeto.
 */
export function ProjectMedia({ project, className }: { project: Project; className?: string }) {
  const { image, imageAlt, name } = project
  if (!image) {
    return <div aria-hidden="true" className={`border border-bone/15 bg-ink-2 ${className ?? ''}`} />
  }
  return (
    <div className={`border border-bone/15 bg-ink-2 ${className ?? ''}`}>
      <img
        src={image}
        alt={imageAlt ?? `Captura de tela do projeto ${name}`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
    </div>
  )
}
