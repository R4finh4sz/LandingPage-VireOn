import React, { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, CloudSun, GraduationCap, HeartPulse, Home, MonitorSmartphone, Recycle, Stethoscope, Wrench } from 'lucide-react'
import { Corners, Reveal, SectionHeader, Spotlight, WRAP } from './ui'
import costaLandingPage from '../images/costa-landing-page.png'
import pulsoEscolarSistema from '../images/pulso-escolar-sistema.png'
import mentesVivasSistema from '../images/mentes-vivas-sistema.png'
import reciclaOnline from '../images/recicla-online.png'

const PROJECTS = [
  { name: 'Escritório Costa', category: 'Landing page', Icon: MonitorSmartphone, image: costaLandingPage, imageHeight: 1173, imageAlt: 'Captura da página inicial da landing page do Escritório Costa', href: 'https://www.escritoriocosta.com.br/', tagline: 'Landing page desenvolvida pela Vireon.', copy: 'Desenvolvemos a landing page da Costa Assessoria Contábil para apresentar o escritório e seus serviços, com acesso ao contato pelo WhatsApp.', impact: [] },
  { name: 'Pulso Escolar', category: 'Sistema Web', Icon: GraduationCap, image: pulsoEscolarSistema, imageHeight: 1173, imageAlt: 'Captura da página inicial do Pulso Escolar', href: 'https://www.pulsoescolar.com.br/', tagline: 'Gestão escolar com turmas, alunos e professores em um só lugar.', copy: 'Plataforma web e aplicativo para organizar a rotina da escola. Coordenadores, professores e alunos acompanham turmas, cadastros, métricas e ranking em um ambiente único.', impact: ['Turmas e vínculos organizados', 'Métricas da escola em tempo real', 'Perfis para cada papel', 'Menos controle manual'] },
  { name: 'Mentes Vivas', category: 'App Mobile', Icon: HeartPulse, image: mentesVivasSistema, imageHeight: 1173, imageAlt: 'Captura da página inicial do Mentes Vivas', tagline: 'Tecnologia aplicada ao cuidado e à qualidade de vida.', copy: 'Aplicativo com atividades de estímulo cognitivo e acompanhamento da evolução dos pacientes, pensado para apoiar cuidadores na rotina do tratamento.', impact: ['Organização da rotina', 'Estímulo cognitivo', 'Acompanhamento centralizado', 'Mais suporte para cuidadores'] },
  { name: 'SIATEA', category: 'Sistema Web', Icon: Stethoscope, tagline: 'Transformando o acompanhamento de pacientes em um processo simples e integrado.', copy: 'Em vez de depender de diversos canais de comunicação e processos manuais, desenvolvemos uma plataforma que conecta médicos, pacientes e responsáveis em um único ambiente digital. O resultado é uma rotina mais organizada, informações centralizadas e uma experiência muito mais prática para todos os envolvidos.', impact: ['Centralização de informações', 'Menos retrabalho', 'Comunicação em tempo real', 'Melhor experiência para pacientes e profissionais'] },
  { name: 'AUTOPARTS', category: 'E-commerce', Icon: Wrench, tagline: 'Digitalizando o processo de compra de peças automotivas.', copy: 'Projetamos uma experiência completa de comércio eletrônico focada em facilitar a busca por peças compatíveis, reduzindo dúvidas durante a compra e tornando todo o processo mais rápido. Mais agilidade para quem compra, mais eficiência para quem vende.', impact: ['Busca inteligente', 'Melhor experiência de compra', 'Processo de venda simplificado', 'Redução de erros na escolha das peças'] },
  { name: 'Recicla Online', category: 'Sistema Web', Icon: Recycle, image: reciclaOnline, imageHeight: 1173, imageAlt: 'Captura da página inicial do Recicla Online', href: 'https://reciclaonline.com.br/', tagline: 'Criando um ecossistema digital para incentivar a economia circular.', copy: 'Plataforma em que moradores trocam recicláveis por ecocoins, entregues em cooperativas e usados para resgatar produtos na loja municipal, conectando prefeitura, cooperativas e população.', impact: ['Gamificação', 'Fidelização', 'Economia circular', 'Plataforma escalável'] },
  { name: 'Estação meteorológica virtual', category: 'Automação', Icon: CloudSun, tagline: 'Dados em tempo real para tomada de decisão.', copy: 'Sensores conectados por MQTT enviam dados para um painel de monitoramento em tempo real. O projeto integra hardware, software e visualização de dados.', impact: [] },
  { name: 'Automação residencial IoT', category: 'Automação', Icon: Home, tagline: 'Inteligência aplicada à automação de ambientes.', copy: 'Estrutura de comunicação e controle de dispositivos conectados para projetos de automação residencial.', impact: [] },
]

const FILTERS = ['Todos', 'Landing page', 'App Mobile', 'Sistema Web', 'Automação', 'E-commerce']
const PAGE_SIZE = 6

