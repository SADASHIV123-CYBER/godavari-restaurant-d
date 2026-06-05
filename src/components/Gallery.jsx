import { GALLERY } from '../data/content'

export default function Gallery() {
  return (
    <section id="gallery" className="section-pad bg-base-800/40">
      <div className="container-x">
        <div className="max-w-2xl mb-10 lg:mb-14">
          <p className="eyebrow mb-3">Gallery</p>
          <h2 className="heading-mr text-cream-50 text-3xl sm:text-4xl lg:text-5xl mb-4">
            एक नजर आत
          </h2>
          <div className="gold-divider mb-5" />
          <p className="font-devanagari text-cream-300 text-base sm:text-lg">
            आमच्या हॉटेलचे वातावरण, स्वादिष्ट पदार्थ आणि हसते-खेळते ग्राहक.
          </p>
        </div>

        {/* Mosaic grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {GALLERY.map((src, i) => {
            // Vary tile sizes for editorial feel
            const isFeature = i === 0 || i === 3
            return (
              <div
                key={src}
                className={`relative overflow-hidden rounded-xl bg-base-700 group ${
                  isFeature ? 'col-span-2 row-span-2 aspect-square' : 'aspect-square'
                }`}
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  aria-hidden="true"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-base-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
