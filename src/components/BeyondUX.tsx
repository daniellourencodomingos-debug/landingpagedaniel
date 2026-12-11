import { ArrowUpRight } from 'lucide-react'
import motionPoster from '../assets/motion-creative-poster.jpg'
import { useAutoplayVideo } from '../lib/useAutoplayVideo'
import { BEHANCE_URL, PETSHOP_REEL_URL } from '../lib/links'
import RevealOnScroll from './RevealOnScroll'
import { SectionHeader, TwoTone } from './ui'

const motionVideoSrc = './videos/motion-creative.mp4'

const FRONTS = [
  {
    tag: 'Motion',
    title: 'Motion e prototipação',
    text: 'Animações e microinterações que explicam o produto sem precisar de texto.',
    link: null,
  },
  {
    tag: 'Social',
    title: 'Mídias sociais',
    text: 'Direção de arte e conteúdo para marcas, do post ao carrossel.',
    link: { href: BEHANCE_URL, label: 'Ver no Behance' },
  },
  {
    tag: 'IA',
    title: 'Design com IA',
    text: 'Uso as ferramentas de IA mais atuais para pesquisar, prototipar e até colocar projetos no ar.',
    link: { href: PETSHOP_REEL_URL, label: 'Ver animação feita com IA' },
  },
]

export default function BeyondUX() {
  const videoRef = useAutoplayVideo<HTMLVideoElement>(motionVideoSrc)

  return (
    <section id="alem-do-ux" aria-label="Além do UX" className="scroll-mt-24 py-28">
      <div className="container-page">
        <SectionHeader
          eyebrow="03 · Além do UX"
          title={<TwoTone strong="Criatividade" soft="além do UX." />}
          aside="Motion, redes sociais e IA alimentam meu olhar de produto."
        />

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {FRONTS.map((f, i) => (
            <RevealOnScroll key={f.tag} delay={i * 0.06} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)]">
                {f.tag === 'Motion' && (
                  <video
                    ref={videoRef}
                    className="aspect-video w-full object-cover"
                    poster={motionPoster}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-label="Trecho de vídeo de motion design"
                  />
                )}
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--color-blue)]">{f.tag}</p>
                  <h3 className="mt-4 font-display text-[22px] font-semibold tracking-[-0.01em]">{f.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[var(--color-muted)]">{f.text}</p>
                  {f.link && (
                    <a
                      href={f.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-blue)]"
                    >
                      {f.link.label}
                      <ArrowUpRight size={15} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
