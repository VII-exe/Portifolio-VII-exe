import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { MagneticAnchor } from '../ui/MagneticAnchor'
import { Logo } from '../ui/Logo'
import { LanguageSwitch } from '../ui/LanguageSwitch'
import { SocialIcon } from '../ui/Icons'
import { nav, activeSocials, linkProps } from '../../data/site'
import { EASE_OUT, scrollToHash, setScrollLocked } from '../../lib/motion'

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [ids])
  return active
}

const ids = nav.map((n) => n.href.slice(1))

export function Header() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids)

  useEffect(() => {
    setScrollLocked(open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    setScrollLocked(false)
    scrollToHash(href)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="pointer-events-none absolute inset-0 h-28 bg-gradient-to-b from-ink via-ink/70 to-transparent" />
      <div className="relative mx-auto flex max-w-[1600px] items-center justify-between px-5 py-5 md:px-10">
        <a href="#inicio" onClick={go('#inicio')} aria-label="VII — início" translate="no" className="block">
          <Logo animated className="h-7 w-auto md:h-8" />
        </a>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-9">
            {nav.map((n) => (
              <li key={n.href}>
                <MagneticAnchor
                  href={n.href}
                  onClick={go(n.href)}
                  aria-current={active === n.href.slice(1) ? 'true' : undefined}
                  className="group relative py-1 text-sm text-bone-dim transition-colors hover:text-bone aria-[current=true]:text-bone"
                >
                  {n.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-wine transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100 group-aria-[current=true]:scale-x-100" />
                </MagneticAnchor>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <LanguageSwitch />
          <ul className="hidden items-center gap-1 md:flex">
            {activeSocials
              .filter((s) => s.icon !== 'instagram')
              .map((s) => (
                <li key={s.label}>
                  <MagneticAnchor href={s.href} {...linkProps(s.href)} aria-label={s.label} className="flex h-9 w-9 items-center justify-center text-bone-dim transition-colors hover:text-bone">
                    <SocialIcon name={s.icon} size={17} />
                  </MagneticAnchor>
                </li>
              ))}
          </ul>
          <button
            type="button"
            className="relative z-[60] -mr-2 p-2 md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="menu-mobile"
            role="dialog"
            aria-label="Menu"
            className="fixed inset-0 z-[55] flex flex-col justify-between bg-ink px-5 pb-10 pt-28 md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
          >
            <div className="mist opacity-80" />
            <ul className="relative">
              {nav.map((n, i) => (
                <m.li
                  key={n.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.7, ease: EASE_OUT }}
                >
                  <a href={n.href} onClick={go(n.href)} className="font-display block py-2 text-5xl font-semibold">
                    {n.label}
                  </a>
                </m.li>
              ))}
            </ul>
            <div className="relative">
              <LanguageSwitch className="mb-4 -ml-2" />
              <ul className="flex gap-6">
                {activeSocials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} {...linkProps(s.href)} aria-label={s.label}>
                      <SocialIcon name={s.icon} size={22} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
