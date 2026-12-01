import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { skills } from '../../data/skills'

/**
 * Duas faixas tipográficas que correm em sentidos opostos conforme a rolagem.
 * A lista real fica em <ul> para leitores de tela; as faixas repetidas são decorativas.
 */
function Band({ items, dir, outline }: { items: string[]; dir: 1 | -1; outline?: boolean }) {
  const row = [...items, ...items, ...items]
  return (
    <div aria-hidden="true" className="flex w-max gap-10 whitespace-nowrap md:gap-16">
      {row.map((t, i) => (
        <span
          key={i}
          className="font-display text-[clamp(3.4rem,10vw,8rem)] font-semibold leading-none"
          style={
            outline
              ? { WebkitTextStroke: '1px rgb(239 232 228 / 0.55)', color: 'transparent' }
              : { color: dir === 1 ? 'var(--color-bone)' : 'var(--color-wine)' }
          }
        >
          {t}
          <span className="mx-10 inline-block text-bordo md:mx-16">/</span>
        </span>
      ))}
    </div>
  )
}

export function Skills() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x1 = useTransform(scrollYProgress, [0, 1], ['0%', '-28%'])
  const x2 = useTransform(scrollYProgress, [0, 1], ['-30%', '0%'])

  return (
    <section ref={ref} id="competencias" aria-labelledby="skills-title" className="relative overflow-hidden py-28 md:py-40">
      <div className="relative z-10 mx-auto max-w-[1600px] px-5 md:px-10">
        <h2 id="skills-title" className="font-display max-w-[16ch] text-[clamp(2rem,4.4vw,3.6rem)] font-semibold leading-[1.02]">
          Ferramentas do meu dia a dia
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {skills.map((g) => (
            <div key={g.title} className="border-t border-bone/15 pt-5">
              <h3 className="mono mb-4 text-bone-dim">{g.title}</h3>
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {g.items.map((s) => (
                  <li key={s} className="font-display text-xl font-medium transition-colors hover:text-wine md:text-2xl">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-20 space-y-4 md:mt-28">
        <motion.div style={{ x: x1 }}>
          <Band items={skills[0].items} dir={1} />
        </motion.div>
        <motion.div style={{ x: x2 }}>
          <Band items={skills[1].items} dir={-1} outline />
        </motion.div>
      </div>
    </section>
  )
}
