import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { SplitReveal } from '../../components/animations/SplitReveal'
import { Button } from '../../components/ui/Button'
import { EASE_OUT } from '../../lib/motion'

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE_OUT },
})

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} id="inicio" aria-labelledby="hero-title" className="relative min-h-[100svh] overflow-hidden">
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-end px-5 pb-10 pt-28 md:px-10 md:pb-20"
      >

        <SplitReveal
          as="h1"
          text="Transformando ideias em experiências digitais."
          delay={0.35}
          className="font-display max-w-[14ch] text-[clamp(2.4rem,8.4vw,6rem)] font-semibold leading-[0.95]"
        />
        <span id="hero-title" className="sr-only">VII — Vinicius Xavier, Desenvolvedor Front-end e UI/UX Designer</span>

        <motion.p {...fade(0.95)} className="mt-5 max-w-[52ch] text-base leading-relaxed text-bone-dim md:text-lg">
          Desenvolvo interfaces digitais que combinam estética, tecnologia e experiência do usuário. Do conceito à
          implementação, transformo ideias em experiências funcionais e visualmente marcantes.
        </motion.p>

        <motion.div {...fade(1.1)} className="mt-6 flex flex-wrap md:mt-9 items-center gap-3">
          <Button href="#projetos">Explorar projetos</Button>
          <Button href="#contato" variant="line">
            Vamos conversar
          </Button>
        </motion.div>

        <motion.a
          {...fade(1.4)}
          href="#sobre"
          aria-label="Rolar para a próxima seção"
          className="mono absolute bottom-6 right-5 hidden items-center gap-3 text-bone-dim md:right-10 md:flex"
        >
          Scroll
          <span className="relative block h-12 w-px overflow-hidden bg-bone/20">
            <span className="absolute inset-x-0 top-0 h-5 animate-[scrollcue_1.8s_var(--ease-out-expo)_infinite] bg-wine" />
          </span>
          <ArrowDown size={14} aria-hidden="true" />
        </motion.a>
      </motion.div>
    </section>
  )
}
