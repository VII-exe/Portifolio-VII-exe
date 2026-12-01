import type { SocialLink } from '../types'

export const site = {
  name: 'Vinicius Xavier',
  signature: 'VII',
  role: 'Desenvolvedor Front-end & UI/UX Designer',
  available: true,
  availableLabel: 'Disponível para novos projetos',
}

export const nav = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contato', href: '#contato' },
]

/** Substitua os hrefs pelos endereços reais. Links "#" ficam inativos. */
export const socials: SocialLink[] = [
  { label: 'E-mail', href: 'mailto:seu@email.com', handle: 'seu@email.com', icon: 'mail' },
  { label: 'GitHub', href: '#', handle: 'github.com/seu-usuario', icon: 'github' },
  { label: 'LinkedIn', href: '#', handle: 'linkedin.com/in/seu-perfil', icon: 'linkedin' },
  { label: 'Instagram', href: '#', handle: '@seu.perfil', icon: 'instagram' },
]
