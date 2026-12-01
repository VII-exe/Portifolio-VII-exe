import { setLanguage, useLanguage, type Lang } from '../../lib/translate'

const options: { lang: Lang; label: string }[] = [
  { lang: 'pt', label: 'PT' },
  { lang: 'en', label: 'EN' },
]

/** Seletor PT / EN discreto. Os rótulos não são traduzidos (translate="no"). */
export function LanguageSwitch({ className = '' }: { className?: string }) {
  const { lang, status } = useLanguage()
  return (
    <div role="group" aria-label="Idioma" className={`mono inline-flex items-center ${className}`}>
      {options.map((o, i) => {
        const active = lang === o.lang
        return (
          <span key={o.lang} className="inline-flex items-center">
            {i > 0 && (
              <span aria-hidden="true" className="px-0.5 text-bone-dim">
                /
              </span>
            )}
            <button
              type="button"
              lang={o.lang}
              translate="no"
              aria-pressed={active}
              onClick={() => void setLanguage(o.lang)}
              className={`relative inline-flex min-h-11 min-w-11 items-center justify-center px-1.5 transition-colors md:min-h-8 md:min-w-8 ${
                active ? 'font-bold text-bone' : 'font-normal text-bone-dim hover:text-bone'
              }`}
            >
              {o.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-1.5 bottom-1.5 h-px bg-bone transition-opacity md:bottom-1 ${active ? 'opacity-100' : 'opacity-0'}`}
              />
            </button>
          </span>
        )
      })}
      <span role="status" aria-live="polite" className="sr-only" translate="no">
        {status === 'loading' ? 'Traduzindo…' : status === 'error' ? 'Não foi possível traduzir agora.' : ''}
      </span>
    </div>
  )
}
