import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import logo from '../images/Logo.png'
import { WRAP } from './ui'

const LINKS = [
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#processo', label: 'Processo' },
  { href: '#rotina', label: 'Rotina' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#contato', label: 'Contato' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const bar = useRef(null)

  // Barra de progresso da rolagem + fundo sólido depois do topo
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(y > 24)
      if (y < 300) setActive('')
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // Link ativo conforme a seção na tela
  useEffect(() => {
    const els = LINKS.map((l) => document.querySelector(l.href)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
    <header className={`sticky top-0 z-50 transition-colors duration-300 ${scrolled || open ? 'border-b border-edge bg-ink/85 backdrop-blur-xl' : 'border-b border-transparent bg-ink'}`}>
      <div className={`${WRAP} flex h-[4.5rem] items-center justify-between gap-6`}>
        <a href="#inicio" aria-label="Vireon, início" onClick={() => setOpen(false)} className="shrink-0">
          <img src={logo} alt="Vireon, soluções de tecnologia e marketing" width="2172" height="724" fetchpriority="high" className="h-auto w-36 sm:w-40" />
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-8 font-mono text-sm uppercase tracking-[0.12em] lg:flex">
          {LINKS.map(({ href, label }, i) => (
            <a key={href} href={href} aria-current={active === href ? 'true' : undefined} className={`group relative py-2 transition-colors ${active === href ? 'text-white' : 'text-mute hover:text-white'}`}>
              <span className="mr-2 text-accent-soft">{String(i + 1).padStart(2, '0')}</span>
              {label}
              <span aria-hidden="true" className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-signal transition-transform duration-300 ${active === href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#contato" className="group hidden items-center gap-2 border border-edge-strong px-4 py-2.5 font-mono text-sm uppercase tracking-[0.12em] text-white transition hover:border-signal hover:text-signal sm:inline-flex">
            Solicitar diagnóstico
            <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <button type="button" className="flex h-11 w-11 items-center justify-center border border-edge-strong text-white lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? 'Fechar menu' : 'Abrir menu'}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-edge" />
      <div ref={bar} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-signal shadow-[0_0_8px_rgba(34,225,255,0.8)]" />
    </header>

      {open && (
        <nav id="menu-mobile" aria-label="Navegação no celular" className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 animate-fade-up overflow-y-auto bg-ink px-6 pb-10 pt-6 lg:hidden">
          <ul className="border-t border-edge">
            {LINKS.map(({ href, label }, i) => (
              <li key={href} className="border-b border-edge">
                <a href={href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-5 font-display text-3xl font-semibold text-white">
                  <span className="font-mono text-sm text-accent-soft">{String(i + 1).padStart(2, '0')}</span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contato" onClick={() => setOpen(false)} className="mt-8 flex items-center justify-center gap-3 bg-accent px-6 py-4 font-mono text-sm font-medium uppercase tracking-[0.12em] text-white">
            Solicitar diagnóstico <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>
      )}
    </>
  )
}
