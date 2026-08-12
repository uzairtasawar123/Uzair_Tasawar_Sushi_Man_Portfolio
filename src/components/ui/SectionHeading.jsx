import Reveal from './Reveal.jsx'

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left', jp }) {
  const centered = align === 'center'

  return (
    <div className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      <Reveal>
        <div className={`flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
          <span className="h-px w-8 bg-[var(--accent)]" aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-accent">{eyebrow}</span>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 className="mt-4 text-[2.4rem] leading-[1.08] sm:text-5xl md:text-[3.4rem]">
          {title}
          {jp && (
            <span className="ml-3 align-middle font-[family-name:var(--font-jp)] text-xl text-muted">{jp}</span>
          )}
        </h2>
      </Reveal>

      {subtitle && (
        <Reveal delay={0.14}>
          <p className="mt-4 text-base leading-relaxed text-body sm:text-[1.05rem]">{subtitle}</p>
        </Reveal>
      )}
    </div>
  )
}
