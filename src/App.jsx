import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBadges from './components/TrustBadges'
import SignatureDishes from './components/SignatureDishes'
import About from './components/About'
import TodaysSpecials from './components/TodaysSpecials'
import Gallery from './components/Gallery'
import MenuCategories from './components/MenuCategories'
import WhyChooseUs from './components/WhyChooseUs'
import Testimonials from './components/Testimonials'
import Location from './components/Location'
import Footer from './components/Footer'
import StickyButtons from './components/StickyButtons'

export default function App() {
  return (
    <div className="min-h-screen bg-base-900 text-cream-100 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <TrustBadges />
        <SignatureDishes />
        <About />
        <TodaysSpecials />
        <MenuCategories />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Location />
      </main>
      <Footer />
      <StickyButtons />
    </div>
  )
}
