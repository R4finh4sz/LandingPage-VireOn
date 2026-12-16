import React, { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import NetworkCanvas from './NetworkCanvas'
import { Corners, Cta, Reveal, Scramble, WRAP, usePrefersReducedMotion } from './ui'

const SCRIPT = [
  { kind: 'cmd', text: 'vireon scan --empresa' },
  { kind: 'step', text: 'Mapeando a rotina da equipe', status: 'ok' },
  { kind: 'step', text: 'Analisando processos e atendimento', status: 'ok' },
  { kind: 'step', text: 'Localizando desperdícios', status: 'encontrados' },
  { kind: 'step', text: 'Buscando oportunidades de receita', status: 'mapeadas' },
  { kind: 'step', text: 'Montando plano de ação', status: 'pronto' },
  { kind: 'end', text: 'Próximo passo: conversar com a Vireon' },
]

const SERVICES = ['Sites e landing pages', 'Sistemas web', 'Apps mobile', 'Automação', 'E-commerce', 'IoT', 'Marketing digital']

/** Terminal que digita o passo a passo do diagnóstico (ilustrativo). */
function Terminal() {
  const reduced = usePrefersReducedMotion()
  const [line, setLine] = useState(0)
  const [chars, setChars] = useState(0)
  const finished = line >= SCRIPT.length

  useEffect(() => {
    if (reduced) {
      setLine(SCRIPT.length)
      return undefined
    }
    if (finished) {
      const t = setTimeout(() => {
        setLine(0)
        setChars(0)
      }, 6000)
      return () => clearTimeout(t)
    }
    const current = SCRIPT[line]
    if (chars < current.text.length) {
      const t = setTimeout(() => setChars((c) => c + 1), current.kind === 'cmd' ? 60 : 20)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      setLine((l) => l + 1)
      setChars(0)
    }, current.kind === 'cmd' ? 500 : 380)
    return () => clearTimeout(t)
  }, [line, chars, finished, reduced])

  return (
    <div className="relative border border-edge-strong bg-panel/90 backdrop-blur-sm">
      <Corners />
      <div className="flex items-center justify-between border-b border-edge px-5 py-3 font-mono text-sm text-mute">
        <span>vireon://diagnostico</span>
        <span className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping2 rounded-full bg-signal" />
            <span className="relative h-2 w-2 rounded-full bg-signal" />
          </span>
          online
        </span>
      </div>

      <p className="sr-only">Simulação ilustrativa do diagnóstico: mapeamos a rotina, analisamos processos, localizamos desperdícios e oportunidades e montamos um plano de ação.</p>
      <div aria-hidden="true" className="min-h-[19.5rem] space-y-3 p-5 font-mono text-sm leading-relaxed sm:p-6">
        {SCRIPT.map((l, i) => {
          if (!finished && i > line) return null
          const typing = !finished && i === line
          const text = typing ? l.text.slice(0, chars) : l.text
          const done = finished || i < line

          if (l.kind === 'cmd') {
            return (
              <p key={i} className="text-white">
                <span className="mr-2 text-signal">$</span>
                {text}
                {typing && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-signal" />}
              </p>
            )
          }
          if (l.kind === 'end') {
            return (
              <p key={i} className="pt-2 text-accent-soft">
                <span className="mr-2">›</span>
                {text}
                <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-signal" />
              </p>
            )
          }
          return (
            <p key={i} className="flex flex-wrap items-baseline justify-between gap-x-4 text-mute">
              <span>
                <span className="mr-2 text-dim">›</span>
                {text}
              </span>
              {done && <span className="text-signal">[{l.status}]</span>}
            </p>
          )
        })}
      </div>
    </div>
  )
}

function Ticker() {
  return (
    <div className="relative overflow-hidden border-t border-edge bg-ink/70 py-4 backdrop-blur-sm" role="group" aria-label="O que desenvolvemos">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-mono text-sm uppercase tracking-[0.18em] text-mute hover:[animation-play-state:paused]">
        {[...SERVICES, ...SERVICES].map((s, i) => (
          <span key={i} className="flex items-center gap-12" aria-hidden={i >= SERVICES.length ? 'true' : undefined}>
            <span>{s}</span>
            <span aria-hidden="true" className="text-accent-soft">/</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function Line({ children, delay }) {
  return (
    <span className="block overflow-hidden pb-[0.12em]">
      <span className="block animate-line-up" style={{ animationDelay: `${delay}ms` }}>{children}</span>
    </span>
  )
}

export default function HeroSection() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden border-b border-edge">
      <div aria-hidden="true" className="grid-bg absolute inset-0 -z-10" />
      <NetworkCanvas className="absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-ink" />

      <div className={`${WRAP} grid gap-14 pb-16 pt-12 md:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16 lg:pb-24 lg:pt-20`}>
        <div>
          <p className="mb-8 flex animate-fade-up items-center gap-3 font-mono text-sm uppercase tracking-[0.08em] text-mute sm:tracking-[0.16em]">
            <span className="h-2 w-2 shrink-0 bg-signal" />
            Vireon / Tecnologia e Marketing
          </p>

          <h1 className="font-display text-[2.6rem] font-bold leading-[1] tracking-tight text-white sm:text-6xl lg:text-[4.4rem]">
            <Line delay={100}>Toda empresa</Line>
            <Line delay={220}>perde dinheiro.</Line>
            <Line delay={340}>
              <span className="text-mute">As inteligentes </span>
            </Line>
            <Line delay={460}>
              <span className="text-signal">
                descobrem <Scramble text="onde." delay={900} />
              </span>
            </Line>
          </h1>

          <p className="mt-8 max-w-xl animate-fade-up text-base leading-relaxed text-mute [animation-delay:700ms] sm:text-lg">
            Analisamos sua operação para encontrar desperdícios e oportunidades de receita. A partir desse diagnóstico, melhoramos processos e desenvolvemos soluções de tecnologia e marketing.
          </p>

          <div className="mt-10 flex animate-fade-up flex-wrap items-center gap-x-8 gap-y-5 [animation-delay:850ms]">
            <Cta href="#contato">Solicitar diagnóstico</Cta>
            <a href="#projetos" className="group inline-flex items-center gap-2 py-2 font-mono text-sm uppercase tracking-[0.12em] text-white">
              <span className="border-b border-edge-strong pb-0.5 transition-colors group-hover:border-signal group-hover:text-signal">Conhecer projetos</span>
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <ul className="mt-12 flex animate-fade-up flex-wrap gap-x-8 gap-y-3 border-t border-edge pt-6 font-mono text-sm text-mute [animation-delay:1000ms]">
            {['Diagnóstico gratuito', 'Plano personalizado', 'Atendimento direto'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span aria-hidden="true" className="text-signal">+</span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <Reveal delay={300}>
          <Terminal />
          <p className="mt-3 font-mono text-sm text-dim">Simulação ilustrativa do nosso diagnóstico.</p>
        </Reveal>
      </div>

      <Ticker />
    </section>
  )
}
