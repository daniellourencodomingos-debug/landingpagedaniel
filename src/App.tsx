import ScrollProgress from './components/ScrollProgress'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Manifesto from './components/Manifesto'
import Marquee from './components/Marquee'
import Numbers from './components/Numbers'
import Cases from './components/Cases'
import Process from './components/Process'
import BeyondUX from './components/BeyondUX'
import Testimonials from './components/Testimonials'
import About from './components/About'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <a
        href="#cases"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-black"
      >
        Pular para os cases
      </a>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Marquee />
        <Numbers />
        <Cases />
        <Process />
        <BeyondUX />
        <Testimonials />
        <About />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
