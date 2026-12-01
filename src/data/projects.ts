import type { Project } from '../types'

const REPO = '[INSERIR LINK DO REPOSITÓRIO]'

/**
 * Imagens: coloque o arquivo em public/projects/ e informe o caminho no campo `image`
 * de cada projeto (ex.: image: '/projects/404coffeenotfound.webp'). Sem `image`, a área
 * de preview fica em branco. Passo a passo na documentação interna.
 */

export const projects: Project[] = [
  {
    id: '404coffee',
    index: '01',
    name: '404COFFEENOTFOUND',
    category: 'Landing Page / Website',
    description:
      'Cafeteria com identidade inspirada em interfaces de erro 404 e na estética retrô digital. Paleta monocromática em bege, cinza, preto e branco, tirada dos próprios elementos do café.',
    tags: ['Identidade visual', 'Landing page', 'Front-end'],
    github: REPO,
  },
  {
    id: 'innova',
    index: '02',
    name: 'Innova Tour',
    category: 'Website / Turismo',
    description:
      'Plataforma institucional de turismo e viagens, com identidade própria, apresentação de destinos e experiências e navegação pensada para o setor.',
    tags: ['Website institucional', 'UI Design', 'Front-end'],
    github: REPO,
  },
  {
    id: 'vii',
    index: '03',
    name: 'VII Portfolio',
    category: 'Creative Development / Personal Branding',
    description:
      'Meu portfólio pessoal: o projeto que você está vendo. Scroll narrativo, túnel 3D, tipografia cinética e identidade autoral.',
    tags: ['React', 'TypeScript', 'GSAP', 'Motion'],
    github: REPO,
  },
  {
    id: 'aura',
    index: '04',
    name: 'Aura Skin',
    category: 'Landing Page / Beauty & Skincare',
    description:
      'Marca de skincare e cuidados com a pele. Interface sofisticada para o segmento de beleza, com foco em estética, apresentação de produtos e navegação.',
    tags: ['Landing page', 'UI Design', 'Front-end'],
    github: REPO,
  },
  {
    id: 'pulse',
    index: '05',
    name: 'Pulse Fitness',
    category: 'Website / Fitness & Wellness',
    description:
      'Plataforma digital do universo fitness. Identidade visual forte, foco em performance, movimento e experiência do usuário.',
    tags: ['Website', 'UI Design', 'Front-end'],
    github: REPO,
  },
]

export const isPlaceholder = (url: string) => url.startsWith('[') || url === '#'
