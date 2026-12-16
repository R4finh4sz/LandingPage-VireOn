import React from 'react'
import { ArrowUp } from 'lucide-react'
import logo from '../images/Logo.png'
import { WRAP } from './ui'

const LINKS = [
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#processo', label: 'Processo' },
  { href: '#rotina', label: 'Rotina' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#contato', label: 'Contato' },
]

export default function Footer() {
  return (
    <footer className="border-t border-edge bg-ink py-12">
      <div className={`${WRAP} grid gap-10 md:grid-cols-[1fr_auto] md:items-end`}>
        <div>
          <a href="#inicio" aria-label="Vireon, início" className="inline-block">
            <img src={logo} alt="Vireon, soluções de tecnologia e marketing" width="2172" height="724" className="h-auto w-44" />
          </a>
          <nav aria-label="Rodapé" className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm uppercase tracking-[0.12em]">
            {LINKS.map(({ href, label }) => (
              <a key={href} href={href} className="text-mute transition-colors hover:text-signal">{label}</a>
            ))}
          </nav>
        </div>

        <a href="#inicio" className="group inline-flex items-center gap-3 self-end font-mono text-sm uppercase tracking-[0.12em] text-mute transition-colors hover:text-white md:justify-self-end">
          Voltar ao topo
          <span className="flex h-11 w-11 items-center justify-center border border-edge-strong transition group-hover:border-signal group-hover:text-signal">
            <ArrowUp size={18} aria-hidden="true" />
          </span>
        </a>
      </div>

      <div className={`${WRAP} mt-10`}>
        <p className="border-t border-edge pt-6 font-mono text-sm text-dim">© {new Date().getFullYear()} Vireon soluções de tecnologia e marketing | MRXE 360</p>
      </div>
    </footer>
  )
}
