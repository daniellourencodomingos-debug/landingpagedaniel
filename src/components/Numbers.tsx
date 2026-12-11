import RevealOnScroll from './RevealOnScroll'

const STATS = [
  ['12', 'anos em tecnologia e design'],
  ['2', 'pós-graduações, uma delas em UX Design'],
  ['3', 'frentes criativas: UX/UI, motion e redes sociais'],
  ['IA', 'sempre atualizado com as ferramentas novas'],
]

export default function Numbers() {
  return (
    <section aria-label="Em números" className="py-24">
      <dl className="container-page grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
        {STATS.map(([value, label], i) => (
          <RevealOnScroll key={value} delay={i * 0.06} className="border-l border-[var(--color-line-strong)] pl-6">
            <dt className="sr-only">{label}</dt>
            <dd className="display text-5xl lg:text-[56px]">{value}</dd>
            <dd className="mt-3 max-w-[14rem] text-sm leading-relaxed text-[var(--color-muted)]">{label}</dd>
          </RevealOnScroll>
        ))}
      </dl>
    </section>
  )
}
