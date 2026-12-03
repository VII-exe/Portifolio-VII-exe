import { lazy, Suspense, useEffect } from 'react'
import { LazyMotion, domAnimation } from 'motion/react'
import { Header } from './components/navigation/Header'
import { ScrollProgress } from './components/navigation/ScrollProgress'
import { Footer } from './components/layout/Footer'
import { Hero } from './sections/Hero/Hero'
import { About } from './sections/About/About'
import { Skills } from './sections/Skills/Skills'
import { Projects } from './sections/Projects/Projects'
import { Contact } from './sections/Contact/Contact'
import { initSmoothScroll } from './lib/motion'
import { useReducedMotionPref } from './hooks/useMediaQuery'
import { restoreLanguage } from './lib/translate'

// O fundo WebGL vai em chunk próprio: não pesa no JS inicial. Enquanto carrega, o gradiente CSS já está lá.
const Backdrop = lazy(() => import('./components/background/Backdrop').then((m) => ({ default: m.Backdrop })))

export default function App() {
  const reduced = useReducedMotionPref()

  useEffect(() => {
    restoreLanguage()
  }, [])

  useEffect(() => {
    if (reduced) return
    return initSmoothScroll()
  }, [reduced])

  return (
    <LazyMotion features={domAnimation}>
      <Suspense fallback={<div aria-hidden="true" translate="no" className="backdrop" />}>
        <Backdrop />
      </Suspense>
      <div className="app-layer">
      <a href="#conteudo" className="skip-link">
        Ir para o conteúdo
      </a>
      <ScrollProgress />
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      </div>
    </LazyMotion>
  )
}
