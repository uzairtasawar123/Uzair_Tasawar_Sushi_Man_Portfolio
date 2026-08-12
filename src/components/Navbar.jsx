import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Languages, Menu, Moon, Sun, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'
import { useScrollSpy } from '../hooks/useScrollSpy.js'
import { navSections, profile } from '../data/profile.js'

export default function Navbar() {
  const { t, lang, toggleLanguage } = useLanguage()
  const { isDark, toggleTheme } = useTheme()
  const activeId = useScrollSpy(navSections)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const links = navSections.map((id) => ({ id, label: t(`nav.${id}`) }))

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--accent)] focus:px-5 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {t('meta.skipToContent')}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-subtle bg-[var(--surface)]/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="container-x flex h-[4.25rem] items-center justify-between gap-2 sm:h-[4.5rem] sm:gap-4">
          {/* Wordmark */}
          <a href="#home" className="group flex items-center gap-2.5 sm:gap-3" aria-label={profile.fullName}>
            <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-sm font-semibold tracking-wide text-white shadow-[0_8px_20px_-8px_rgb(240_112_79/0.9)]">
              {profile.initials}
              <span className="absolute inset-0 rounded-full ring-1 ring-white/25" aria-hidden="true" />
            </span>
            <span className="hidden leading-tight sm:block">
              <span
                translate="no"
                className="notranslate block font-[family-name:var(--font-display)] text-[1.05rem] font-semibold text-strong"
              >
                {profile.fullName}
              </span>
              <span className="block text-xs font-medium uppercase tracking-[0.18em] text-muted">
                {t('hero.badgeRole')}
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 ${
                    activeId === id ? 'text-strong' : 'text-body hover:text-strong'
                  }`}
                >
                  {activeId === id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-[var(--accent-soft)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{label}</span>
                </a>
              </li>
            ))}
          </ul>

          {/* Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t('meta.switchTo')}
              title={t('meta.switchTo')}
              className="flex h-10 items-center gap-1.5 rounded-full border border-subtle px-2.5 text-xs font-bold tracking-wide text-body transition-colors hover:border-[var(--accent)] hover:text-accent sm:px-3"
            >
              <Languages size={15} strokeWidth={1.8} />
              {lang.toUpperCase()}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? t('meta.themeLight') : t('meta.themeDark')}
              title={isDark ? t('meta.themeLight') : t('meta.themeDark')}
              className="grid h-10 w-10 place-items-center rounded-full border border-subtle text-body transition-colors hover:border-[var(--accent)] hover:text-accent"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? 'sun' : 'moon'}
                  initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.25 }}
                  className="grid place-items-center"
                >
                  {isDark ? <Sun size={17} strokeWidth={1.8} /> : <Moon size={17} strokeWidth={1.8} />}
                </motion.span>
              </AnimatePresence>
            </button>

            <a
              href="#contact"
              className="hidden rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white shadow-[0_10px_26px_-12px_rgb(240_112_79/0.95)] transition-transform duration-300 hover:-translate-y-0.5 md:inline-block"
            >
              {t('nav.contact')}
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t('meta.menu')}
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-full border border-subtle text-body transition-colors hover:border-[var(--accent)] hover:text-accent lg:hidden"
            >
              <Menu size={18} strokeWidth={1.8} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div
              className="absolute inset-0 bg-black/55 backdrop-blur-sm"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={t('meta.menu')}
              className="absolute right-0 top-0 flex h-full w-[min(20rem,86vw)] flex-col bg-surface-alt p-6 shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            >
              <div className="flex items-center justify-between">
                <span className="font-[family-name:var(--font-display)] text-xl text-strong">
                  {profile.firstName}
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={t('meta.close')}
                  className="grid h-10 w-10 place-items-center rounded-full border border-subtle text-body transition-colors hover:border-[var(--accent)] hover:text-accent"
                >
                  <X size={18} strokeWidth={1.8} />
                </button>
              </div>

              <ul className="mt-10 flex flex-col gap-1">
                {links.map(({ id, label }, i) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.1, duration: 0.4 }}
                  >
                    <a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      className={`flex items-baseline gap-3 rounded-xl px-3 py-3 text-lg transition-colors ${
                        activeId === id
                          ? 'bg-[var(--accent-soft)] text-accent'
                          : 'text-body hover:bg-[var(--accent-soft)] hover:text-strong'
                      }`}
                    >
                      <span className="text-[0.7rem] tabular-nums text-muted">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-auto rounded-full bg-[var(--accent)] px-5 py-3 text-center text-sm font-medium text-white"
              >
                {t('hero.ctaPrimary')}
              </a>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
