import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useActiveSection } from '../lib/useActiveSection'
import { scrollToId } from '../lib/scroll'

const LINKS = [
  { id: 'cases', label: 'Cases' },
  { id: 'como-trabalho', label: 'Como trabalho' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'contato', label: 'Contato' },
]
const SECTION_IDS = ['hero', ...LINKS.map((l) => l.id)]

/** Navegação em pílula flutuante, como no Figma. */
export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setOpen(false)
    scrollToId(e, id)
  }

  return (
    <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <nav
        aria-label="Principal"
        className={`flex w-full items-center gap-1 rounded-full border p-1.5 pl-5 backdrop-blur-md transition-colors duration-300 md:w-auto ${
          scrolled ? 'border-[var(--color-line-strong)] bg-[#0e0e12]/80' : 'border-[var(--color-line)] bg-[#0e0e12]/50'
        }`}
      >
        <a href="#hero" onClick={(e) => go(e, 'hero')} className="mr-3 font-display text-[15px] font-bold tracking-tight whitespace-nowrap" aria-label="DanDesignUX, voltar ao início">
          DanDesign<span className="text-[var(--color-blue)]">UX</span>
        </a>

        <ul className="hidden items-center md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={(e) => go(e, l.id)}
                aria-current={active === l.id ? 'true' : undefined}
                className={`rounded-full px-3 py-2 text-sm transition-colors ${
                  active === l.id ? 'text-[var(--color-text)]' : 'text-[var(--color-muted)] hover:text-[var(--color-text)]'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contato"
          onClick={(e) => go(e, 'contato')}
          className="ml-2 hidden rounded-full bg-white px-4 py-2 text-sm font-medium text-[var(--color-bg)] transition-colors hover:bg-[#e6e6ea] md:inline-flex"
        >
          Vamos conversar
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          className="ml-auto grid h-9 w-9 place-items-center rounded-full md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-4 top-16 rounded-3xl border border-[var(--color-line-strong)] bg-[#0e0e12]/95 p-3 backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col">
              {LINKS.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={(e) => go(e, l.id)} className="block rounded-2xl px-4 py-3 text-base">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
