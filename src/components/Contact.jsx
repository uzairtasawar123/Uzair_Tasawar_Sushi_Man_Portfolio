import { useState } from 'react'
import { Check, Copy, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { profile } from '../data/profile.js'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

export default function Contact() {
  const { t } = useLanguage()

  const channels = [
    {
      id: 'phone',
      Icon: Phone,
      label: t('contact.phone'),
      value: profile.phone,
      href: profile.phoneHref,
      action: t('contact.call'),
      copyable: profile.phone,
    },
    {
      id: 'whatsapp',
      Icon: MessageCircle,
      label: t('contact.whatsapp'),
      value: profile.whatsapp,
      href: profile.whatsappHref,
      action: t('contact.chat'),
      external: true,
      copyable: profile.whatsapp,
    },
    {
      id: 'email',
      Icon: Mail,
      label: t('contact.email'),
      value: profile.email,
      href: profile.emailHref,
      action: t('contact.write'),
      copyable: profile.email,
    },
    {
      id: 'location',
      Icon: MapPin,
      label: t('contact.location'),
      value: profile.showFullAddress
        ? profile.fullAddress
        : `${profile.city} ${profile.postalCode}, ${profile.country}`,
    },
  ]

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-[26rem] w-[36rem] -translate-x-1/2 rounded-full bg-[var(--accent)] opacity-[0.10] blur-[130px]" />
      </div>

      <div className="container-x">
        <SectionHeading
          eyebrow={t('contact.eyebrow')}
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
          align="center"
          jp="連絡"
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* Channels */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {channels.map((channel, index) => (
              <Reveal key={channel.id} delay={index * 0.07}>
                <ChannelCard channel={channel} />
              </Reveal>
            ))}
          </div>

          {/* Message form */}
          <Reveal delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ChannelCard({ channel }) {
  const { t } = useLanguage()
  const { Icon } = channel
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(channel.copyable)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard blocked (insecure context) — the value is visible anyway.
    }
  }

  return (
    <div className="group flex h-full items-center gap-3.5 rounded-2xl border border-subtle bg-surface-alt p-4 transition-all duration-400 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[var(--shadow-soft)] sm:gap-4 sm:p-5">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-accent transition-transform duration-400 group-hover:scale-110 sm:h-12 sm:w-12">
        <Icon size={20} strokeWidth={1.7} />
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{channel.label}</p>
        {channel.href ? (
          <a
            href={channel.href}
            {...(channel.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
            className="mt-0.5 block break-words text-[0.95rem] font-semibold text-strong transition-colors hover:text-accent"
          >
            {channel.value}
          </a>
        ) : (
          <p className="mt-0.5 break-words text-[0.95rem] font-semibold text-strong">{channel.value}</p>
        )}
      </div>

      {channel.copyable && (
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? t('contact.copied') : t('contact.copy')}
          title={copied ? t('contact.copied') : t('contact.copy')}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-subtle text-muted transition-colors hover:border-[var(--accent)] hover:text-accent"
        >
          {copied ? <Check size={15} strokeWidth={2.2} /> : <Copy size={15} strokeWidth={1.8} />}
        </button>
      )}
    </div>
  )
}

function ContactForm() {
  const { t } = useLanguage()
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setSent(false)
  }

  const validate = () => {
    const next = {}
    if (values.name.trim().length < 2) next.name = t('contact.formErrorName')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) next.email = t('contact.formErrorEmail')
    if (values.message.trim().length < 10) next.message = t('contact.formErrorMessage')
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = (event) => {
    event.preventDefault()
    if (!validate()) return

    const subject = encodeURIComponent(`Portfolio — ${values.name.trim()}`)
    const body = encodeURIComponent(`${values.message.trim()}\n\n—\n${values.name.trim()}\n${values.email.trim()}`)
    window.location.href = `${profile.emailHref}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="rounded-2xl border border-subtle bg-surface-alt p-5 shadow-[var(--shadow-soft)] sm:p-9"
    >
      <h3 className="text-2xl">{t('contact.formTitle')}</h3>

      <div className="mt-7 space-y-5">
        <Field
          id="name"
          label={t('contact.formName')}
          placeholder={t('contact.formNamePlaceholder')}
          value={values.name}
          onChange={update('name')}
          error={errors.name}
        />
        <Field
          id="email"
          type="email"
          label={t('contact.formEmail')}
          placeholder={t('contact.formEmailPlaceholder')}
          value={values.email}
          onChange={update('email')}
          error={errors.email}
        />
        <Field
          id="message"
          as="textarea"
          label={t('contact.formMessage')}
          placeholder={t('contact.formMessagePlaceholder')}
          value={values.message}
          onChange={update('message')}
          error={errors.message}
        />
      </div>

      <button
        type="submit"
        className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 text-[0.95rem] font-semibold text-white shadow-[0_16px_36px_-16px_rgb(240_112_79/1)] transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto"
      >
        {t('contact.formSubmit')}
        <Send size={15} strokeWidth={1.9} className="transition-transform group-hover:translate-x-0.5" />
      </button>

      <p className="mt-4 text-xs font-medium leading-relaxed text-muted">{t('contact.formNote')}</p>

      {sent && (
        <p className="mt-4 rounded-xl bg-[var(--color-matcha-500)]/15 px-4 py-3 text-sm font-medium text-[var(--color-matcha-600)] dark:text-[var(--color-matcha-400)]">
          {t('contact.formSuccess')}
        </p>
      )}
    </form>
  )
}

function Field({ id, label, as = 'input', type = 'text', value, onChange, placeholder, error }) {
  const Tag = as
  const describedBy = error ? `${id}-error` : undefined

  return (
    <div>
      <label htmlFor={id} className="block text-xs font-bold uppercase tracking-[0.14em] text-muted">
        {label}
      </label>
      <Tag
        id={id}
        name={id}
        {...(as === 'input' ? { type } : { rows: 5 })}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`mt-2 w-full resize-y rounded-xl border bg-surface px-4 py-3 text-[0.95rem] text-strong outline-none transition-colors placeholder:text-muted/60 focus:border-[var(--accent)] ${
          error ? 'border-[var(--color-salmon-500)]' : 'border-subtle'
        }`}
      />
      {error && (
        <p id={describedBy} className="mt-1.5 text-xs font-medium text-[var(--color-salmon-500)]">
          {error}
        </p>
      )}
    </div>
  )
}
