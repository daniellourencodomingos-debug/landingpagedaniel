import { motion, type Variants } from 'framer-motion'
import danielPortrait from '../assets/daniel-portrait-hero.jpg'
import { Button } from './ui'
import { scrollToId } from '../lib/scroll'

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } }
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  return (
    <section id="hero" aria-label="Introdução" className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
      {/* Retrato à direita, fundido ao preto pelas bordas (esquerda e base). */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[62%]"
        aria-hidden="true"
      >
        <img
          src={danielPortrait}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[70%_center] opacity-60 lg:opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-bg)] via-[var(--color-bg)]/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[var(--color-bg)] to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[var(--color-bg)] to-transparent" />
      </motion.div>
      <div
        className="pointer-events-none absolute -right-40 top-1/3 -z-10 h-[38rem] w-[38rem] rounded-full opacity-30 blur-[120px]"
        style={{ background: 'radial-gradient(circle, var(--color-blue), transparent 70%)' }}
        aria-hidden="true"
      />

      <motion.div variants={container} initial="hidden" animate="show" className="container-page w-full pb-24 pt-36">
        <motion.p variants={item} className="eyebrow flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-green)]" aria-hidden="true" />
          UX/UI designer · 12 anos · produto B2B · design systems
        </motion.p>

        <motion.h1 variants={item} className="display mt-7 max-w-4xl text-[44px] leading-[0.98] sm:text-7xl lg:text-[92px]">
          Transformo complexidade
          <span className="animate-caret text-[var(--color-blue)]" aria-hidden="true">_</span>
          <br />
          <span className="text-[var(--color-faint)]">em clareza.</span>
        </motion.h1>

        <motion.p variants={item} className="mt-7 max-w-xl text-lg leading-relaxed text-[var(--color-muted)] sm:text-xl">
          Desenho interfaces para produtos B2B complexos, com design system e IA no fluxo de trabalho para entregar
          resultado de negócio mais rápido.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap gap-3">
          <Button href="#cases" onClick={(e) => scrollToId(e, 'cases')}>
            Ver cases
          </Button>
          <Button href="#contato" variant="secondary" onClick={(e) => scrollToId(e, 'contato')}>
            Vamos conversar
          </Button>
        </motion.div>

        <motion.p variants={item} className="eyebrow mt-20 text-[var(--color-faint)]">
          Role para ver ↓
        </motion.p>
      </motion.div>
    </section>
  )
}
