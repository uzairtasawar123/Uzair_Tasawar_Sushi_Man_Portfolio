import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { specialties } from '../data/profile.js'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import SmartImage from './ui/SmartImage.jsx'

const FILTERS = ['all', 'sushi', 'bowl', 'chaud', 'base']

export default function Specialties() {
  const { t } = useLanguage()
  const [filter, setFilter] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const visible = useMemo(
    () => (filter === 'all' ? specialties : specialties.filter((dish) => dish.tag === filter)),
    [filter],
  )

  const ticker = t('specialties.ticker')

  const close = () => setLightboxIndex(null)
  const step = (delta) =>
    setLightboxIndex((current) => (current === null ? null : (current + delta + visible.length) % visible.length))

  useEffect(() => {
    if (lightboxIndex === null) return
    const onKey = (event) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightboxIndex, visible.length])

  const active = lightboxIndex === null ? null : visible[lightboxIndex]

  return (
    <section id="specialties" className="section-pad relative overflow-hidden">
      <div className="container-x">
        <SectionHeading
          eyebrow={t('specialties.eyebrow')}
          title={t('specialties.title')}
          subtitle={t('specialties.subtitle')}
          jp="品書き"
        />

        {/* Filters */}
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-2">
            {FILTERS.map((key) => {
              const isActive = filter === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  aria-pressed={isActive}
                  className={`relative rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                    isActive
                      ? 'border-[var(--accent)] text-white'
                      : 'border-subtle text-body hover:border-[var(--accent)] hover:text-accent'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-[var(--accent)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{t(`specialties.filters.${key}`)}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Grid */}
        <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((dish, index) => (
              <motion.li
                key={dish.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-subtle bg-surface-alt text-left shadow-[var(--shadow-soft)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[var(--accent)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <SmartImage
                      localSrc={dish.local}
                      src={dish.image}
                      accent={dish.accent}
                      alt={t(`specialties.items.${dish.id}.name`)}
                      label={t(`specialties.items.${dish.id}.name`)}
                      className="h-full w-full"
                      imgClassName="group-hover:scale-[1.07]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95"
                      aria-hidden="true"
                    />
                    <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-black/40 text-white opacity-80 backdrop-blur transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100">
                      <Expand size={15} strokeWidth={1.9} />
                    </span>
                    <span className="absolute bottom-3 left-4 font-[family-name:var(--font-jp)] text-sm text-white/85">
                      {t(`specialties.items.${dish.id}.jp`)}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="text-xl leading-snug transition-colors duration-300 group-hover:text-accent">
                      {t(`specialties.items.${dish.id}.name`)}
                    </h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-body">
                      {t(`specialties.items.${dish.id}.description`)}
                    </p>
                    <span className="mt-4 inline-block rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                      {t(`specialties.filters.${dish.tag}`)}
                    </span>
                  </div>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      {/* Marquee of every dish name */}
      <div className="relative mt-16 overflow-hidden border-y border-subtle bg-surface-alt py-5 sm:mt-20">
        <div className="flex w-max animate-marquee gap-6 will-change-transform sm:gap-8">
          {[...ticker, ...ticker].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex shrink-0 items-center gap-6 whitespace-nowrap font-[family-name:var(--font-display)] text-lg text-strong sm:gap-8 sm:text-xl"
            >
              {item}
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            </span>
          ))}
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--surface-alt)] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--surface-alt)] to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[70] grid place-items-center overflow-y-auto p-4 py-8 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={t(`specialties.items.${active.id}.name`)}
          >
            <div className="absolute inset-0 bg-black/85 backdrop-blur-md" onClick={close} aria-hidden="true" />

            <motion.div
              key={active.id}
              initial={{ scale: 0.94, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative my-auto w-full max-w-4xl overflow-hidden rounded-2xl bg-surface-alt shadow-2xl"
            >
              <div className="grid md:grid-cols-[1.25fr_1fr]">
                <SmartImage
                  localSrc={active.local}
                  src={active.image}
                  accent={active.accent}
                  alt={t(`specialties.items.${active.id}.name`)}
                  label={t(`specialties.items.${active.id}.name`)}
                  loading="eager"
                  className="aspect-[4/3] w-full md:aspect-auto md:h-full"
                />
                <div className="flex flex-col justify-center p-6 sm:p-9">
                  <span className="font-[family-name:var(--font-jp)] text-sm text-accent">
                    {t(`specialties.items.${active.id}.jp`)}
                  </span>
                  <h3 className="mt-2 text-2xl leading-tight sm:text-3xl">
                    {t(`specialties.items.${active.id}.name`)}
                  </h3>
                  <p className="mt-4 text-[0.98rem] leading-relaxed text-body">
                    {t(`specialties.items.${active.id}.description`)}
                  </p>
                  <span className="mt-6 inline-block w-fit rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                    {t(`specialties.filters.${active.tag}`)}
                  </span>

                  <div className="mt-8 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="Précédent"
                      className="grid h-10 w-10 place-items-center rounded-full border border-subtle text-body transition-colors hover:border-[var(--accent)] hover:text-accent"
                    >
                      <ChevronLeft size={18} strokeWidth={1.8} />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="Suivant"
                      className="grid h-10 w-10 place-items-center rounded-full border border-subtle text-body transition-colors hover:border-[var(--accent)] hover:text-accent"
                    >
                      <ChevronRight size={18} strokeWidth={1.8} />
                    </button>
                    <span className="ml-2 text-xs tabular-nums text-muted">
                      {lightboxIndex + 1} / {visible.length}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={close}
                aria-label={t('meta.close')}
                className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-black/45 text-white backdrop-blur transition-colors hover:bg-[var(--accent)]"
              >
                <X size={18} strokeWidth={1.9} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
