import { useLanguage } from '../context/LanguageContext.jsx'
import { stats } from '../data/profile.js'
import { useCountUp } from '../hooks/useCountUp.js'

export default function Stats() {
  const { t } = useLanguage()

  return (
    <section aria-label="Chiffres clés" className="relative border-y border-subtle bg-surface-alt">
      <div className="pattern-waves absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="container-x relative grid grid-cols-2 gap-y-10 py-14 md:grid-cols-4">
        {stats.map((stat) => (
          <StatItem key={stat.id} stat={stat} label={t(`stats.${stat.id}`)} />
        ))}
      </div>
    </section>
  )
}

function StatItem({ stat, label }) {
  const [ref, value] = useCountUp(stat.value)

  return (
    <div ref={ref} className="text-center">
      <p className="font-[family-name:var(--font-display)] text-4xl font-semibold tabular-nums text-strong sm:text-5xl">
        {stat.prefix ?? ''}
        {value.toLocaleString('fr-FR')}
        {stat.suffix ?? ''}
      </p>
      <p className="mt-2 px-2 text-xs font-bold uppercase tracking-[0.14em] text-muted">{label}</p>
    </div>
  )
}
