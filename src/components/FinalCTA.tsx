import { MessageCircle } from 'lucide-react'
import { WHATSAPP_URL } from '../lib/contact'
import { EMAIL, LINKEDIN_URL } from '../lib/links'
import RevealOnScroll from './RevealOnScroll'
import { Button } from './ui'

export default function FinalCTA() {
  return (
    <section id="contato" aria-label="Contato" className="relative isolate scroll-mt-24 overflow-hidden py-36 sm:py-48">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[34rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-[120px]"
        style={{ background: 'radial-gradient(ellipse, var(--color-blue), transparent 70%)' }}
        aria-hidden="true"
      />
      <RevealOnScroll className="container-page text-center">
        <p className="eyebrow">05 · Contato</p>
        <h2 className="display mx-auto mt-6 max-w-4xl text-5xl sm:text-7xl lg:text-[96px] lg:leading-[0.98]">
          Vamos criar
          <br />
          <span className="text-[var(--color-faint)]">algo juntos?</span>
        </h2>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[15px] font-medium text-[var(--color-bg)] transition-colors hover:bg-[#e6e6ea]"
          >
            <MessageCircle size={16} aria-hidden="true" />
            Chamar no WhatsApp
          </a>
          <Button href={`mailto:${EMAIL}`} variant="secondary">
            Enviar e-mail
          </Button>
          <Button href={LINKEDIN_URL} variant="secondary" external>
            Ver LinkedIn
          </Button>
        </div>
      </RevealOnScroll>
    </section>
  )
}
