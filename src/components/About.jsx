import { Leaf, ShieldCheck, Heart, Users } from 'lucide-react'

const PILLARS = [
  { icon: Leaf, title: 'पारंपरिक चव', desc: 'पिढ्यानपिढ्या जपलेल्या रेसिपीतून बनवलेले शुद्ध शाकाहारी पदार्थ.' },
  { icon: ShieldCheck, title: 'खात्रीची स्वच्छता', desc: 'स्वयंपाकघरापासून टेबलापर्यंत पूर्ण स्वच्छता आणि हायजिन.' },
  { icon: Heart, title: 'घरगुती सेवा', desc: 'प्रत्येक ग्राहक आमच्यासाठी कुटुंबाचा भाग आहे.' },
  { icon: Users, title: 'कौटुंबिक जागा', desc: 'मुले, मोठे, सर्वांसाठी आरामदायी आणि सुरक्षित वातावरण.' },
]

export default function About() {
  return (
    <section id="about" className="section-pad bg-base-800/40">
      <div className="container-x">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-soft">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80"
                alt="Restaurant interior"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Decorative offset card */}
            <div className="hidden sm:block absolute -bottom-6 -right-6 lg:-right-10 w-48 lg:w-56 card-surface p-5 bg-base-700">
              <div className="font-display text-gold-500 text-4xl font-bold">२+</div>
              <p className="font-devanagari text-cream-200 text-sm leading-tight mt-1">
                वर्षांचा अनुभव बसमत मधील ग्राहकांच्या सेवेत
              </p>
            </div>
            {/* Floating accent */}
            <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full bg-gold-500/10 blur-2xl pointer-events-none" />
          </div>

          {/* Content side */}
          <div>
            <p className="eyebrow mb-3">आमच्याबद्दल</p>
            <h2 className="heading-mr text-cream-50 text-3xl sm:text-4xl lg:text-5xl mb-4">
              जिथे जेवण नाही, अनुभव दिला जातो
            </h2>
            <div className="gold-divider mb-6" />
            <p className="font-devanagari text-cream-200 text-base lg:text-lg leading-relaxed mb-4">
              <span className="font-display text-gold-500 font-semibold">Hotel Godavari</span> ही बसमत मधील एक विश्वासू
              शुद्ध शाकाहारी हॉटेल आहे. बस स्टँडसमोरच असल्याने प्रवासी, स्थानिक नागरिक
              आणि कुटुंबांसाठी आमची जागा नेहमीच पहिली पसंती ठरते.
            </p>
            <p className="font-devanagari text-cream-300 text-base leading-relaxed mb-8">
              ताज्या जिन्नसांचा वापर, स्वच्छ स्वयंपाकघर, आणि घरगुती चव — हेच आमच्या यशाचे
              रहस्य. प्रत्येक थाळी, प्रत्येक डोसा, प्रत्येक बिर्याणी मनापासून तयार केली जाते.
            </p>

            {/* Pillars grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {PILLARS.map((p) => {
                const Icon = p.icon
                return (
                  <div
                    key={p.title}
                    className="flex gap-4 p-4 rounded-xl border border-cream-300/10 bg-base-800/60 hover:border-gold-500/30 transition"
                  >
                    <div className="flex-shrink-0 h-11 w-11 rounded-full grid place-items-center bg-gold-500/15 text-gold-400">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="font-devanagari text-cream-100 font-semibold mb-1">
                        {p.title}
                      </h3>
                      <p className="font-devanagari text-cream-300 text-sm leading-snug">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
