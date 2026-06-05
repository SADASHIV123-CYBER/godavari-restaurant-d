import { TODAYS_SPECIALS, BRAND } from '../data/content'
import { Phone, Flame } from 'lucide-react'

export default function TodaysSpecials() {
  return (
    <section id="specials" className="section-pad relative">
      {/* Soft top accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4 bg-gold-line opacity-50" />

      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <Flame size={16} className="text-brand-red" />
            <p className="eyebrow !text-brand-red">Today&apos;s Specials</p>
            <Flame size={16} className="text-brand-red" />
          </div>
          <h2 className="heading-mr text-cream-50 text-3xl sm:text-4xl lg:text-5xl mb-4">
            आजचे विशेष पदार्थ
          </h2>
          <div className="gold-divider mx-auto mb-5" />
          <p className="font-devanagari text-cream-300 text-base sm:text-lg">
            फक्त आजसाठीच! शेफ\u200dच्या खास निवडीचे आणि ग्राहकांच्या सर्वाधिक मागणीचे पदार्थ.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TODAYS_SPECIALS.map((d, i) => (
            <article
              key={d.name}
              className="group card-surface overflow-hidden hover:border-gold-500/40 transition-all duration-500 hover:shadow-glow"
            >
              <div className="relative h-56 overflow-hidden bg-base-600">
                <img
                  src={d.img}
                  alt={d.nameEn}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute top-3 left-3 rounded-full bg-brand-red text-white text-[11px] font-devanagari font-semibold px-3 py-1 shadow-soft">
                  {d.badge}
                </span>
              </div>
              <div className="p-5 sm:p-6 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-devanagari text-cream-50 text-xl font-semibold mb-1 truncate">
                    {d.name}
                  </h3>
                  <p className="font-display text-gold-500 text-xs italic mb-2">{d.nameEn}</p>
                  <p className="font-devanagari text-cream-300 text-sm leading-relaxed">
                    {d.desc}
                  </p>
                </div>
                <div className="flex-shrink-0 text-right">
                  <div className="font-display text-gold-400 text-2xl font-bold leading-none">
                    {d.price}
                  </div>
                  <div className="font-devanagari text-cream-300 text-[11px] mt-1">पासून</div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Order strip */}
        <div className="mt-12 card-surface p-6 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-5 bg-gradient-to-r from-base-700 to-base-800">
          <div className="text-center sm:text-left">
            <h3 className="font-devanagari text-cream-50 text-xl sm:text-2xl font-semibold mb-1">
              ऑर्डर देण्यासाठी आत्ताच कॉल करा
            </h3>
            <p className="font-devanagari text-cream-300 text-sm">
              आजचे विशेष पदार्थ संपण्याआधी आपली ऑर्डर बुक करा
            </p>
          </div>
          <a href={`tel:${BRAND.phoneIntl}`} className="btn-call whitespace-nowrap">
            <Phone size={18} />
            <span className="font-devanagari">{BRAND.phone}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
