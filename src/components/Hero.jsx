import { Phone, MessageCircle, Star } from 'lucide-react'
import { BRAND } from '../data/content'

export default function Hero() {
  const waLink = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(BRAND.whatsappMsg)}`

  return (
    <section id="home" className="relative min-h-[100svh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1800&q=80"
          alt=""
          aria-hidden
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        {/* Layered overlays for legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-base-900/85 via-base-900/70 to-base-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-base-900/90 via-base-900/40 to-transparent" />
        <div className="absolute inset-0 bg-radial-gold opacity-40" />
      </div>

      {/* Content */}
      <div className="container-x relative pt-28 pb-20 lg:pt-32">
        <div className="max-w-3xl">
          {/* Eyebrow with rating */}
          <div className="inline-flex items-center gap-3 rounded-full border border-gold-500/30 bg-base-900/40 backdrop-blur px-4 py-2 mb-6 animate-fade-in">
            <div className="flex items-center gap-0.5 text-gold-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
            </div>
            <span className="font-devanagari text-cream-100 text-sm">
              बसमतचे आवडते कौटुंबिक हॉटेल
            </span>
          </div>

          {/* Brand name + title */}
          <div className="animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <h1 className="heading-en text-cream-50 text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold mb-2">
              Hotel <span className="text-gold-500">Godavari</span>
            </h1>
            <div className="h-px w-32 bg-gold-line mb-6" />
            <h2 className="heading-mr text-cream-100 text-2xl sm:text-3xl lg:text-4xl font-normal mb-6">
              शुद्ध शाकाहारी हॉटेल
              <span className="block text-gold-400 mt-2 text-xl sm:text-2xl lg:text-3xl">
                जिथे चव होते परंपरेची, सेवा होते कुटुंबाची
              </span>
            </h2>
          </div>

          {/* Sub-copy */}
          <p
            className="font-devanagari text-cream-200 text-base sm:text-lg max-w-2xl mb-8 leading-relaxed animate-fade-up"
            style={{ animationDelay: '0.25s' }}
          >
            ताज्या जिन्नसांपासून बनवलेले पारंपरिक महाराष्ट्रीयन आणि भारतीय शाकाहारी पदार्थ.
            स्वच्छ स्वयंपाकघर, कौटुंबिक वातावरण आणि परवडणारी किंमत.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap items-center gap-3 animate-fade-up"
            style={{ animationDelay: '0.4s' }}
          >
            <a href={`tel:${BRAND.phoneIntl}`} className="btn-primary">
              <Phone size={18} />
              <span className="font-devanagari">आता कॉल करा</span>
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle size={18} />
              <span className="font-devanagari">व्हॉट्सअ‍ॅपवर चॅट</span>
            </a>
            <a href="#menu" className="btn-ghost">
              <span className="font-devanagari">मेनू पहा</span>
            </a>
          </div>

          {/* Quick info chips */}
          <div
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-devanagari text-cream-300 animate-fade-up"
            style={{ animationDelay: '0.55s' }}
          >
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500 animate-shimmer" />
              आता उघडले आहे · {BRAND.hours}
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-leaf" />
              १००% शुद्ध शाकाहारी
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
              किंमत: {BRAND.priceRange}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-cream-300/60 animate-float">
        <span className="font-devanagari text-xs uppercase tracking-widest">खाली स्क्रोल करा</span>
        <div className="h-8 w-px bg-gold-500/40" />
      </div>
    </section>
  )
}
