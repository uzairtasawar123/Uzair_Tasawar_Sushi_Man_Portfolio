import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { translations } from '../i18n/translations.js'

const STORAGE_KEY = 'ut-portfolio-lang'
const SUPPORTED = ['fr', 'en']

const LanguageContext = createContext(null)

function getInitialLanguage() {
  if (typeof window === 'undefined') return 'fr'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (SUPPORTED.includes(stored)) return stored
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'fr'
}

/** Resolve a dotted key path against the active dictionary. */
function resolve(dictionary, path) {
  return path.split('.').reduce((acc, key) => (acc == null ? undefined : acc[key]), dictionary)
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
    window.localStorage.setItem(STORAGE_KEY, lang)
  }, [lang])

  const t = useCallback(
    (path) => {
      const value = resolve(translations[lang], path)
      if (value !== undefined) return value
      // Fall back to French so a missing English string never renders as a raw key.
      return resolve(translations.fr, path) ?? path
    },
    [lang],
  )

  const toggleLanguage = useCallback(() => {
    setLang((current) => (current === 'fr' ? 'en' : 'fr'))
  }, [])

  const value = useMemo(() => ({ lang, setLang, toggleLanguage, t }), [lang, t, toggleLanguage])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside a LanguageProvider')
  return context
}
