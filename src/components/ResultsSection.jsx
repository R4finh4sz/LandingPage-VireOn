import React from 'react'
import { AlertTriangle, ArrowUpRight, Users, Zap } from 'lucide-react'
import { Reveal, SectionHeader, Spotlight, WRAP } from './ui'

const CELLS = [
  { Icon: Users, title: 'Equipe menos sobrecarregada', copy: 'Automatizamos tarefas repetitivas para que sua equipe tenha mais tempo para atender clientes e cuidar da operação.', tag: 'Automação / Rotina / Foco' },
  { Icon: AlertTriangle, title: 'Menos erros', copy: 'Processos digitais reduzem falhas humanas e garantem consistência em cada operação da empresa.', tag: 'Processos / Padrão / Controle' },
  { Icon: Zap, title: 'Atendimento mais rápido', copy: 'Clientes atendidos em segundos, com sistemas integrados que aceleram cada interação.', tag: 'Integração / Agilidade / Clientes' },
]

export default function ResultsSection() {
  return (
    <section id="diferenciais" className="py-20 md:py-28">
      <div className={WRAP}>
        <SectionHeader index="01" label="Diferenciais" title="Tecnologia que facilita o trabalho." copy="Sistemas e automações fazem sentido quando resolvem problemas da rotina. Nosso trabalho começa por entender o que precisa melhorar na sua empresa." />

        <Reveal delay={100}>
          <div className="grid gap-px border border-edge bg-edge md:grid-cols-3">
            {CELLS.map(({ Icon, title, copy, tag }, i) => (
              <Spotlight key={title} as="article" className="group flex min-h-[22rem] flex-col overflow-hidden bg-ink p-8 transition-colors duration-300 hover:bg-panel md:p-10">
                <div className="relative z-10 flex items-start justify-between">
                  <span className="font-mono text-sm text-accent-soft">{String(i + 1).padStart(2, '0')} /</span>
                  <Icon size={30} strokeWidth={1.25} aria-hidden="true" className="text-mute transition duration-300 group-hover:-translate-y-1 group-hover:text-signal" />
                </div>

                <div className="relative z-10 mt-auto pt-16">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-white">{title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-mute">{copy}</p>
                  <p className="mt-8 flex items-center justify-between border-t border-edge pt-4 font-mono text-sm text-dim transition-colors group-hover:text-mute">
                    {tag}
                    <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 -translate-x-1 translate-y-1 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-signal group-hover:opacity-100" />
                  </p>
                </div>
              </Spotlight>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
