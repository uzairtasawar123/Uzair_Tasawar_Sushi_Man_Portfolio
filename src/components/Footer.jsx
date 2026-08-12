import { ArrowUp, Instagram, Linkedin, Mail, MessageCircle, Phone } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { navSections, profile } from '../data/profile.js'

export default function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  const socials = [
    { href: profile.phoneHref, Icon: Phone, label: t('contact.phone') },
    { href: profile.whatsappHref, Icon: MessageCircle, label: t('contact.whatsapp'), external: true },
    { href: profile.emailHref, Icon: Mail, label: t('contact.email') },
    profile.socials.linkedin && {
      href: profile.socials.linkedin,
      Icon: Linkedin,
      label: 'LinkedIn',
      external: true,
    },
    profile.socials.instagram && {
      href: profile.socials.instagram,
      Icon: Instagram,
      label: 'Instagram',
      external: true,
    },
  ].filter(Boolean)

  return (
    <footer className="relative border-t border-subtle bg-surface-alt">
      <div className="pattern-waves absolute inset-x-0 top-0 h-24 opacity-25" aria-hidden="true" />

      <div className="container-x relative py-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--accent)] text-sm font-semibold text-white">
                {profile.initials}
              </span>
              <div>
                <p
                  translate="no"
                  className="notranslate font-[family-name:var(--font-display)] text-lg font-semibold text-strong"
                >
                  {profile.fullName}
                </p>
                <p className="text-xs font-medium text-muted">{t('footer.tagline')}</p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-body">{t('hero.subtitle')}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map(({ href, Icon, label, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                  className="grid h-10 w-10 place-items-center rounded-full border border-subtle text-body transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-accent"
                >
                  <Icon size={17} strokeWidth={1.8} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <nav aria-label="Footer">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
              {t('meta.menu')}
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 md:grid-cols-1">
              {navSections.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-[0.95rem] font-medium text-body transition-colors hover:text-accent">
                    {t(`nav.${id}`)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact digest */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
              {t('contact.eyebrow')}
            </p>
            <ul className="mt-4 space-y-2.5 text-[0.95rem] font-medium">
              <li>
                <a href={profile.phoneHref} className="text-body transition-colors hover:text-accent">
                  {profile.phone}
                </a>
              </li>
              <li>
                <a href={profile.emailHref} className="break-all text-body transition-colors hover:text-accent">
                  {profile.email}
                </a>
              </li>
              <li className="text-body">
                {profile.city} {profile.postalCode}, {profile.country}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-center justify-between gap-4 border-t border-subtle pt-7 sm:flex-row">
          <p className="text-xs font-medium text-muted">
            © {year} <span translate="no" className="notranslate">{profile.fullName}</span>. {t('footer.rights')}
          </p>
          <div className="flex items-center gap-5">
            <p className="hidden text-xs font-medium text-muted sm:block">{t('footer.builtWith')}</p>
            <a
              href="#home"
              className="inline-flex items-center gap-2 rounded-full border border-subtle px-4 py-2 text-xs font-semibold text-body transition-colors hover:border-[var(--accent)] hover:text-accent"
            >
              <ArrowUp size={14} strokeWidth={1.9} />
              {t('footer.backToTop')}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
