import { Logo } from '../ui/Logo'
import { SocialIcon } from '../ui/Icons'
import { nav, site, activeSocials, linkProps } from '../../data/site'
import { scrollToHash } from '../../lib/motion'

export function Footer() {
  return (
    <footer className="border-t border-bone/10 bg-ink/60 px-5 py-12 md:px-10">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <Logo className="h-9 w-auto" />
          <p className="font-display mt-5 text-xl font-semibold">{site.name}</p>
          <p className="text-sm text-bone-dim">{site.role}</p>
        </div>

        <nav aria-label="Rodapé">
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-sm text-bone-dim">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToHash(n.href)
                  }}
                  className="transition-colors hover:text-bone"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex gap-5">
          {activeSocials.map((s) => (
            <li key={s.label}>
              <a href={s.href} {...linkProps(s.href)} aria-label={s.label} className="text-bone-dim transition-colors hover:text-bone">
                <SocialIcon name={s.icon} size={20} />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mono mx-auto mt-12 max-w-[1600px] text-bone-dim">
        © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
      </p>
    </footer>
  )
}
