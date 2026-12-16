import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

export const WRAP = 'mx-auto w-full max-w-[1280px] px-6 md:px-12'

// Movimento só quando o usuário aceita animações e usa mouse (não em toque)
export function canMove() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.matchMedia('(hover: hover)').matches
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(m.matches)
    const onChange = (e) => setReduced(e.matches)
    m.addEventListener('change', onChange)
    return () => m.removeEventListener('change', onChange)
  }, [])
  return reduced
}

export function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          obs.unobserve(el)
        }
      },
      { threshold },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return [ref, inView]
}

export function Reveal({ children, delay = 0, className = '', as: Tag = 'div', ...props }) {
  const [ref, inView] = useInView()
  return (
    <Tag
      ref={ref}
      {...props}
      className={`transition-all duration-700 ease-out motion-reduce:!transform-none motion-reduce:!opacity-100 ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}

/** Cabeçalho de seção: índice técnico + título à esquerda, texto à direita. */
export function SectionHeader({ index, label, title, copy }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <div className="mb-6 flex items-center gap-4 font-mono text-sm uppercase tracking-[0.18em] text-mute">
        <span className="text-accent-soft">{index}</span>
        <span>{label}</span>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
        <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl">{title}</h2>
        {copy && <p className="text-base leading-relaxed text-mute md:text-lg">{copy}</p>}
      </div>
    </Reveal>
  )
}

/** Brilho e borda que acompanham o cursor; com `tilt`, inclina o elemento em 3D. */
export function Spotlight({ as: Tag = 'div', tilt = false, className = '', children, ...props }) {
  const ref = useRef(null)

  const onMove = (e) => {
    if (!canMove()) return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    el.style.setProperty('--mx', `${x}px`)
    el.style.setProperty('--my', `${y}px`)
    if (tilt) {
      const px = x / r.width - 0.5
      const py = y / r.height - 0.5
      el.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg)`
    }
  }
  const onLeave = () => {
    if (tilt && ref.current) ref.current.style.transform = ''
  }

  return (
    <Tag
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`spot relative ${tilt ? 'transition-transform duration-200 will-change-transform' : ''} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}

/** Elemento que é puxado levemente na direção do mouse. */
export function Magnetic({ as: Tag = 'div', strength = 0.22, className = '', children, ...props }) {
  const ref = useRef(null)
  const onMove = (e) => {
    if (!canMove()) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - (r.left + r.width / 2)) * strength
    const y = (e.clientY - (r.top + r.height / 2)) * strength
    ref.current.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`
  }
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = ''
  }
  return (
    <Tag ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={className} {...props}>
      {children}
    </Tag>
  )
}

/** Botão de ação: retângulo reto, texto mono, varredura de luz no hover. */
export function Cta({ as: Tag = 'a', variant = 'primary', icon: Icon = ArrowUpRight, className = '', children, ...props }) {
  const base =
    'group relative inline-flex items-center justify-center gap-3 overflow-hidden px-6 py-4 font-mono text-sm font-medium uppercase tracking-[0.12em] transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink'
  const styles =
    variant === 'primary'
      ? 'bg-accent text-white hover:bg-accent-soft'
      : 'border border-edge-strong text-white hover:border-signal hover:text-signal'

  return (
    <Magnetic as={Tag} className={`${base} ${styles} ${className}`} {...props}>
      <span aria-hidden="true" className="absolute inset-0 -translate-x-full bg-white/15 transition-transform duration-500 group-hover:translate-x-0" />
      <span className="relative">{children}</span>
      {Icon && <Icon size={16} aria-hidden="true" className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
    </Magnetic>
  )
}

/** Cantos de mira, como num painel técnico. Use dentro de um elemento `relative`. */
export function Corners() {
  const pos = ['left-0 top-0 border-l border-t', 'right-0 top-0 border-r border-t', 'bottom-0 left-0 border-b border-l', 'bottom-0 right-0 border-b border-r']
  return (
    <>
      {pos.map((p) => (
        <span key={p} aria-hidden="true" className={`pointer-events-none absolute z-10 h-3 w-3 border-signal/70 ${p}`} />
      ))}
    </>
  )
}

const GLYPHS = '!<>-_\\/[]{}=+*^?#01'

/** Texto que "decodifica" ao aparecer e de novo ao passar o mouse. */
export function Scramble({ text, className = '', delay = 0 }) {
  const [out, setOut] = useState(text)
  const timer = useRef(null)

  const run = useCallback(() => {
    if (!canMove()) {
      setOut(text)
      return
    }
    clearInterval(timer.current)
    const t0 = performance.now()
    const duration = 900
    timer.current = setInterval(() => {
      const p = (performance.now() - t0) / duration
      if (p >= 1) {
        clearInterval(timer.current)
        setOut(text)
        return
      }
      setOut(
        text
          .split('')
          .map((ch, i) => (ch === ' ' || i < p * text.length ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(''),
      )
    }, 40)
  }, [text])

  useEffect(() => {
    const t = setTimeout(run, delay)
    return () => {
      clearTimeout(t)
      clearInterval(timer.current)
    }
  }, [run, delay])

  return (
    <span className={className} onMouseEnter={run}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{out}</span>
    </span>
  )
}

/** Halo de luz suave que segue o cursor pela página. */
export function CursorGlow() {
  const ref = useRef(null)

  useEffect(() => {
    if (!canMove()) return undefined
    let raf = 0
    let x = 0
    let y = 0
    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0
          if (ref.current) ref.current.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`
        })
      }
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-[600px] w-[600px] rounded-full mix-blend-screen [@media(hover:hover)]:block"
      style={{ background: 'radial-gradient(circle, rgba(47,107,255,0.10), transparent 65%)', transform: 'translate3d(-999px,-999px,0)' }}
    />
  )
}
