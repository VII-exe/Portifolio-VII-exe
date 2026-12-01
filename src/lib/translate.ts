import { useSyncExternalStore } from 'react'

/**
 * Tradução PT → EN pelo Google Website Translator oficial (gratuito, sem chave).
 * O português é o idioma original; nada de conteúdo duplicado.
 *
 *  - O script oficial só é carregado sob demanda (quando o usuário escolhe EN) ou, se o cookie
 *    `googtrans` já indica EN (visita anterior), de forma ociosa depois do load.
 *  - O widget padrão fica fora da tela (nunca com display:none, senão não funciona) e o
 *    seletor próprio aciona o <select class="goog-te-combo"> programaticamente.
 *  - O idioma exibido vem do estado real (classe `translated-ltr` no <html> e cookie
 *    `googtrans`), não do último clique.
 *  - Voltar ao português: tenta o próprio combo; se o widget não reverter, limpa o cookie e
 *    recarrega a página (último recurso).
 */
export type Lang = 'pt' | 'en'
export type TranslateStatus = 'idle' | 'loading' | 'error'

interface State {
  lang: Lang
  status: TranslateStatus
}

const SCRIPT_ID = 'google-translate-script'
const HOLDER_ID = 'google_translate_element'
const CB = 'googleTranslateElementInit'

// O Google troca o atributo lang do <html> (ao reverter vira "auto"): guardamos o original.
const originalHtmlLang = typeof document !== 'undefined' ? document.documentElement.lang || 'pt-BR' : 'pt-BR'

let state: State = { lang: 'pt', status: 'idle' }
const listeners = new Set<() => void>()
let widgetPromise: Promise<void> | null = null
let observer: MutationObserver | null = null

const emit = (next: Partial<State>) => {
  state = { ...state, ...next }
  listeners.forEach((l) => l())
}

/** Cookie do Google: "/pt/en" quando a tradução para inglês está ativa. */
function cookieLang(): Lang {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=([^;]*)/)
  return m && decodeURIComponent(m[1]).endsWith('/en') ? 'en' : 'pt'
}

const domTranslated = () =>
  document.documentElement.classList.contains('translated-ltr') ||
  document.documentElement.classList.contains('translated-rtl')

function clearCookie() {
  const host = location.hostname
  const past = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'
  document.cookie = past
  document.cookie = `${past}; domain=${host}`
  document.cookie = `${past}; domain=.${host}`
}

function loadWidget(): Promise<void> {
  if (widgetPromise) return widgetPromise
  widgetPromise = new Promise<void>((resolve, reject) => {
    if (!document.getElementById(HOLDER_ID)) {
      const holder = document.createElement('div')
      holder.id = HOLDER_ID
      holder.setAttribute('aria-hidden', 'true')
      holder.setAttribute('translate', 'no')
      // fora da tela, mas renderizado (display:none impediria o widget de funcionar)
      holder.style.cssText = 'position:absolute;left:-9999px;top:0;width:1px;height:1px;overflow:hidden'
      document.body.appendChild(holder)
    }
    ;(window as unknown as Record<string, unknown>)[CB] = () => {
      const g = (window as unknown as { google?: { translate?: { TranslateElement?: new (o: object, id: string) => unknown } } })
        .google
      if (!g?.translate?.TranslateElement) {
        reject(new Error('Google Translate indisponível'))
        return
      }
      new g.translate.TranslateElement({ pageLanguage: 'pt', includedLanguages: 'en,pt', autoDisplay: false }, HOLDER_ID)
      resolve()
    }
    const s = document.createElement('script')
    s.id = SCRIPT_ID
    s.src = `https://translate.google.com/translate_a/element.js?cb=${CB}`
    s.async = true
    s.onerror = () => reject(new Error('Falha ao carregar o Google Translate'))
    document.head.appendChild(s)
  }).catch((e) => {
    widgetPromise = null
    throw e
  })
  return widgetPromise
}

function waitFor<T>(get: () => T | null | undefined | false, timeout: number): Promise<T | null> {
  return new Promise((resolve) => {
    const t0 = performance.now()
    const tick = () => {
      const v = get()
      if (v) return resolve(v)
      if (performance.now() - t0 > timeout) return resolve(null)
      setTimeout(tick, 120)
    }
    tick()
  })
}

const combo = () => document.querySelector<HTMLSelectElement>('select.goog-te-combo')

function setCombo(value: string) {
  const c = combo()
  if (!c) return false
  c.value = value
  c.dispatchEvent(new Event('change', { bubbles: true }))
  return true
}

function sync() {
  const lang: Lang = domTranslated() ? 'en' : 'pt'
  if (lang === 'pt' && document.documentElement.lang !== originalHtmlLang) document.documentElement.lang = originalHtmlLang
  if (lang !== state.lang) emit({ lang, status: 'idle' })
}

function watchDom() {
  if (observer) return
  observer = new MutationObserver(sync)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
}

export async function setLanguage(target: Lang): Promise<void> {
  if (target === state.lang && state.status !== 'loading') return
  emit({ status: 'loading' })
  try {
    await loadWidget()
    watchDom()
    const c = await waitFor(combo, 10000)
    if (!c) throw new Error('Seletor do Google não apareceu')
    // O combo aparece antes do widget terminar de ligar seus handlers: se o primeiro "change"
    // se perder, tenta de novo (até 5 vezes) em vez de assumir que funcionou.
    const attempt = async (value: string, done: () => boolean, perTry: number) => {
      for (let i = 0; i < 5; i++) {
        setCombo(value)
        if (await waitFor(done, perTry)) return true
      }
      return false
    }
    if (target === 'en') {
      const ok = await attempt('en', domTranslated, 3500)
      if (!ok) throw new Error('Tradução não aplicada')
      emit({ lang: 'en', status: 'idle' })
    } else {
      const back = await attempt('pt', () => !domTranslated(), 2500)
      if (!back) {
        // o widget não reverteu: limpa o cookie e recarrega (último recurso)
        clearCookie()
        location.reload()
        return
      }
      clearCookie()
      document.documentElement.lang = originalHtmlLang
      emit({ lang: 'pt', status: 'idle' })
    }
  } catch {
    emit({ status: 'error', lang: domTranslated() ? 'en' : 'pt' })
  }
}

/** Chamado uma vez no início: se uma visita anterior deixou EN ativo, reaplica de forma ociosa. */
export function restoreLanguage() {
  if (typeof window === 'undefined') return
  if (cookieLang() === 'en') {
    emit({ lang: 'en', status: 'loading' })
    const run = () =>
      loadWidget()
        .then(() => {
          watchDom()
          return waitFor(domTranslated, 12000)
        })
        .then((ok) => emit(ok ? { lang: 'en', status: 'idle' } : { lang: 'pt', status: 'error' }))
        .catch(() => emit({ lang: 'pt', status: 'error' }))
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void })
      .requestIdleCallback
    // com timeout: o fundo animado mantém a página ocupada e o ocioso puro poderia nunca chegar
    if (ric) ric(run, { timeout: 2000 })
    else setTimeout(run, 1200)
  }
}

const subscribe = (cb: () => void) => {
  listeners.add(cb)
  return () => listeners.delete(cb)
}
const snapshot = () => state

export function useLanguage() {
  return useSyncExternalStore(subscribe, snapshot, snapshot)
}
