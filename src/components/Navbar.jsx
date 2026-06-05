import { useEffect, useState } from 'react'
import { Phone, MessageCircle, Menu, X } from 'lucide-react'
import { BRAND, NAV_LINKS } from '../data/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const waLink = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(BRAND.whatsappMsg)}`

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-base-900/90 backdrop-blur-lg border-b border-cream-300/10'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex items-center justify-between h-[68px] lg:h-[80px]">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-3 group">
          <img
            src="/logo.png"
            alt="Hotel Godavari"
            className="h-10 w-10 lg:h-12 lg:w-12 rounded-full bg-cream-50 object-contain p-0.5"
            loading="eager"
          />
          <div className="leading-tight">
            <div className="font-display text-cream-50 text-lg lg:text-xl font-bold tracking-wide">
              Hotel Godavari
            </div>
            <div className="font-devanagari text-gold-500 text-[11px] lg:text-xs">
              {BRAND.tagline}
            </div>
          </div>
        </a>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-8 font-devanagari text-cream-200">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-sm transition-colors hover:text-gold-400 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-px after:bg-gold-500 after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTAs (desktop) */}
        <div className="hidden lg:flex items-center gap-3">
          <a href={`tel:${BRAND.phoneIntl}`} className="btn-call !py-2 !px-4 text-sm">
            <Phone size={16} />
            <span className="font-devanagari">कॉल करा</span>
          </a>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp !py-2 !px-4 text-sm"
          >
            <MessageCircle size={16} />
            <span className="font-devanagari">व्हॉट्सअ‍ॅप</span>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 text-cream-100 rounded-lg hover:bg-base-700 transition"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out bg-base-900/95 backdrop-blur-lg ${
          open ? 'max-h-[480px] border-t border-cream-300/10' : 'max-h-0'
        }`}
      >
        <ul className="container-x py-4 flex flex-col gap-1 font-devanagari">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 px-2 text-cream-100 border-b border-cream-300/5 hover:text-gold-400 transition"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="grid grid-cols-2 gap-3 mt-4">
            <a href={`tel:${BRAND.phoneIntl}`} className="btn-call justify-center !py-3 text-sm">
              <Phone size={16} /> कॉल
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp justify-center !py-3 text-sm"
            >
              <MessageCircle size={16} /> चॅट
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
