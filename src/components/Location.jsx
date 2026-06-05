import { MapPin, Phone, MessageCircle, Clock, Navigation } from 'lucide-react'
import { BRAND } from '../data/content'

export default function Location() {
  const waLink = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(BRAND.whatsappMsg)}`

  return (
    <section id="contact" className="section-pad">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <p className="eyebrow mb-3">Visit Us</p>
          <h2 className="heading-mr text-cream-50 text-3xl sm:text-4xl lg:text-5xl mb-4">
            आमच्यापर्यंत पोहोचा
          </h2>
          <div className="gold-divider mx-auto mb-5" />
          <p className="font-devanagari text-cream-300 text-base sm:text-lg">
            बस स्टँडसमोरच — सहज सापडणारी, सोयीची जागा.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Map embed */}
          <div className="lg:col-span-3 card-surface overflow-hidden h-[360px] sm:h-[440px] lg:h-auto lg:min-h-[480px] relative">
            <iframe
              title="Hotel Godavari Location"
              src="https://maps.google.com/maps?q=Basmat%20bus%20stand%2C%20Khajipura%2C%20Basmat%2C%20Maharashtra%20431512&t=&z=15&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              className="absolute inset-0 w-full h-full grayscale-[40%] contrast-110"
              style={{ border: 0 }}
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Contact info card */}
          <div className="lg:col-span-2 card-surface p-6 lg:p-8 flex flex-col">
            {/* Address */}
            <div className="flex gap-4 pb-6 border-b border-cream-300/10">
              <div className="flex-shrink-0 h-11 w-11 rounded-full grid place-items-center bg-gold-500/15 text-gold-400">
                <MapPin size={20} />
              </div>
              <div>
                <h3 className="font-devanagari text-cream-50 font-semibold mb-1">पत्ता</h3>
                <p className="font-devanagari text-cream-200 text-sm leading-relaxed">
                  {BRAND.address}
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4 py-6 border-b border-cream-300/10">
              <div className="flex-shrink-0 h-11 w-11 rounded-full grid place-items-center bg-brand-red/20 text-brand-red">
                <Phone size={20} />
              </div>
              <div>
                <h3 className="font-devanagari text-cream-50 font-semibold mb-1">फोन नंबर</h3>
                <a
                  href={`tel:${BRAND.phoneIntl}`}
                  className="font-display text-gold-400 text-xl tracking-wide hover:text-gold-300 transition"
                >
                  {BRAND.phone}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4 py-6 border-b border-cream-300/10">
              <div className="flex-shrink-0 h-11 w-11 rounded-full grid place-items-center bg-brand-leaf/20 text-brand-leaf">
                <Clock size={20} />
              </div>
              <div>
                <h3 className="font-devanagari text-cream-50 font-semibold mb-1">वेळा</h3>
                <p className="font-devanagari text-cream-200 text-sm">{BRAND.hours}</p>
                <p className="font-devanagari text-cream-300 text-xs mt-1">सर्व दिवस उघडे</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-auto pt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a href={`tel:${BRAND.phoneIntl}`} className="btn-call justify-center">
                <Phone size={16} />
                <span className="font-devanagari text-sm">कॉल करा</span>
              </a>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp justify-center"
              >
                <MessageCircle size={16} />
                <span className="font-devanagari text-sm">व्हॉट्सअ‍ॅप</span>
              </a>
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost justify-center sm:col-span-2"
              >
                <Navigation size={16} />
                <span className="font-devanagari text-sm">दिशा मिळवा</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
