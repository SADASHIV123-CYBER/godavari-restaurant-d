import { Star, Quote } from 'lucide-react'
import { TESTIMONIALS } from '../data/content'

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad bg-base-800/40">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <p className="eyebrow mb-3">Testimonials</p>
          <h2 className="heading-mr text-cream-50 text-3xl sm:text-4xl lg:text-5xl mb-4">
            आमच्या ग्राहकांचे अभिप्राय
          </h2>
          <div className="gold-divider mx-auto mb-5" />
          <p className="font-devanagari text-cream-300 text-base sm:text-lg">
            जे एकदा आमच्याकडे जेवतात ते पुन्हा पुन्हा परत येतात.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.name}
              className="card-surface p-6 lg:p-7 relative hover:border-gold-500/40 transition"
            >
              <Quote
                size={36}
                className="absolute top-5 right-5 text-gold-500/20"
                aria-hidden
              />
              <div className="flex gap-0.5 mb-4 text-gold-400">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="font-devanagari text-cream-100 text-base leading-relaxed mb-6">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-cream-300/10">
                <div className="h-11 w-11 rounded-full bg-gradient-to-br from-gold-500 to-brand-red grid place-items-center text-base-900 font-display font-bold text-lg">
                  {t.name.slice(t.name.indexOf(' ') + 1, t.name.indexOf(' ') + 2) || t.name[0]}
                </div>
                <div>
                  <div className="font-devanagari text-cream-50 font-semibold text-sm">
                    {t.name}
                  </div>
                  <div className="font-devanagari text-cream-300 text-xs">{t.location}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
