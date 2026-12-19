import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import Technologies from './components/Technologies'
import Process from './components/Process'
import WhyChoose from './components/WhyChoose'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { FloatingWhatsApp } from './components/ContactLinks'

export default function App() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-lime focus:px-4 focus:py-2 focus:text-charcoal">Skip to content</a>
      <Navbar />
      <main>
        <Hero /><About /><Services /><Projects /><Technologies /><Process /><WhyChoose /><FAQ /><Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
