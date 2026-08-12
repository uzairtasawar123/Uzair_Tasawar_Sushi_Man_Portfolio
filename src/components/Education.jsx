import { Code2, GraduationCap, MapPin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { education } from '../data/profile.js'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

const ICONS = { graduation: GraduationCap, code: Code2 }

export default function Education() {
  const { t } = useLanguage()

  return (
    <section id="education" className="section-pad relative bg-surface-alt">
      <div className="container-x">
        <SectionHeading
          eyebrow={t('education.eyebrow')}
          title={t('education.title')}
          subtitle={t('education.subtitle')}
          jp="学歴"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {education.map((item, index) => {
            const Icon = ICONS[item.icon] ?? GraduationCap
            const base = `education.items.${item.id}`

            return (
              <Reveal key={item.id} delay={index * 0.1}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-subtle bg-surface p-6 shadow-[var(--shadow-soft)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[var(--accent)] sm:p-8">
                  <span
                    className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[var(--accent)] opacity-[0.07] blur-2xl transition-opacity duration-500 group-hover:opacity-[0.16]"
                    aria-hidden="true"
                  />

                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-[var(--accent-soft)] text-accent transition-transform duration-500 group-hover:scale-110">
                      <Icon size={22} strokeWidth={1.6} />
                    </span>

                    {item.ongoing && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-matcha-500)]/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-matcha-600)] dark:text-[var(--color-matcha-400)]">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--color-matcha-500)]" />
                        {t('education.ongoing')}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-6 text-xl leading-snug sm:text-2xl">{t(`${base}.degree`)}</h3>
                  <p className="mt-2 text-base font-medium text-accent">{t(`${base}.school`)}</p>

                  <dl className="mt-6 space-y-2.5 border-t border-subtle pt-5 text-[0.95rem] font-medium">
                    <Row label={t(`${base}.period`)} />
                    <div className="flex items-center gap-2 text-body">
                      <MapPin size={14} strokeWidth={1.8} className="shrink-0 text-muted" />
                      {t(`${base}.location`)}
                    </div>
                    <div className="flex items-center gap-2 text-body">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                      {t(`${base}.field`)}
                    </div>
                  </dl>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Row({ label }) {
  return (
    <div className="flex items-center gap-2 tabular-nums text-body">
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
      {label}
    </div>
  )
}
