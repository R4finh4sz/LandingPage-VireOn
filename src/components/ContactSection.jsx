import React, { useEffect, useState } from 'react'
import { Check, MessageCircle } from 'lucide-react'
import { buildWhatsAppLink } from '../lib/branding'
import { Corners, Cta, Reveal, WRAP } from './ui'
import { contactSchema, formatPhone } from '../validation/contactForm'

const ERROR = '#ff6b6b'

function Field({ label, name, value, onChange, placeholder, type = 'text', error }) {
  return (
    <div>
      <label htmlFor={name} className="block font-mono text-sm uppercase tracking-[0.12em] text-mute">{label}</label>
      <div className="group relative">
        <input
          id={name}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full border-0 border-b bg-transparent px-0 py-3 text-base text-white transition-colors focus-visible:outline-none"
          style={{ borderBottomColor: error ? ERROR : '#2b3a52' }}
        />
        <span aria-hidden="true" className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-signal transition-transform duration-500 group-focus-within:scale-x-100" />
      </div>
      {error && <p id={`${name}-error`} role="alert" className="mt-2 text-sm" style={{ color: ERROR }}>{error}</p>}
    </div>
  )
}

export default function ContactSection() {
  const [form, setForm] = useState({ nome: '', empresa: '', whatsapp: '', segmento: '' })
  const [errors, setErrors] = useState({})
  const [justSent, setJustSent] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: name === 'whatsapp' ? formatPhone(value) : value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const result = contactSchema.safeParse(form)

    if (!result.success) {
      const nextErrors = {}
      for (const issue of result.error.issues) {
        const field = issue.path[0]
        if (typeof field === 'string' && !nextErrors[field]) nextErrors[field] = issue.message
      }
      setErrors(nextErrors)
      return
    }

    window.open(buildWhatsAppLink({ ...result.data, whatsapp: form.whatsapp }), '_blank', 'noopener,noreferrer')
    setJustSent(true)
    setErrors({})
  }

  useEffect(() => {
    if (!justSent) return undefined
    const t = setTimeout(() => setJustSent(false), 5000)
    return () => clearTimeout(t)
  }, [justSent])

  return (
    <section id="contato" className="relative isolate overflow-hidden border-t border-edge py-20 md:py-28">
      <div aria-hidden="true" className="grid-bg absolute inset-0 -z-10 opacity-70" />

      <div className={`${WRAP} grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-20`}>
        <Reveal>
          <div className="mb-6 flex items-center gap-4 font-mono text-sm uppercase tracking-[0.18em] text-mute">
            <span className="text-accent-soft">05</span>
            <span>Contato</span>
          </div>
          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl">
            Vamos conversar sobre <span className="text-signal">sua empresa?</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-mute md:text-lg">
            Conte como sua empresa funciona e o que você gostaria de melhorar. Esse é o primeiro passo do diagnóstico.
          </p>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-mute">
            Preencha os dados para preparar a mensagem. O WhatsApp abrirá em outra aba para você revisar e enviar.
          </p>

          <ul className="mt-10 max-w-lg border-t border-edge">
            {['Diagnóstico inicial gratuito', 'Plano personalizado para sua empresa', 'Suporte contínuo pós-entrega', 'Resultados mensuráveis desde o início'].map((item, i) => (
              <li key={item} className="flex items-center gap-4 border-b border-edge py-4 text-base text-white">
                <span className="font-mono text-sm text-accent-soft">{String(i + 1).padStart(2, '0')}</span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative border border-edge-strong bg-panel/90 backdrop-blur-sm">
            <Corners />
            <div className="flex items-center justify-between border-b border-edge px-6 py-4 font-mono text-sm text-mute sm:px-8">
              <span>diagnostico_gratuito</span>
              <span className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 animate-ping2 rounded-full bg-signal" />
                  <span className="relative h-2 w-2 rounded-full bg-signal" />
                </span>
                online
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-6 p-6 sm:p-8">
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Nome" name="nome" value={form.nome} onChange={handleChange} placeholder="Seu nome" error={errors.nome} />
                <Field label="Empresa" name="empresa" value={form.empresa} onChange={handleChange} placeholder="Nome da empresa" error={errors.empresa} />
              </div>
              <Field label="WhatsApp" name="whatsapp" value={form.whatsapp} onChange={handleChange} placeholder="(11) 97214-5975" type="tel" error={errors.whatsapp} />

              <div>
                <label htmlFor="segmento" className="block font-mono text-sm uppercase tracking-[0.12em] text-mute">Qual é o seu negócio e o principal desafio?</label>
                <div className="group relative">
                  <textarea
                    id="segmento"
                    aria-invalid={Boolean(errors.segmento)}
                    aria-describedby={errors.segmento ? 'segmento-error' : undefined}
                    name="segmento"
                    value={form.segmento}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Ex: Restaurante. Meu maior desafio é o controle de pedidos..."
                    className="w-full resize-none border-0 border-b bg-transparent px-0 py-3 text-base text-white transition-colors focus-visible:outline-none"
                    style={{ borderBottomColor: errors.segmento ? ERROR : '#2b3a52' }}
                  />
                  <span aria-hidden="true" className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-signal transition-transform duration-500 group-focus-within:scale-x-100" />
                </div>
                {errors.segmento && <p id="segmento-error" role="alert" className="mt-2 text-sm" style={{ color: ERROR }}>{errors.segmento}</p>}
              </div>

              <Cta as="button" type="submit" icon={MessageCircle} className="w-full">Continuar no WhatsApp</Cta>

              {justSent && (
                <div role="status" className="flex animate-fade-up items-center gap-3 border border-signal/40 bg-signal/10 px-4 py-3 text-sm text-white">
                  <Check size={16} aria-hidden="true" className="shrink-0 text-signal" />
                  Abrimos o WhatsApp em uma nova aba. É só enviar a mensagem por lá.
                </div>
              )}

              <p className="text-center font-mono text-sm text-dim">Sua mensagem vai direto para o nosso time no WhatsApp.</p>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
