import React, { useEffect, useRef, useState } from 'react'
import { ClipboardList, Hammer, Rocket, ScanLine, Search, Zap } from 'lucide-react'
import { Reveal, SectionHeader, WRAP } from './ui'

const STEPS = [
  { title: 'Raio X Empresarial', copy: 'Analisamos a rotina da empresa, os processos e o trabalho de cada equipe.', Icon: ScanLine },
  { title: 'Identificação de gargalos', copy: 'Descobrimos onde a empresa perde dinheiro, onde pode ganhar mais e o que impede o crescimento. O diagnóstico orienta as prioridades.', Icon: Search },
  { title: 'Plano de ação', copy: 'Criamos um plano estratégico com soluções, ideias, prioridades e projeção de resultados para apresentar ao cliente.', Icon: ClipboardList },
  { title: 'Construção', copy: 'Construção de tecnologia sob medida para sua empresa: apps, sistemas, automações e integrações com foco em eficiência.', Icon: Hammer },
  { title: 'Aceleração', copy: 'Estratégias de marketing que elevam o posicionamento da sua marca, atraem o público-alvo ideal e transformam o projeto em um novo ativo de vendas.', Icon: Rocket },
  { title: 'Crescimento', copy: 'Com a base sólida construída, aceleramos o crescimento do seu negócio de forma sustentável.', Icon: Zap },
]

const pad = (n) => String(n + 1).padStart(2, '0')

export default function ProcessSection() {
  const listRef = useRef(null)
  const fillRef = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const items = listRef.current.querySelectorAll('[data-step]')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.step))),
      { rootMargin: '-45% 0px -45% 0px' },
    )
    items.forEach((el) => io.observe(el))

    let raf = 0
    const update = () => {
      raf = 0
      const r = listRef.current.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.5 - r.top) / r.height))
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${p})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const Current = STEPS[active].Icon

  return (
    <section id="processo" className="border-y border-edge bg-panel py-20 md:py-28">
      <div className={WRAP}>
        <SectionHeader index="02" label="Processo" title="Primeiro entendemos. Depois construímos." copy="O Método Raio X Empresarial 360 (MRXE 360) organiza o trabalho em seis etapas, do diagnóstico ao acompanhamento dos resultados." />

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Painel fixo com a etapa atual */}
          <div className="hidden lg:block">
            <Reveal className="sticky top-32">
              <div className="border border-edge-strong bg-ink p-8">
                <p className="font-mono text-sm uppercase tracking-[0.16em] text-mute">Etapa atual</p>
                <div className="mt-6 flex items-end gap-4">
                  <span className="font-display text-8xl font-bold leading-none text-white">{pad(active)}</span>
                  <span className="pb-2 font-mono text-sm text-dim">/ {pad(STEPS.length - 1)}</span>
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-edge pt-6">
                  <Current size={22} strokeWidth={1.5} aria-hidden="true" className="text-signal" />
                  <p className="font-display text-lg font-semibold text-white">{STEPS[active].title}</p>
                </div>
                <div className="mt-6 flex gap-1.5" aria-hidden="true">
                  {STEPS.map((s, i) => (
                    <span key={s.title} className={`h-1 flex-1 transition-colors duration-500 ${i <= active ? 'bg-signal' : 'bg-edge-strong'}`} />
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Linha do tempo que preenche com a rolagem */}
          <ol ref={listRef} className="relative">
            <span aria-hidden="true" className="absolute bottom-2 left-[11px] top-2 w-px bg-edge-strong" />
            <span ref={fillRef} aria-hidden="true" className="absolute bottom-2 left-[11px] top-2 w-px origin-top scale-y-0 bg-signal shadow-[0_0_10px_rgba(34,225,255,0.7)]" />

            {STEPS.map(({ title, copy, Icon }, i) => {
              const on = i === active
              return (
                <li key={title} data-step={i} className="relative pb-14 pl-12 last:pb-0 md:pl-16">
                  <span aria-hidden="true" className={`absolute left-0 top-2 flex h-6 w-6 items-center justify-center border transition-all duration-500 ${on ? 'border-signal bg-signal/15' : 'border-edge-strong bg-panel'}`}>
                    <span className={`h-2 w-2 transition-colors duration-500 ${on ? 'bg-signal' : 'bg-edge-strong'}`} />
                  </span>

                  <div className={`transition-all duration-500 ${on ? 'translate-x-0 opacity-100' : 'translate-x-1 opacity-60'}`}>
                    <div className="flex items-center gap-4">
                      <span className={`font-display text-5xl font-bold leading-none transition-colors duration-500 md:text-6xl ${on ? 'text-signal' : 'text-transparent [-webkit-text-stroke:1px_#3a4a66]'}`}>{pad(i)}</span>
                      <Icon size={22} strokeWidth={1.5} aria-hidden="true" className="text-mute" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-white">{title}</h3>
                    <p className="mt-3 max-w-xl text-base leading-relaxed text-mute">{copy}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
