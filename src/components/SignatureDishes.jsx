import { SIGNATURE_DISHES, BRAND } from '../data/content'
import { ArrowRight } from 'lucide-react'

export default function SignatureDishes() {
  const waLink = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(BRAND.whatsappMsg)}`

  return (
    <section id="signature" className="section-pad">
      <div className="container-x">
        {/* Section heading */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <p className="eyebrow mb-3">Signature</p>
          <h2 className="heading-mr text-cream-50 text-3xl sm:text-4xl lg:text-5xl mb-4">
            आमचे खास पदार्थ
          </h2>
          <div className="gold-divider mb-5" />
          <p className="font-devanagari text-cream-300 text-base sm:text-lg">
            ग्राहकांच्या सर्वाधिक आवडीचे आणि सर्वाधिक मागणी असलेले स्वादिष्ट पदार्थ.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {SIGNATURE_DISHES.map((d) => (
            <article
              key={d.name}
              className="group card-surface overflow-hidden hover:border-gold-500/40 transition duration-500 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-base-600">
                <img
                  src={d.img}
                  alt={d.nameEn}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-base-900 via-base-900/30 to-transparent" />
                <span className="absolute top-3 right-3 rounded-full bg-gold-500 text-base-900 text-xs font-bold px-3 py-1">
                  {d.price}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-devanagari text-cream-50 text-lg font-semibold mb-1">
                  {d.name}
                </h3>
                <p className="font-display text-gold-500 text-xs italic mb-2">
                  {d.nameEn}
                </p>
                <p className="font-devanagari text-cream-300 text-sm leading-relaxed">
                  {d.desc}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <span className="font-devanagari">टेबल आरक्षित करा</span>
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}
