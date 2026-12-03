import { ArrowUpRight } from 'lucide-react'
import { SplitReveal } from '../../components/animations/SplitReveal'
import { Button } from '../../components/ui/Button'
import { SocialIcon } from '../../components/ui/Icons'
import { activeSocials, linkProps } from '../../data/site'

export function Contact() {
  const email = activeSocials.find((s) => s.icon === 'mail')
  return (
    <section id="contato" aria-labelledby="contato-title" className="relative overflow-hidden px-5 pb-24 pt-32 md:px-10 md:pb-32 md:pt-48">
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute -bottom-[0.22em] right-[-0.05em] select-none text-[min(48vw,36rem)] font-bold leading-none text-bordo/25"
      >
        VII
      </span>
      <div className="relative z-10 mx-auto max-w-[1600px]">
        <SplitReveal
          as="h2"
          inView
          text={'Tem uma ideia?\nVamos tirar ela do papel.'}
          className="font-display max-w-[18ch] text-[clamp(2.6rem,8vw,6rem)] font-semibold leading-[0.96]"
        />
        <span id="contato-title" className="sr-only">Contato</span>
        <p className="mt-6 max-w-[46ch] text-lg text-bone-dim">Conte o que você precisa construir.</p>
        {email && (
          <div className="mt-10">
            <Button href={email.href} external={false}>
              Vamos conversar
            </Button>
          </div>
        )}

        {activeSocials.length > 0 && (
        <ul className="mt-20 grid max-w-[900px] border-t border-bone/15 md:mt-28">
          {activeSocials.map((s) => (
            <li key={s.label} className="border-b border-bone/15">
              <a
                href={s.href}
                {...linkProps(s.href)}
                className="group flex items-center justify-between gap-4 py-5 transition-[padding] duration-500 ease-[var(--ease-out-expo)] hover:pl-4"
              >
                <span className="flex items-center gap-4">
                  <span className="text-bone-dim transition-colors group-hover:text-wine">
                    <SocialIcon name={s.icon} />
                  </span>
                  <span className="font-display text-2xl font-medium md:text-3xl">{s.label}</span>
                </span>
                <span className="flex items-center gap-3 text-bone-dim">
                  <span className="mono hidden sm:inline" translate="no">{s.handle}</span>
                  <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            </li>
          ))}
        </ul>
        )}
      </div>
    </section>
  )
}
