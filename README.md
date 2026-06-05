# Hotel Godavari — Pure Veg Restaurant Demo

A premium, conversion-focused demo website for **Hotel Godavari Pure Veg Restaurant**, Basmat.

Built with **React + Vite + Tailwind CSS**. Fully responsive, mobile-first, lightweight, and production-ready. All copy is in **Marathi (मराठी)**.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the build
npm run preview
```

Dev server will run on http://localhost:5173

---

## 📂 Project Structure

```
hotel-godavari/
├── public/
│   └── logo.png              ← Brand logo
├── src/
│   ├── components/           ← All UI sections
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── TrustBadges.jsx
│   │   ├── SignatureDishes.jsx
│   │   ├── About.jsx
│   │   ├── TodaysSpecials.jsx
│   │   ├── Gallery.jsx
│   │   ├── MenuCategories.jsx
│   │   ├── WhyChooseUs.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Location.jsx
│   │   ├── Footer.jsx
│   │   └── StickyButtons.jsx
│   ├── data/
│   │   └── content.js        ← ⭐ ALL TEXT/COPY EDITED HERE
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## ✏️ How to Edit Content (For Client)

**99% of edits happen in one file**: `src/data/content.js`

Open it and you can change:
- Phone, WhatsApp number, address, hours
- All Marathi copy (signature dishes, specials, testimonials, etc.)
- Image URLs (replace Unsplash links with real restaurant photos)
- Menu categories and descriptions

Example — to change the phone number:
```js
export const BRAND = {
  phone: '086054 80668',        // ← edit here
  phoneIntl: '+918605480668',   // ← edit here (with country code)
  whatsapp: '918605480668',     // ← edit here (no + sign)
  ...
}
```

---

## 🎨 Design System

- **Theme**: Dark luxury with saffron gold accents
- **Display font (English)**: Playfair Display
- **Display font (Marathi)**: Tiro Devanagari Marathi
- **Body font**: Mukta (good for Devanagari + Latin)
- **Brand colors**: derived from the logo
  - Gold accent: `#D4A24C`
  - Brand red: `#C8102E`
  - Leaf green: `#2D6A4F`
  - Background: `#0B0907`

All colors and tokens live in `tailwind.config.js`.

---

## 📱 Sections Included

1. Sticky navbar (logo + nav + Call/WhatsApp CTAs)
2. Hero (food banner + Marathi headline + 3 CTAs)
3. Trust badges (Pure Veg / Family Dining / Near Bus Stand / Affordable)
4. Signature Dishes (4-card grid)
5. About (with stat callout)
6. Today's Specials (3-card grid + order CTA strip)
7. Menu Categories (6 categories)
8. Why Choose Us (6 reasons)
9. Gallery (mosaic layout)
10. Testimonials (3 polished review cards)
11. Location + Contact (Google Maps embed + info card)
12. Footer (brand + links + contact + tagline)
13. Sticky floating Call + WhatsApp buttons

---

## ⚡ Performance Notes

- No heavy animation libraries — pure CSS / Tailwind transitions
- `loading="lazy"` on all below-the-fold images
- `fetchPriority="high"` on the hero image only
- `prefers-reduced-motion` respected
- Tree-shaken `lucide-react` icons (only imports what's used)
- Production CSS minified by Tailwind JIT
- Smooth scroll with proper `scroll-padding-top` offset for the sticky navbar

---

## 🚀 Deploying

This is a static Vite site. Deploy anywhere:

**Vercel** (recommended):
```bash
npm run build
# Drag-drop the `dist/` folder, or connect the repo to vercel.com
```

**Netlify / Cloudflare Pages**: Same — build command `npm run build`, output `dist`.

---

## 📞 Brand Info

- **Name**: Hotel Godavari Pure Veg Restaurant
- **Phone**: 086054 80668
- **Address**: Parbhani - Basmat Rd, opp. bus stand, Khajipura, Basmat, Maharashtra 431512
- **Price range**: ₹1 – ₹400

---

Built with care — ready to demo, ready to deploy.
