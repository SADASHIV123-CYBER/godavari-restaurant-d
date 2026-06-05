import { Phone, MessageCircle } from 'lucide-react'
import { BRAND } from '../data/content'

export default function StickyButtons() {
  const waLink = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(BRAND.whatsappMsg)}`

  return (
    <div className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-40 flex flex-col gap-3">
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="h-14 w-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-soft hover:scale-110 transition relative"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
        <MessageCircle size={24} className="relative" />
      </a>
      <a
        href={`tel:${BRAND.phoneIntl}`}
        aria-label="Call"
        className="h-14 w-14 rounded-full bg-brand-red text-white grid place-items-center shadow-soft hover:scale-110 transition"
      >
        <Phone size={22} />
      </a>
    </div>
  )
}
