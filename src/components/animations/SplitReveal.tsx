import { motion } from 'motion/react'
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
  const words = text.split(' ')
  const trigger = inView
    ? { whileInView: 'show', viewport: { once: true, margin: '-12% 0px' } }
    : { animate: 'show' }

  return (
    <Tag className={className} aria-label={text}>
      <motion.span initial="hidden" {...trigger} className="inline" aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: '115%', rotate: 4 },
                show: {
                  y: '0%',
                  rotate: 0,
                  transition: { duration: 1, ease: EASE_OUT, delay: delay + i * stagger },
                },
              }}
            >
              {w}
              {i < words.length - 1 ? ' ' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
