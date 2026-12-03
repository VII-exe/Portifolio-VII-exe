import { Fragment } from 'react'
import { m } from 'motion/react'
import { EASE_OUT } from '../../lib/motion'

interface SplitRevealProps {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  delay?: number
  /** Dispara ao entrar na viewport em vez de ao montar. */
  inView?: boolean
  stagger?: number
}

/** Tipografia cinética: cada palavra sobe de uma máscara, em sequência. */
export function SplitReveal({
  text,
  as: Tag = 'h2',
  className,
  delay = 0,
  inView = false,
  stagger = 0.06,
}: SplitRevealProps) {
  const lines = text.split('\n')
  const words = lines.flatMap((l, li) => l.split(' ').map((w, wi, arr) => ({ w, br: li < lines.length - 1 && wi === arr.length - 1 })))
  const trigger = inView
    ? { whileInView: 'show', viewport: { once: true, margin: '-12% 0px' } }
    : { animate: 'show' }

  return (
    <Tag className={className} aria-label={text.replace(/\n/g, ' ')}>
      <m.span initial="hidden" {...trigger} className="inline" aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]">
              <m.span
                className="inline-block"
                variants={{
                  hidden: { y: '115%', rotate: 4 },
                  show: {
                    y: '0%',
                    rotate: 0,
                    transition: { duration: 0.9, ease: EASE_OUT, delay: delay + i * stagger },
                  },
                }}
              >
                {w.w}
              </m.span>
            </span>
            {/* o espaço fica FORA do inline-block (lá dentro ele colapsa e as palavras colam) */}
            {w.br ? <br /> : i < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </m.span>
    </Tag>
  )
}
