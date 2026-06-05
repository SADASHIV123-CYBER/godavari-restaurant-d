import { Leaf, Users, MapPin, Tag } from 'lucide-react'
import { TRUST_BADGES } from '../data/content'

const ICON_MAP = { Leaf, Users, MapPin, Tag }

export default function TrustBadges() {
  return (
    <section
      aria-label="Trust badges"
      className="relative -mt-12 lg:-mt-16 z-10"
    >
      <div className="container-x">
        <div className="card-surface bg-base-800/95 backdrop-blur-lg p-4 sm:p-6 lg:p-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {TRUST_BADGES.map((b, i) => {
            const Icon = ICON_MAP[b.icon]
            return (
              <div
                key={b.label}
                className="flex items-center gap-3 sm:gap-4 px-2 sm:px-4 py-2 sm:py-3 rounded-xl hover:bg-base-700/60 transition"
              >
                <div className="flex-shrink-0 h-11 w-11 sm:h-12 sm:w-12 rounded-full grid place-items-center bg-gradient-to-br from-gold-500/20 to-gold-700/10 border border-gold-500/30 text-gold-400">
                  <Icon size={20} />
                </div>
                <div className="font-devanagari text-cream-100 text-sm sm:text-base font-medium leading-tight">
                  {b.label}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
