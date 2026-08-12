import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, MapPin, Phone, Sparkles } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { profile, workplace } from '../data/profile.js'
import SmartImage from './ui/SmartImage.jsx'

const HERO_PHOTO = 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1400&q=85'

export default function Hero() {
  const { t } = useLanguage()
  const reduceMotion = useReducedMotion()

  const fadeUp = (delay) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] },
        }

  return (
    <section id="home" className="relative isolate overflow-hidden pt-[4.5rem]">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -left-40 top-[-12rem] h-[34rem] w-[34rem] rounded-full bg-[var(--accent)] opacity-[0.13] blur-[130px]" />
        <div className="absolute -right-32 top-24 h-[26rem] w-[26rem] rounded-full bg-[var(--color-matcha-500)] opacity-[0.10] blur-[120px]" />
        <div className="pattern-waves absolute inset-x-0 bottom-0 h-52 opacity-50" />
        <div className="grain-overlay absolute inset-0 opacity-[0.035] mix-blend-overlay" />
      </div>

      <div className="container-x grid items-center gap-12 py-12 sm:gap-14 sm:py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-28">
        {/* ---------------------------------------------------------- copy */}
        <div>
          <motion.div
            {...fadeUp(0.05)}
            className="inline-flex items-center gap-2.5 rounded-full border border-subtle bg-surface-alt/70 px-4 py-1.5 text-xs font-medium backdrop-blur sm:text-sm"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-matcha-500)] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-matcha-500)]" />
            </span>
            <span className="text-body">{t('hero.availability')}</span>
          </motion.div>

          <motion.p
            {...fadeUp(0.12)}
            className="mt-7 text-xs font-bold uppercase tracking-[0.24em] text-accent sm:tracking-[0.28em]"
          >
            {t('hero.kicker')}
          </motion.p>

          <motion.h1
            {...fadeUp(0.18)}
            className="mt-4 font-[family-name:var(--font-display)] text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.02em] sm:text-7xl lg:text-[5.2rem]"
          >
            <span className="block">{t('hero.titleLine1')}</span>
            <span className="block">{t('hero.titleLine2')}</span>
            <span className="relative inline-block">
              <span className="relative z-10 italic text-accent">{t('hero.titleLine3')}</span>
              <svg
                className="absolute -bottom-2 left-0 z-0 w-full"
                height="14"
                viewBox="0 0 240 14"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9.5C48 3.5 96 2.5 142 5.5c34 2.2 66 4.6 96 1"
                  stroke="currentColor"
                  className="text-[var(--accent)]"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.42"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p {...fadeUp(0.26)} className="mt-7 max-w-xl text-base leading-relaxed text-body sm:text-[1.1rem]">
            {t('hero.subtitle')}
          </motion.p>

          <motion.div {...fadeUp(0.34)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-[0.95rem] font-semibold text-white shadow-[0_18px_40px_-18px_rgb(240_112_79/1)] transition-transform duration-300 hover:-translate-y-0.5 sm:px-7"
            >
              {t('hero.ctaPrimary')}
              <Sparkles size={16} strokeWidth={1.9} className="transition-transform group-hover:rotate-12" />
            </a>
            <a
              href="#specialties"
              className="inline-flex items-center gap-2 rounded-full border-2 border-subtle px-6 py-3.5 text-[0.95rem] font-semibold text-strong transition-colors duration-300 hover:border-[var(--accent)] hover:text-accent sm:px-7"
            >
              {t('hero.ctaSecondary')}
            </a>
          </motion.div>

          <motion.div
            {...fadeUp(0.42)}
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-body"
          >
            <a href={profile.phoneHref} className="inline-flex items-center gap-2 transition-colors hover:text-accent">
              <Phone size={15} strokeWidth={1.8} />
              {profile.phone}
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin size={15} strokeWidth={1.8} />
              {profile.city}, {profile.country}
            </span>
          </motion.div>
        </div>

        {/* --------------------------------------------------------- visual */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          {/* Portrait / signature dish */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-subtle shadow-[var(--shadow-lift)]">
            <SmartImage
              localSrc={profile.photo}
              src={HERO_PHOTO}
              alt={`${profile.fullName} — ${t('hero.badgeRole')}`}
              accent="salmon"
              label={profile.fullName}
              loading="eager"
              className="h-full w-full"
              imgClassName="hover:scale-[1.04]"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p translate="no" className="notranslate font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
                {profile.fullName}
              </p>
              <p className="mt-1 text-sm text-white/75">
                {t('hero.badgeRole')} · <span translate="no" className="notranslate">{workplace.name}</span>{' '}
                {workplace.city}
              </p>
            </div>
            <span className="absolute right-5 top-5 rounded-full bg-black/45 px-3 py-1 font-[family-name:var(--font-jp)] text-sm text-white/90 backdrop-blur">
              {t('hero.jp')}
            </span>
          </div>

          {/* Floating badge — years / since */}
          <motion.div
            animate={reduceMotion ? {} : { y: [0, -12, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-4 top-10 hidden whitespace-nowrap rounded-2xl border border-subtle bg-surface-raised px-4 py-3 shadow-[var(--shadow-lift)] sm:block"
          >
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">{t('hero.badgeSince')}</p>
            <p
              translate="no"
              className="notranslate mt-0.5 font-[family-name:var(--font-display)] text-lg font-semibold text-strong"
            >
              {workplace.name}
            </p>
          </motion.div>

          {/* Floating badge — knife/craft */}
          <motion.div
            animate={reduceMotion ? {} : { y: [0, 10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            className="absolute -bottom-6 -right-3 hidden items-center gap-3 rounded-2xl border border-subtle bg-surface-raised px-4 py-3 shadow-[var(--shadow-lift)] sm:flex"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-accent">
              <Sparkles size={18} strokeWidth={1.8} />
            </span>
            <div>
              <p className="text-base font-bold text-strong">20+</p>
              <p className="text-xs font-semibold text-muted">{t('stats.dishes')}</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        {...fadeUp(0.6)}
        className="container-x mb-10 hidden items-center gap-3 text-xs uppercase tracking-[0.24em] text-muted transition-colors hover:text-accent md:flex"
      >
        <ArrowDown size={15} className="animate-bounce" strokeWidth={1.8} />
        {t('hero.scroll')}
      </motion.a>
    </section>
  )
}
