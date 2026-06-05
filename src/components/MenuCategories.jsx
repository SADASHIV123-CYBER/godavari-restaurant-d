import {
  Flame,
  UtensilsCrossed,
  Soup,
  Wheat,
  GlassWater,
  IceCream,
  ArrowUpRight,
} from 'lucide-react'
import { MENU_CATEGORIES, BRAND } from '../data/content'

const ICON_MAP = { Flame, UtensilsCrossed, Soup, Wheat, GlassWater, IceCream }

export default function MenuCategories() {
  const waLink = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
    'नमस्कार, मला हॉटेल गोदावरीचा संपूर्ण मेनू पाहायचा आहे.',
  )}`

  return (
    <section id="menu" className="section-pad">
      <div className="container-x">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">Our Menu</p>
            <h2 className="heading-mr text-cream-50 text-3xl sm:text-4xl lg:text-5xl mb-4">
              आमचे मेनू विभाग
            </h2>
            <div className="gold-divider mb-5" />
            <p className="font-devanagari text-cream-300 text-base sm:text-lg">
              स्टार्टर्सपासून गोड पदार्थांपर्यंत — प्रत्येक चवीसाठी काहीतरी खास.
            </p>
          </div>
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-ghost self-start">
            <span className="font-devanagari">संपूर्ण मेनू मागवा</span>
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {MENU_CATEGORIES.map((c) => {
            const Icon = ICON_MAP[c.icon]
            return (
              <article
                key={c.title}
                className="group card-surface p-6 lg:p-7 hover:border-gold-500/40 transition-all hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="h-14 w-14 rounded-xl grid place-items-center bg-gradient-to-br from-gold-500/15 to-brand-red/10 border border-gold-500/20 text-gold-400 transition group-hover:scale-110">
                    <Icon size={26} />
                  </div>
                  <span className="font-devanagari text-xs text-cream-300 bg-base-800 px-3 py-1 rounded-full border border-cream-300/10">
                    {c.count}
                  </span>
                </div>
                <h3 className="font-devanagari text-cream-50 text-xl font-semibold mb-1">
                  {c.title}
                </h3>
                <p className="font-display text-gold-500 italic text-sm mb-3">{c.titleEn}</p>
                <p className="font-devanagari text-cream-300 text-sm leading-relaxed">
                  {c.desc}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
