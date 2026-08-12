import { Briefcase, Check, ExternalLink, MapPin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { workplace } from '../data/profile.js'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

const JOBS = ['coteSushi']

export default function Experience() {
  const { t } = useLanguage()

  return (
    <section id="experience" className="section-pad relative bg-surface-alt">
      <div className="container-x">
        <SectionHeading
          eyebrow={t('experience.eyebrow')}
          title={t('experience.title')}
          subtitle={t('experience.subtitle')}
          jp="経歴"
        />

        <div className="relative mt-14">
          {/* Timeline spine */}
          <span
            className="absolute left-[1.15rem] top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-[var(--accent)] via-[var(--border-subtle)] to-transparent sm:block"
            aria-hidden="true"
          />

          {JOBS.map((jobId, index) => {
            const tasks = t(`experience.jobs.${jobId}.tasks`)

            return (
              <Reveal key={jobId} delay={index * 0.1}>
                <article className="relative sm:pl-16">
                  {/* Node */}
                  <span
                    className="absolute left-0 top-1 hidden h-10 w-10 place-items-center rounded-full border border-subtle bg-surface text-accent shadow-[var(--shadow-soft)] sm:grid"
                    aria-hidden="true"
                  >
                    <Briefcase size={17} strokeWidth={1.7} />
                  </span>

                  <div className="overflow-hidden rounded-2xl border border-subtle bg-surface shadow-[var(--shadow-soft)]">
                    <header className="relative border-b border-subtle p-5 sm:p-8">
                      <div className="pattern-waves absolute inset-0 opacity-30" aria-hidden="true" />
                      <div className="relative flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-matcha-500)]/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-matcha-600)] dark:text-[var(--color-matcha-400)]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-matcha-500)]" />
                            {t('experience.current')}
                          </span>
                          <h3 className="mt-3 text-2xl sm:text-3xl">{t(`experience.jobs.${jobId}.role`)}</h3>
                          <p
                            translate="no"
                            className="notranslate mt-1.5 text-base font-medium text-accent sm:text-[1.05rem]"
                          >
                            {t(`experience.jobs.${jobId}.company`)}
                          </p>
                        </div>

                        <div className="text-left sm:text-right">
                          <p className="rounded-full border border-subtle px-3.5 py-1.5 text-xs font-semibold tabular-nums text-body">
                            {t(`experience.jobs.${jobId}.period`)}
                          </p>
                          <a
                            href={workplace.mapsHref}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="mt-3 inline-flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-accent sm:justify-end"
                          >
                            <MapPin size={13} strokeWidth={1.8} className="shrink-0" />
                            {workplace.address}
                            <ExternalLink size={12} strokeWidth={1.8} className="shrink-0" />
                          </a>
                        </div>
                      </div>

                      <p className="relative mt-5 max-w-2xl text-[0.98rem] leading-relaxed text-body sm:text-base">
                        {t(`experience.jobs.${jobId}.summary`)}
                      </p>
                    </header>

                    <ul className="grid gap-x-8 gap-y-4 p-5 sm:grid-cols-2 sm:p-8">
                      {(Array.isArray(tasks) ? tasks : []).map((task) => (
                        <li key={task} className="flex items-start gap-3">
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--accent-soft)] text-accent">
                            <Check size={12} strokeWidth={2.6} />
                          </span>
                          <span className="text-[0.95rem] leading-relaxed text-body">{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
