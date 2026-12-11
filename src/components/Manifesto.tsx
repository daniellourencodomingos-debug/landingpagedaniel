import RevealOnScroll from './RevealOnScroll'

export default function Manifesto() {
  return (
    <section aria-label="Manifesto" className="py-28 sm:py-40">
      <div className="container-page">
        <RevealOnScroll>
          <p className="eyebrow">Manifesto</p>
          <p className="mt-8 max-w-5xl font-display text-3xl font-medium leading-[1.22] tracking-[-0.02em] sm:text-4xl lg:text-5xl">
            Bom design começa entendendo as pessoas<span className="text-[var(--color-blue)]">.</span>{' '}
            <span className="text-[var(--color-faint)]">
              Junto pesquisa, criatividade e tecnologia para criar produtos fáceis de usar, bonitos e que geram
              resultado. A IA acelera o processo, e o olhar de designer continua no centro.
            </span>
          </p>
        </RevealOnScroll>
      </div>
    </section>
  )
}
