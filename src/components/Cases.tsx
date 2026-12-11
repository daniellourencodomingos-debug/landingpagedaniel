import { ArrowRight, Dumbbell, HeartPulse, Lightbulb, Sparkles, type LucideIcon } from 'lucide-react'
import RevealOnScroll from './RevealOnScroll'
import { SectionHeader, TwoTone } from './ui'

type Case = {
  meta: string
  title: string
  text: string
  href: string
  icon: LucideIcon
  hue: string
  steps: string[]
  cta?: string
}

const CASES: Case[] = [
  {
    meta: 'Case 01 · App mobile',
    title: 'App de treino',
    text: 'Case do curso de UX do Google: da pesquisa com usuários ao protótipo de um app para montar e seguir treinos.',
    href: 'https://www.behance.net/gallery/211931277',
    icon: Dumbbell,
    hue: '#3d7aff',
    steps: ['Pesquisa', 'Fluxos', 'Protótipo'],
  },
  {
    meta: 'Case 02 · Saúde',
    title: 'Amil',
    text: 'UX/UI em projeto real para a Amil, com telas desenhadas a partir das necessidades de quem usa o serviço.',
    href: 'https://www.behance.net/gallery/161796583',
    icon: HeartPulse,
    hue: '#33d499',
    steps: ['UX/UI', 'Projeto real', 'Interface'],
  },
  {
    meta: 'Case 03 · Design thinking',
    title: 'Projeto da pós em UX',
    text: 'Imersão, ideação e teste aplicados de ponta a ponta no projeto final da pós-graduação em UX Design.',
    href: 'https://www.behance.net/gallery/197845531',
    icon: Lightbulb,
    hue: '#f5b544',
    steps: ['Imersão', 'Ideação', 'Testes'],
  },
  {
    meta: 'Case 04 · IA',
    title: 'Do Figma ao ar com IA',
    text: 'Este portfólio: desenhado no Figma e colocado no ar com vibe coding, usando IA do layout ao deploy.',
    href: 'https://github.com/daniellourencodomingos-debug/landingpagedaniel',
    icon: Sparkles,
    hue: '#a67bff',
    steps: ['Figma', 'Vibe coding', 'Deploy'],
    cta: 'Ver no GitHub',
  },
]

export default function Cases() {
  return (
    <section id="cases" aria-label="Cases" className="scroll-mt-24 py-28">
      <div className="container-page">
        <SectionHeader
          eyebrow="01 · Trabalhos selecionados"
          title={<TwoTone strong="Alguns projetos," soft="do problema à solução." />}
          aside="Cases de UX/UI com pesquisa, processo e interface final."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {CASES.map((c, i) => (
            <RevealOnScroll key={c.title} delay={(i % 2) * 0.08}>
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="group block overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] transition-colors hover:border-[var(--color-line-strong)]"
              >
                {/* Capa: gradiente na cor do case, ícone e etapas. Troque por uma imagem real quando houver. */}
                <div
                  className="relative aspect-[16/10] overflow-hidden bg-[var(--color-surface-2)]"
                  style={{ backgroundImage: `radial-gradient(120% 90% at 0% 0%, ${c.hue}33, transparent 60%)` }}
                >
                  <span className="display absolute -bottom-6 right-4 text-[160px] text-white/[0.05] transition-transform duration-700 group-hover:-translate-y-2">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="absolute left-7 top-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] transition-transform duration-500 group-hover:-translate-y-1">
                    <c.icon size={26} strokeWidth={1.5} style={{ color: c.hue }} aria-hidden="true" />
                  </div>
                  <ul className="absolute bottom-7 left-7 flex flex-wrap gap-2" aria-label="Etapas do case">
                    {c.steps.map((step) => (
                      <li key={step} className="rounded-full border border-white/10 bg-black/30 px-3 py-1 font-mono text-[12px] text-[var(--color-muted)] backdrop-blur">
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-7">
                  <p className="eyebrow">{c.meta}</p>
                  <h3 className="mt-3 font-display text-[28px] font-semibold tracking-[-0.01em]">{c.title}</h3>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[var(--color-muted)]">{c.text}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-blue)]">
                    {c.cta ?? 'Ver case'}
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
