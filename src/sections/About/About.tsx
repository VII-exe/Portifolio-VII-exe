import { motion } from 'motion/react'
import { ScrollWords } from '../../components/animations/ScrollWords'
import { EASE_OUT } from '../../lib/motion'

const statement =
  'Eu sou Vinicius Xavier, desenvolvedor front-end, UI/UX designer e web designer. Trabalho onde o design encontra o código: desenho a interface e a construo, para que a ideia chegue ao navegador sem perder a intenção.'

const pillars = [
  {
    title: 'Front-end',
    text: 'Interfaces em React e TypeScript, com HTML semântico, CSS bem resolvido e componentes que sobrevivem à manutenção.',
  },
  {
    title: 'UI/UX e Web Design',
    text: 'Da hierarquia e da tipografia ao fluxo de navegação: o desenho parte de quem usa, não só de como a tela aparece.',
  },
  {
    title: 'Estética, uso e performance',
    text: 'Movimento e composição só entram quando servem à leitura. Acessibilidade e velocidade de carregamento fazem parte do acabamento.',
  },
]

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="relative px-5 py-20 md:px-10 md:py-48">
      <div className="mx-auto max-w-[1600px]">
        <h2 id="sobre-title" className="sr-only">
          Sobre
        </h2>
        <ScrollWords
          text={statement}
          className="font-display max-w-[24ch] text-[clamp(1.9rem,4.6vw,4rem)] font-medium leading-[1.12] md:max-w-[28ch]"
        />

        <div className="mt-14 grid gap-10 md:mt-32 md:grid-cols-3 md:gap-10">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 1, delay: i * 0.12, ease: EASE_OUT }}
              className="border-t border-bone/15 pt-6"
              style={{ marginTop: i === 1 ? '0' : undefined }}
            >
              <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 max-w-[38ch] text-bone-dim">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
