const CLIENTS = [
  'Amil',
  'Alfaparf Milano',
  'Grupo Koosmetics',
  'Cia Beauty',
  'Grupo Bioclean',
  'EXO',
  'Inforcomp',
  'Globo',
]

/**
 * Faixa de marcas atendidas, logo após o Hero. A lista vai duplicada para o
 * loop ficar contínuo (animate-marquee, CSS puro).
 */
export default function TrustedBy() {
  const items = [...CLIENTS, ...CLIENTS]

  return (
    <section aria-label="Marcas atendidas" className="border-y border-[var(--color-line)] py-8">
      <p className="eyebrow container-page mb-5 text-center">Projetos entregues para</p>
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--color-bg)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--color-bg)] to-transparent" />
        <ul className="flex w-max animate-marquee gap-16 motion-reduce:animate-none">
          {items.map((name, i) => (
            <li
              key={`${name}-${i}`}
              aria-hidden={i >= CLIENTS.length || undefined}
              className="whitespace-nowrap font-display text-xl font-semibold tracking-[-0.01em] text-[var(--color-muted)]"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
