import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react'
import { BRAND, NAV_LINKS } from '../data/content'

export default function Footer() {
  const waLink = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(BRAND.whatsappMsg)}`

  return (
    <footer className="bg-base-800 border-t border-cream-300/10">
      <div className="container-x py-14 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/logo.png"
                alt="Hotel Godavari"
                className="h-14 w-14 rounded-full bg-cream-50 p-1 object-contain"
                loading="lazy"
              />
              <div>
                <div className="font-display text-cream-50 text-2xl font-bold">
                  Hotel Godavari
                </div>
                <div className="font-devanagari text-gold-500 text-sm">{BRAND.tagline}</div>
              </div>
            </div>
            <p className="font-devanagari text-cream-300 text-sm leading-relaxed max-w-md mb-6">
              बसमत मधील विश्वासू कौटुंबिक हॉटेल. ताज्या जिन्नसांपासून बनवलेले शुद्ध शाकाहारी
              पदार्थ, स्वच्छ वातावरण आणि घरगुती सेवा.
            </p>
            <div className="font-devanagari text-gold-500 italic text-base">
              &ldquo;चव परंपरेची · सेवा कुटुंबाची&rdquo;
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-3">
            <h4 className="font-devanagari text-cream-50 font-semibold mb-4 text-sm uppercase tracking-wider">
              त्वरित लिंक्स
            </h4>
            <ul className="space-y-2.5 font-devanagari">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-cream-300 text-sm hover:text-gold-400 transition"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h4 className="font-devanagari text-cream-50 font-semibold mb-4 text-sm uppercase tracking-wider">
              संपर्क
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <MapPin size={16} className="text-gold-500 mt-1 flex-shrink-0" />
                <span className="font-devanagari text-cream-300 text-sm leading-relaxed">
                  {BRAND.address}
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone size={16} className="text-gold-500 flex-shrink-0" />
                <a
                  href={`tel:${BRAND.phoneIntl}`}
                  className="font-display text-cream-100 hover:text-gold-400 transition"
                >
                  {BRAND.phone}
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <MessageCircle size={16} className="text-gold-500 flex-shrink-0" />
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-devanagari text-cream-100 text-sm hover:text-gold-400 transition"
                >
                  व्हॉट्सअ‍ॅपवर संपर्क
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <Clock size={16} className="text-gold-500 flex-shrink-0" />
                <span className="font-devanagari text-cream-300 text-sm">{BRAND.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="mt-12 pt-6 border-t border-cream-300/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-devanagari text-cream-300 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Hotel Godavari Pure Veg Restaurant. सर्व हक्क राखीव.
          </p>
          <p className="text-cream-300/60 text-xs font-body">
            Designed with care for our customers.
          </p>
        </div>
      </div>
    </footer>
  )
}
