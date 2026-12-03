import type { SocialLink } from '../types'

export const site = {
  name: 'Vinicius Xavier',
  signature: 'VII',
  role: 'Desenvolvedor Front-end & UI/UX Designer',
  available: true,
}

export const nav = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contato', href: '#contato' },
]

/** Substitua os hrefs pelos endereços reais. Links "#" ficam inativos. */
export const socials: SocialLink[] = [
  { label: 'E-mail', href: 'mailto:contato.xaviervinicius@gmail.com', handle: 'contato.xaviervinicius@gmail.com', icon: 'mail' },
  { label: 'GitHub', href: 'https://github.com/VII-exe', handle: 'github.com/VII-exe', icon: 'github' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/seu-perfil', handle: 'linkedin.com/in/seu-perfil', icon: 'linkedin' },
  { label: 'Instagram', href: 'https://instagram.com/@seu.perfil', handle: '@seu.perfil', icon: 'instagram' },
]
