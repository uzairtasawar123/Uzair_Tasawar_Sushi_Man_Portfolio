import { motion, useReducedMotion } from 'framer-motion'
import {
  ListChecks,
  Salad,
  Slice,
  Sparkles,
  Timer,
  Users,
  Utensils,
  Wheat,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { languages, skills } from '../data/profile.js'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

const ICONS = {
  utensils: Utensils,
  knife: Slice,
  wheat: Wheat,
  salad: Salad,
  sparkles: Sparkles,
  timer: Timer,
  users: Users,
  listChecks: ListChecks,
}

export default function Skills() {
  const { t } = useLanguage()
  const tools = t('skills.tools')

  return (
    <section id="skills" className="section-pad relative">
      <div className="container-x">
        <SectionHeading
          eyebrow={t('skills.eyebrow')}
          title={t('skills.title')}
          subtitle={t('skills.subtitle')}
          jp="技術"
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          {/* Craft meters */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
              {t('skills.craftTitle')}
            </h3>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {skills.map((skill, index) => {
                const Icon = ICONS[skill.icon] ?? Utensils
                return (
                  <Reveal key={skill.id} delay={index * 0.05}>
                    <SkillMeter
                      Icon={Icon}
                      label={t(`skills.items.${skill.id}`)}
                      level={skill.level}
                      delay={index * 0.05}
                    />
                  </Reveal>
                )
              })}
            </div>
          </div>

          {/* Side column */}
          <div className="space-y-8">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-subtle bg-surface-alt p-5 sm:p-7">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
                  {t('skills.languagesTitle')}
                </h3>
                <ul className="mt-5 space-y-4">
                  {languages.map((language) => (
                    <li key={language.id}>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-[0.95rem] font-medium text-strong">
                          {t(`skills.langs.${language.id}`)}
                        </span>
                      </div>
                      <div className="mt-2 flex gap-1" aria-hidden="true">
                        {Array.from({ length: 5 }).map((_, dot) => (
                          <span
                            key={dot}
                            className={`h-1.5 flex-1 rounded-full ${
                              dot < Math.round(language.level / 20)
                                ? 'bg-[var(--accent)]'
                                : 'bg-[var(--border-subtle)]'
                            }`}
                          />
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="rounded-2xl border border-subtle bg-surface-alt p-5 sm:p-7">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
                  {t('skills.toolsTitle')}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {(Array.isArray(tools) ? tools : []).map((tool) => (
                    <li
                      key={tool}
                      className="rounded-full border border-subtle px-3.5 py-1.5 text-sm font-medium text-body transition-colors hover:border-[var(--accent)] hover:text-accent"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

function SkillMeter({ Icon, label, level, delay }) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="group rounded-2xl border border-subtle bg-surface-alt p-5 transition-colors duration-400 hover:border-[var(--accent)]">
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-accent transition-transform duration-400 group-hover:scale-110">
          <Icon size={17} strokeWidth={1.7} />
        </span>
        <span className="flex-1 text-[0.95rem] font-semibold text-strong">{label}</span>
        <span className="text-xs font-bold tabular-nums text-muted">{level}%</span>
      </div>

      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[var(--border-subtle)]">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[var(--color-salmon-500)] to-[var(--color-salmon-300)]"
          initial={reduceMotion ? { width: `${level}%` } : { width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  )
}
