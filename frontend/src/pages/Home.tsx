import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Pricing from '../components/Pricing'
import CaseStudies from '../components/CaseStudies'
import About from '../components/About'
import Contact from '../components/copycontuct'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'

function Home() {
  return (
    <main style={{ background: '#F0FDF4', minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <Services />
      <Pricing />
      <CaseStudies />
      <About />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}

export default Home