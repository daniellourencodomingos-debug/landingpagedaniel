import RevealOnScroll from './RevealOnScroll'
import { SectionHeader, TwoTone } from './ui'

const STEPS = [
  ['Entender', 'Pesquisa, contexto de negócio e conversas com quem usa, para achar o problema certo.'],
  ['Estruturar', 'Fluxos, arquitetura de informação e regras de negócio antes de qualquer tela.'],
  ['Desenhar', 'Interface e design system juntos, com componentes prontos para escalar.'],
  ['Entregar com IA', 'Protótipo navegável, handoff claro e código com vibe coding quando faz sentido.'],
]

export default function Process() {
  return (
    <section id="como-trabalho" aria-label="Como trabalho" className="scroll-mt-24 py-28">
      <div className="container-page">
        <SectionHeader eyebrow="02 · Como trabalho" title={<TwoTone strong="Do problema à entrega," soft="sem perder o critério." />} />
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([title, text], i) => (
            <RevealOnScroll key={title} delay={i * 0.06} as="div" className="h-full">
              <div className="h-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6">
                <p className="font-mono text-[13px] font-medium text-[var(--color-blue)]">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-6 font-display text-[22px] font-semibold tracking-[-0.01em]">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-muted)]">{text}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