function ProjectCard({ project, number }) {
  const { name, category, Icon, image, imageHeight, imageAlt, href, tagline, copy, impact } = project

  return (
    <Spotlight tilt as="article" className="group flex h-full flex-col border border-edge bg-panel2 transition-colors duration-300 hover:border-edge-strong">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-edge bg-panel">
        {image ? (
          <img src={image} alt={imageAlt} width="1280" height={imageHeight} loading="lazy" className="h-full w-full object-cover object-top opacity-80 saturate-[0.8] transition duration-700 group-hover:scale-[1.03] group-hover:opacity-100 group-hover:saturate-100" />
        ) : (
          <>
            <div aria-hidden="true" className="grid-bg absolute inset-0" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="relative flex h-24 w-24 items-center justify-center border border-edge-strong bg-ink/60 text-accent-soft transition-colors duration-300 group-hover:text-signal">
                <Corners />
                <Icon size={38} strokeWidth={1.25} aria-hidden="true" />
              </span>
            </div>
          </>
        )}
        <span className="absolute left-3 top-3 border border-edge-strong bg-ink/85 px-2.5 py-1 font-mono text-sm uppercase tracking-wider text-white backdrop-blur-sm">{category}</span>
        <span aria-hidden="true" className="absolute right-3 top-3 font-mono text-sm text-mute">P-{String(number).padStart(2, '0')}</span>
        <span aria-hidden="true" className="sweep" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-7">
        <h3 className="font-display text-xl font-semibold tracking-tight text-white">{name}</h3>
        <p className="mt-1.5 text-base font-medium text-accent-soft">{tagline}</p>
        <p className="mt-4 text-base leading-relaxed text-mute">{copy}</p>

        {impact.length > 0 && (
          <ul className="mt-6 space-y-2 border-t border-edge pt-5">
            {impact.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-6 text-mute">
                <span aria-hidden="true" className="font-mono text-signal">+</span>
                {item}
              </li>
            ))}
          </ul>
        )}

        {href && (
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Visitar site de ${name} (abre em nova aba)`} className="group/link mt-auto inline-flex items-center gap-2 self-start pt-6 font-mono text-sm uppercase tracking-[0.12em] text-white transition-colors hover:text-signal">
            <span className="border-b border-edge-strong pb-0.5 group-hover/link:border-signal">Visitar site</span>
            <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
          </a>
        )}
      </div>
    </Spotlight>
  )
}

export default function PortfolioSection() {
  const [active, setActive] = useState('Todos')
  const [page, setPage] = useState(0)
  const filtered = active === 'Todos' ? PROJECTS : PROJECTS.filter((p) => p.category === active)
  const pageCount = Math.ceil(PROJECTS.length / PAGE_SIZE)
  // A lista muda de altura entre páginas; volta ao topo dela para a tela não ficar solta em outra seção.
  const changePage = (next) => {
    setPage(next)
    requestAnimationFrame(() => document.getElementById('lista-projetos')?.scrollIntoView({ block: 'start' }))
  }
  const visible = active === 'Todos' ? filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE) : filtered

  return (
    <section id="projetos" className="border-t border-edge bg-panel py-20 md:py-28">
      <div className={WRAP}>
        <SectionHeader index="04" label="Projetos" title="Projetos que desenvolvemos" copy="Conheça algumas soluções para saúde, comércio, reciclagem e automação." />

        <Reveal delay={80} className="mb-10 flex flex-wrap gap-x-2 gap-y-2 border-b border-edge" role="group" aria-label="Filtrar projetos por tipo">
          {FILTERS.map((key) => {
            const isActive = active === key
            return (
              <button
                key={key}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActive(key)
                  changePage(0)
                }}
                className={`relative px-4 py-3 font-mono text-sm uppercase tracking-[0.12em] transition-colors ${isActive ? 'text-white' : 'text-mute hover:text-white'}`}
              >
                {key}
                <span aria-hidden="true" className={`absolute inset-x-0 -bottom-px h-0.5 origin-left bg-signal transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0'}`} />
              </button>
            )
          })}
        </Reveal>

        <Reveal delay={120}>
          <div id="lista-projetos" key={`${active}-${page}`} className="scroll-mt-28 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 [perspective:1200px]">
            {visible.map((project, i) => (
              <div key={project.name} className="animate-fade-up" style={{ animationDelay: `${i * 90}ms` }}>
                <ProjectCard project={project} number={PROJECTS.indexOf(project) + 1} />
              </div>
            ))}
          </div>
        </Reveal>

        {active === 'Todos' && pageCount > 1 && (
          <nav aria-label="Paginação dos projetos" className="mt-12 flex items-center justify-center gap-6 font-mono text-sm text-mute">
            <button type="button" aria-label="Página anterior" aria-controls="lista-projetos" disabled={page === 0} onClick={() => changePage(page - 1)} className="flex h-11 w-11 items-center justify-center border border-edge-strong text-white transition hover:border-signal hover:text-signal disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-edge-strong disabled:hover:text-white">
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <span role="status" className="tabular-nums">
              <span className="text-white">{String(page + 1).padStart(2, '0')}</span> / {String(pageCount).padStart(2, '0')}
            </span>
            <button type="button" aria-label="Próxima página" aria-controls="lista-projetos" disabled={page === pageCount - 1} onClick={() => changePage(page + 1)} className="flex h-11 w-11 items-center justify-center border border-edge-strong text-white transition hover:border-signal hover:text-signal disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-edge-strong disabled:hover:text-white">
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </nav>
        )}
      </div>
    </section>
  )
}
