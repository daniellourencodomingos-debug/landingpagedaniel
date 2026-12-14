import { scrollToId } from '../lib/scroll'
import { BEHANCE_URL, EMAIL, LINKEDIN_URL } from '../lib/links'

const LINKS = [
  { href: LINKEDIN_URL, label: 'LinkedIn', external: true },
  { href: BEHANCE_URL, label: 'Behance', external: true },
  { href: `mailto:${EMAIL}`, label: 'E-mail', external: false },
]

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)]">
      <div className="container-page flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-[var(--color-muted)]">
        <p>© {new Date().getFullYear()} DanDesignUX · Daniel Lourenço Domingos</p>
        <nav aria-label="Redes" className="flex gap-6">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="transition-colors hover:text-[var(--color-text)]"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#hero" onClick={(e) => scrollToId(e, 'hero')} className="transition-colors hover:text-[var(--color-text)]">
          Voltar ao topo ↑
        </a>
      </div>
    </footer>
  )
}
