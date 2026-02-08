import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import ProductsSection from "@/components/products-section"
import StatsTestimonialsSection from "@/components/stats-testimonials-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"
import TeaserSection from "@/components/teaser-section"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <AboutSection />
      <ProductsSection />
      <StatsTestimonialsSection />
      <ContactSection />
      <TeaserSection />
      <Footer />
    </div>
  )
}
