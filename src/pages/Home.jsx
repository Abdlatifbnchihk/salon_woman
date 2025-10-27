import Navigation from './../components/Navigation'
import HeroSection from './../components/HeroSection'
import ServicesSection from './../components/ServicesSection'
import AboutSection from './../components/AboutSection'
import GallerySection from './../components/GallerySection'
import ContactSection from './../components/ContactSection'
import Footer from './../components/Footer'
import ScrollToTop from './../components/ScrollToTop'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-rose-50">
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <GallerySection />
      <ContactSection />
      <Footer />
      <ScrollToTop />
    </div>
  )
}
