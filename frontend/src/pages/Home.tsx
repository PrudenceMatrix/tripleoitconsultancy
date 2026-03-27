import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'

function Home() {
  return (
    <main style={{ background: '#F0FDF4', minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <Services />
    </main>
  )
}

export default Home