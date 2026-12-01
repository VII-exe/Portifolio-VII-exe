import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { scrollToHash } from '../../lib/motion'
import { useMagnetic } from '../../lib/magnet'

interface ButtonProps {
  href: string
  children: ReactNode
  variant?: 'solid' | 'line'
  external?: boolean
  onClick?: () => void
}

/** Botão com efeito magnético (módulo central de cursor); a seta atravessa no hover. */
export function Button({ href, children, variant = 'solid', external = false, onClick }: ButtonProps) {
  const ref = useMagnetic<HTMLAnchorElement>({ strength: 0.22, maxPx: 8 })

  const base =
    'group relative inline-flex items-center gap-3 overflow-hidden px-6 py-3.5 text-[0.95rem] font-medium transition-[transform,color,background-color,border-color] duration-300 ease-[var(--ease-out-expo)] active:scale-[0.97] will-change-transform'
  const styles =
    variant === 'solid'
      ? 'bg-wine text-white hover:bg-bordo'
      : 'border border-bone/25 text-bone hover:border-bone/70'

  const handle = (e: React.MouseEvent) => {
    onClick?.()
    if (!external && href.startsWith('#') && href.length > 1) {
      e.preventDefault()
      scrollToHash(href)
    }
  }

  return (
    <a
      ref={ref}
      href={href}
      onClick={handle}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      className={`${base} ${styles}`}
    >
      <span>{children}</span>
      <ArrowUpRight
        size={18}
        strokeWidth={1.8}
        aria-hidden="true"
        className="transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  )
}
