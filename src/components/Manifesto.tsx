import RevealOnScroll from './RevealOnScroll'

export default function Manifesto() {
  return (
    <section aria-label="Manifesto" className="py-28 sm:py-40">
      <div className="container-page">
        <RevealOnScroll>
          <p className="eyebrow">Manifesto</p>
          <p className="mt-8 max-w-5xl font-display text-3xl font-medium leading-[1.22] tracking-[-0.02em] sm:text-4xl lg:text-5xl">
            Pego dados, regras e hierarquias difíceis e transformo em telas que as pessoas entendem na primeira
            olhada<span className="text-[var(--color-blue)]">.</span>{' '}
            <span className="text-[var(--color-faint)]">
              Design system dá a base, IA acelera o caminho e o critério continua sendo de quem desenha.
            </span>
          </p>
        </RevealOnScroll>
      </div>
    </section>
  )
}
