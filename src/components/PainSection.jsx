import React, { useEffect, useRef, useState } from 'react'
import { Check, X } from 'lucide-react'
import { Reveal, SectionHeader, WRAP, useInView } from './ui'

const ROWS = [
  { tag: 'Atendimento', pain: 'Mensagens respondidas uma a uma', win: 'Automação de respostas frequentes' },
  { tag: 'Orçamentos', pain: 'Orçamentos espalhados em planilhas', win: 'Informações reunidas em um sistema' },
  { tag: 'Equipe', pain: 'Equipe ocupada com tarefas repetitivas', win: 'Mais tempo para tarefas que exigem atenção' },
]

export default function PainSection() {
  const [after, setAfter] = useState(false)
  const touched = useRef(false)
  const [ref, inView] = useInView(0.4)

  // Mostra a virada sozinha uma vez; se a pessoa mexer no interruptor, ela assume o controle
  useEffect(() => {
    if (!inView) return undefined
    const t = setTimeout(() => {
      if (!touched.current) setAfter(true)
    }, 1500)
    return () => clearTimeout(t)
  }, [inView])

  const toggle = () => {
    touched.current = true
    setAfter((a) => !a)
  }

  return (
    <section id="rotina" className="py-20 md:py-28">
      <div className={WRAP}>
        <SectionHeader index="03" label="Rotina" title="Onde sua rotina pode melhorar?" copy="Alterne entre como muitas empresas operam hoje e como a rotina fica depois que a tecnologia entra no lugar certo." />

        <div ref={ref}>
          <div className="mb-8 flex flex-wrap items-center gap-4 font-mono text-sm uppercase tracking-[0.14em]">
            <span className={`transition-colors duration-300 ${after ? 'text-mute' : 'text-white'}`}>Hoje</span>
            <button
              type="button"
              role="switch"
              aria-checked={after}
              aria-label="Comparar a rotina de hoje com a rotina com a Vireon"
              onClick={toggle}
              className={`relative h-9 w-[4.5rem] border transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink ${after ? 'border-signal bg-signal/10' : 'border-edge-strong bg-panel2'}`}
            >
              <span className={`absolute top-1 h-6 w-6 transition-all duration-500 ${after ? 'left-[2.65rem] bg-signal' : 'left-1 bg-mute'}`} />
            </button>
            <span className={`transition-colors duration-300 ${after ? 'text-signal' : 'text-mute'}`}>Com a Vireon</span>
          </div>

          <Reveal as="ul" className="border-t border-edge">
            {ROWS.map(({ tag, pain, win }, i) => (
              <li key={tag} className="grid items-center gap-3 border-b border-edge py-7 md:grid-cols-[11rem_1fr_2.5rem] md:gap-8">
                <span className="font-mono text-sm uppercase tracking-[0.14em] text-mute">{tag}</span>

                <div className="grid">
                  <p
                    aria-hidden={after}
                    style={{ transitionDelay: `${i * 110}ms` }}
                    className={`col-start-1 row-start-1 font-display text-xl text-mute line-through decoration-[#ff5d5d]/60 transition-all duration-500 sm:text-2xl ${after ? '-translate-y-3 opacity-0 blur-sm' : 'opacity-100'}`}
                  >
                    {pain}
                  </p>
                  <p
                    aria-hidden={!after}
                    style={{ transitionDelay: `${i * 110}ms` }}
                    className={`col-start-1 row-start-1 font-display text-xl font-semibold text-white transition-all duration-500 sm:text-2xl ${after ? 'opacity-100' : 'translate-y-3 opacity-0 blur-sm'}`}
                  >
                    {win}
                  </p>
                </div>

                <span aria-hidden="true" className={`flex h-10 w-10 items-center justify-center border transition-all duration-500 md:justify-self-end ${after ? 'border-signal text-signal' : 'border-[#ff5d5d]/50 text-[#ff5d5d]'}`}>
                  {after ? <Check size={18} /> : <X size={18} />}
                </span>
              </li>
            ))}
          </Reveal>
        </div>

        <Reveal className="mt-16 md:mt-24">
          <p className="font-mono text-sm uppercase tracking-[0.16em] text-signal">Por onde começamos</p>
          <blockquote className="mt-5 max-w-4xl border-l-2 border-accent pl-6 font-display text-2xl font-medium leading-snug text-mute md:pl-10 md:text-4xl">
            Começamos pelos processos que <span className="text-white">mais consomem tempo da equipe.</span> Uma mensagem respondida mais rápido, um pedido sem retrabalho, uma informação fácil de encontrar. <span className="text-white">É nesses detalhes que a tecnologia precisa ajudar.</span>
          </blockquote>
        </Reveal>
      </div>
    </section>
  )
}
