const ITEMS = ['UX/UI design', 'Criatividade', 'Design systems', 'IA no processo', 'Prototipação']

/** Faixa que corre na horizontal, separando o manifesto dos números. */
export default function Marquee() {
  const row = [...ITEMS, ...ITEMS, ...ITEMS]
  return (
    <div className="overflow-hidden border-y border-[var(--color-line)] py-7" aria-hidden="true">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {row.map((label, i) => (
              <span key={i} className="flex items-center font-mono text-lg font-medium uppercase tracking-[0.06em] text-[var(--color-faint)]">
                <span className="px-8">{label}</span>
                <span className="text-[var(--color-blue)]">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
