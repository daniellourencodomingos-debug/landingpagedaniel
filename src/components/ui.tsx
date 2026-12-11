import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import RevealOnScroll from './RevealOnScroll'

type ButtonProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary'
  external?: boolean
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void
}

/** Botão do Figma (componente "Botão", estilos Primário e Secundário). */
export function Button({ href, children, variant = 'primary', external, onClick }: ButtonProps) {
  const base =
    'group inline-flex items-center gap-2 rounded-full px-5 py-3 text-[15px] font-medium transition-[transform,background-color,border-color] duration-200 active:scale-[0.98]'
  const styles =
    variant === 'primary'
      ? 'bg-white text-[var(--color-bg)] hover:bg-[#e6e6ea]'
      : 'border border-[var(--color-line-strong)] text-[var(--color-text)] hover:border-white/30 hover:bg-white/[0.04]'
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className={`${base} ${styles}`}
    >
      {children}
      {external && (
        <ArrowUpRight
          size={15}
          aria-hidden="true"
          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </a>
  )
}

/** Título em 2 tons: a primeira parte em branco, o fim em cinza. */
export function TwoTone({ strong, soft }: { strong: string; soft?: string }) {
  return (
    <>
      {strong}
      {soft && <span className="text-[var(--color-faint)]"> {soft}</span>}
    </>
  )
}

export function SectionHeader({ eyebrow, title, aside }: { eyebrow: string; title: ReactNode; aside?: string }) {
  return (
    <RevealOnScroll className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="display mt-4 max-w-3xl text-4xl sm:text-5xl lg:text-[56px]">{title}</h2>
      </div>
      {aside && <p className="max-w-xs text-[15px] leading-relaxed text-[var(--color-muted)]">{aside}</p>}
    </RevealOnScroll>
  )
}
