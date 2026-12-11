import danielPortrait from '../assets/daniel-portrait-hero.jpg'
import RevealOnScroll from './RevealOnScroll'
import { TwoTone } from './ui'

const PATH = ['Arte-finalista', 'Designer de marketing', 'UX/UI designer']

export default function About() {
  return (
    <section id="sobre" aria-label="Quem é o Daniel" className="scroll-mt-24 py-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <RevealOnScroll>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)]">
            <img
              src={danielPortrait}
              alt="Retrato de Daniel Lourenço Domingos"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-[62%_center]"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[var(--color-bg)]/70 to-transparent" />
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.08}>
          <p className="eyebrow">04 · Quem é o Daniel?</p>
          <h2 className="display mt-4 text-4xl sm:text-5xl lg:text-[56px]">
            <TwoTone strong="De arte-finalista" soft="a UX/UI designer." />
          </h2>
          <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-[var(--color-muted)]">
            São 12 anos em tecnologia. Comecei como arte-finalista, passei pelo design de marketing e hoje sou UX/UI
            designer de produtos digitais. Essa trajetória me deu um olhar criativo e visual que levo para cada projeto.
          </p>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-[var(--color-muted)]">
            Tenho duas pós-graduações, uma delas em UX Design, bacharelado em marketing, cursos de design e publicidade
            e o certificado de UX do Google. Estou sempre atualizado com tecnologia e IA.
          </p>
          <ol className="mt-9 flex flex-wrap items-center gap-2" aria-label="Trajetória">
            {PATH.map((step, i) => (
              <li key={step} className="flex items-center gap-2">
                <span
                  className={`rounded-full border px-4 py-2 text-sm ${
                    i === PATH.length - 1
                      ? 'border-[var(--color-blue)]/70 bg-[var(--color-blue)]/10 text-[var(--color-text)]'
                      : 'border-[var(--color-line-strong)] text-[var(--color-muted)]'
                  }`}
                >
                  {step}
                </span>
                {i < PATH.length - 1 && <span className="text-[var(--color-faint)]" aria-hidden="true">→</span>}
              </li>
            ))}
          </ol>
        </RevealOnScroll>
      </div>
    </section>
  )
}
