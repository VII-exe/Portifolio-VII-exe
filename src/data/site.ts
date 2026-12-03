import type { SocialLink } from '../types'

export const site = {
  name: 'Vinicius Xavier',
  signature: 'VII',
  role: 'Desenvolvedor Front-end & UI/UX Designer',
}

export const nav = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contato', href: '#contato' },
]

/**
 * Substitua os hrefs pelos endereços reais (e o handle pelo texto exibido).
 * Enquanto o href for "#", o item NÃO aparece no site: nada de dado de exemplo visível.
 */
export const socials: SocialLink[] = [
  { label: 'E-mail', href: 'mailto:contato.xaviervinicius@gmail.com', handle: 'contato.xaviervinicius@gmail.com', icon: 'mail' },
  { label: 'GitHub', href: 'https://github.com/VII-exe', handle: 'github.com/VII-exe', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vinicius-xaviers', handle: 'linkedin.com/in/vinicius-xaviers', icon: 'linkedin' },
  { label: 'Instagram', href: '#', handle: '@seu.perfil', icon: 'instagram' },
]

/** Só mostra canais já configurados. */
export const isConfigured = (href: string) => href !== '#' && !href.startsWith('[')
export const activeSocials = socials.filter((s) => isConfigured(s.href))

/** Links externos abrem em nova aba; mailto e âncoras ficam na própria página. */
export const linkProps = (href: string) =>
  href.startsWith('http') ? ({ target: '_blank', rel: 'noreferrer noopener' } as const) : {}
