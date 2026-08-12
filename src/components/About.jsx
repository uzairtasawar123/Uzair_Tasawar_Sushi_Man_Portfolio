import { CalendarDays, ChefHat, Gauge, MapPin, Quote, Sparkles, Users } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { languages, profile } from '../data/profile.js'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

const CARDS = [
  { id: 'precision', Icon: ChefHat },
  { id: 'speed', Icon: Gauge },
  { id: 'hygiene', Icon: Sparkles },
  { id: 'team', Icon: Users },
]

export default function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="section-pad relative">
      <div className="container-x">
        <SectionHeading eyebrow={t('about.eyebrow')} title={t('about.title')} jp="紹介" />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Narrative */}
          <div>
            <Reveal>
              <p className="font-[family-name:var(--font-display)] text-2xl leading-snug text-strong sm:text-[1.7rem]">
                {t('about.lead')}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-6 text-[0.98rem] leading-relaxed text-body sm:text-base">{t('about.body1')}</p>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-body sm:text-base">{t('about.body2')}</p>
            </Reveal>

            <Reveal delay={0.22}>
              <figure className="relative mt-10 rounded-2xl border border-subtle bg-surface-alt p-6 sm:p-7">
                <Quote
                  size={30}
                  strokeWidth={1.4}
                  className="absolute -top-4 left-6 rounded-full bg-[var(--accent)] p-1.5 text-white"
                  aria-hidden="true"
                />
                <blockquote className="font-[family-name:var(--font-display)] text-xl italic leading-relaxed text-strong">
                  “{t('about.quote')}”
                </blockquote>
                <figcaption translate="no" className="notranslate mt-3 text-sm font-medium text-muted">
                  — {profile.fullName}
                </figcaption>
              </figure>
            </Reveal>

            {/* Trait cards */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {CARDS.map(({ id, Icon }, i) => (
                <Reveal key={id} delay={0.08 * i}>
                  <article className="group h-full rounded-2xl border border-subtle bg-surface-alt p-5 transition-all duration-400 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[var(--shadow-soft)] sm:p-6">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--accent-soft)] text-accent transition-transform duration-400 group-hover:scale-110">
                      <Icon size={20} strokeWidth={1.7} />
                    </span>
                    <h3 className="mt-4 text-lg">{t(`about.cards.${id}.title`)}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-body">{t(`about.cards.${id}.text`)}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Details panel */}
          <Reveal delay={0.15}>
            <aside className="lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-2xl border border-subtle bg-surface-alt">
                <div className="relative border-b border-subtle px-5 py-5 sm:px-7 sm:py-6">
                  <div className="pattern-waves absolute inset-0 opacity-40" aria-hidden="true" />
                  <h3 className="relative text-xl">{t('about.details.title')}</h3>
                </div>

                <dl className="divide-y divide-[var(--border-subtle)]">
                  <DetailRow
                    Icon={CalendarDays}
                    label={t('about.details.birth')}
                    value={profile.birthDateDisplay}
                  />
                  <DetailRow
                    Icon={MapPin}
                    label={t('about.details.location')}
                    value={
                      profile.showFullAddress
                        ? profile.fullAddress
                        : `${profile.city} ${profile.postalCode}, ${profile.country}`
                    }
                  />
                  <DetailRow Icon={ChefHat} label={t('about.details.role')} value={t('about.details.roleValue')} />
                </dl>

                <div className="px-5 py-5 sm:px-7 sm:py-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
                    {t('about.details.languagesLabel')}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {languages.map((language) => (
                      <li key={language.id}>
                        <div className="flex items-baseline justify-between gap-3 text-sm">
                          <span className="font-medium text-body">{t(`skills.langs.${language.id}`)}</span>
                          <span className="tabular-nums text-xs font-semibold text-muted">{language.level}%</span>
                        </div>
                        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--border-subtle)]">
                          <div
                            className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-1000 ease-out"
                            style={{ width: `${language.level}%` }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function DetailRow({ Icon, label, value }) {
  return (
    <div className="flex items-start gap-4 px-5 py-4 sm:px-7 sm:py-5">
      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-accent">
        <Icon size={17} strokeWidth={1.7} />
      </span>
      <div className="min-w-0">
        <dt className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{label}</dt>
        <dd className="mt-1 break-words text-[0.95rem] font-medium text-strong">{value}</dd>
      </div>
    </div>
  )
}
