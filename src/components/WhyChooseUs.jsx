import { Sprout, Leaf, Sparkles, Users, Timer, IndianRupee } from 'lucide-react'
import { WHY_CHOOSE_US } from '../data/content'

const ICON_MAP = { Sprout, Leaf, Sparkles, Users, Timer, IndianRupee }

export default function WhyChooseUs() {
  return (
    <section id="why" className="section-pad relative overflow-hidden">
      {/* Soft background accent */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-gold-500/5 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-brand-red/5 blur-3xl pointer-events-none" />

      <div className="container-x relative">
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <p className="eyebrow mb-3">Why Choose Us</p>
          <h2 className="heading-mr text-cream-50 text-3xl sm:text-4xl lg:text-5xl mb-4">
            आम्हाला का निवडावे?
          </h2>
          <div className="gold-divider mx-auto mb-5" />
          <p className="font-devanagari text-cream-300 text-base sm:text-lg">
            बसमत मधील कुटुंबे आम्हाला निवडतात कारण आम्ही गुणवत्तेवर तडजोड करत नाही.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_CHOOSE_US.map((item, i) => {
            const Icon = ICON_MAP[item.icon]
            return (
              <div
                key={item.title}
                className="relative card-surface p-6 lg:p-7 hover:border-gold-500/40 transition"
              >
                {/* Number watermark */}
                <span className="absolute top-4 right-5 font-display text-gold-500/15 text-5xl font-bold pointer-events-none select-none">
                  ०{i + 1}
                </span>

                <div className="h-12 w-12 rounded-full grid place-items-center bg-gold-500 text-base-900 mb-5">
                  <Icon size={22} />
                </div>
                <h3 className="font-devanagari text-cream-50 text-lg font-semibold mb-2">
                  {item.title}
                </h3>
                <p className="font-devanagari text-cream-300 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
