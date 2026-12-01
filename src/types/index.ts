export type ProjectId = '404coffee' | 'innova' | 'vii' | 'aura' | 'pulse'

export interface Project {
  id: ProjectId
  index: string
  name: string
  category: string
  description: string
  tags: string[]
  github: string
  /** Caminho público da imagem (ex.: '/projects/arquivo.webp'). Vazio = área em branco. */
  image?: string
  /** Texto alternativo da imagem; se omitido, usa um texto padrão com o nome do projeto. */
  imageAlt?: string
  /** Preencha quando houver demonstração publicada. */
  liveUrl?: string
}

export interface SkillGroup {
  title: string
  items: string[]
}

export interface SocialLink {
  label: string
  href: string
  handle: string
  icon: 'mail' | 'github' | 'linkedin' | 'instagram'
}
