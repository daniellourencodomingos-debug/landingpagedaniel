import { scrollToId } from '../lib/scroll'

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)]">
      <div className="container-page flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-[var(--color-muted)]">
        <p>© {new Date().getFullYear()} Daniel Lourenço Domingos</p>
        <a href="#hero" onClick={(e) => scrollToId(e, 'hero')} className="transition-colors hover:text-[var(--color-text)]">
          Voltar ao topo ↑
        </a>
      </div>
    </footer>
  )
}
