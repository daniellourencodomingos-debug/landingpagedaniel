import RevealOnScroll from './RevealOnScroll'
import { SectionHeader } from './ui'

/**
 * Depoimentos — TEXTO DE EXEMPLO, a pedido do Daniel, até ele mandar os reais.
 * Troque `quote`, `name` e `role` pelos dados reais; o layout não muda.
 */
const TESTIMONIALS = Array.from({ length: 3 }, () => ({
  quote: 'Depoimento real entra aqui, com o resultado que a pessoa percebeu no trabalho.',
  name: 'Nome da pessoa',
  role: 'Cargo · Empresa',
}))

export default function Testimonials() {
  return (
    <section id="depoimentos" aria-label="Depoimentos" className="scroll-mt-24 py-28">
      <div className="container-page">
        <SectionHeader eyebrow="04 · Depoimentos" title="Quem trabalhou comigo." />
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <RevealOnScroll key={i} delay={i * 0.06} className="h-full">
              <figure className="flex h-full flex-col rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-7">
                <blockquote className="flex-1 font-display text-xl font-medium leading-[1.4]">“{t.quote}”</blockquote>
                <figcaption className="mt-8">
                  <p className="text-[15px] font-medium">{t.name}</p>
                  <p className="mt-1 text-sm text-[var(--color-muted)]">{t.role}</p>
                </figcaption>
              </figure>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
