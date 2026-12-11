import { ArrowRight } from 'lucide-react'
import RevealOnScroll from './RevealOnScroll'
import { SectionHeader, TwoTone } from './ui'

const CASES = [
  {
    meta: 'Case 01 · App mobile',
    title: 'App de treino',
    text: 'Case do curso de UX do Google: da pesquisa com usuários ao protótipo de um app para montar e seguir treinos.',
    href: 'https://www.behance.net/gallery/211931277',
  },
  {
    meta: 'Case 02 · Saúde',
    title: 'Amil',
    text: 'UX/UI em projeto real para a Amil, com telas desenhadas a partir das necessidades de quem usa o serviço.',
    href: 'https://www.behance.net/gallery/161796583',
  },
  {
    meta: 'Case 03 · Design thinking',
    title: 'Projeto da pós em UX',
    text: 'Imersão, ideação e teste aplicados de ponta a ponta no projeto final da pós-graduação em UX Design.',
    href: 'https://www.behance.net/gallery/197845531',
  },
  {
    meta: 'Case 04 · IA',
    title: 'Do Figma ao ar com IA',
    text: 'Este portfólio: desenhado no Figma e colocado no ar com vibe coding, usando IA do layout ao deploy.',
    href: 'https://github.com/daniellourencodomingos-debug/landingpagedaniel',
  },
]

export default function Cases() {
  return (
    <section id="cases" aria-label="Cases" className="scroll-mt-24 py-28">
      <div className="container-page">
        <SectionHeader
          eyebrow="01 · Trabalhos selecionados"
          title={<TwoTone strong="Problemas complexos," soft="resolvidos com clareza." />}
          aside="Uma seleção de projetos em produtos digitais, do problema de negócio à interface entregue."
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
                {/* Capa: gradiente azul-noite com o número do case. Troque por uma imagem real quando houver. */}
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#171f38] to-[#0a0a0f]">
                  <span className="display absolute -bottom-6 right-4 text-[160px] text-white/[0.05] transition-transform duration-700 group-hover:-translate-y-2">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div
                    className="absolute -left-20 -top-20 h-64 w-64 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-40"
                    style={{ background: 'radial-gradient(circle, var(--color-blue), transparent 70%)' }}
                  />
                </div>
                <div className="p-7">
                  <p className="eyebrow">{c.meta}</p>
                  <h3 className="mt-3 font-display text-[28px] font-semibold tracking-[-0.01em]">{c.title}</h3>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[var(--color-muted)]">{c.text}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-blue)]">
                    Ver case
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
