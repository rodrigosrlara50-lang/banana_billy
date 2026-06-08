import HeroSection from './components/HeroSection'
import MenuStations from './components/MenuStations'
import AumigosSection from './components/AumigosSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen font-sans overflow-x-hidden">
      <HeroSection />
      <MenuStations />
      <AumigosSection />
      <Footer />
    </div>
  )
}

export default App
