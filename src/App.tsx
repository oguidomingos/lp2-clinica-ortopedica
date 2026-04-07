import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { StatsBar } from './components/StatsBar'
import { Conditions } from './components/Conditions'
import { Procedures } from './components/Procedures'
import { Testimonials } from './components/Testimonials'
import { GoogleReviews } from './components/GoogleReviews'
import { About } from './components/About'
import { ClinicPhotos } from './components/ClinicPhotos'
import { Map } from './components/Map'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { StickyCtaMobile } from './components/StickyCtaMobile'

function App() {
  return (
    <>
      {/* 1. Header com telefone + nav */}
      <Header />

      {/* 2. Hero com headline + diferenciais + CTA WhatsApp */}
      <Hero />

      {/* 3. Stats bar */}
      <StatsBar />

      {/* 4. Condições tratadas */}
      <Conditions />

      {/* 5. Procedimentos */}
      <Procedures />

      {/* 6. Depoimentos */}
      <Testimonials />

      {/* 7. Badge Google Reviews */}
      <GoogleReviews />

      {/* 8. Sobre a clínica */}
      <About />

      {/* 9. Fotos da clínica */}
      <ClinicPhotos />

      {/* 10. Mapa + endereço */}
      <Map />

      {/* 11. FAQ */}
      <Faq />

      {/* 12. Footer com CRM/RQE */}
      <Footer />

      {/* 13. CTA fixo mobile */}
      <StickyCtaMobile />
    </>
  )
}

export default App
