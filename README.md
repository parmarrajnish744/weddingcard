# Royal Vivah — Luxury Multi-Page Indian Wedding Invitation Web Application

A luxury, interactive, production-ready digital wedding invitation web application inspired by royal palace aesthetics and traditional Hindu vivah customs.

Designed with a **Royal Blush Pink & Champagne Gold** palette (`#F8DCE5`, `#FFF3F6`, `#D6B36A`, `#A9823D`, `#604B50`), elegant typography (*Playfair Display*, *Cormorant Garamond*, *Poppins*, *Noto Sans Gujarati*, *Noto Sans Devanagari*), authentic vector ornaments, and smooth Framer Motion animations.

---

## 🌟 Key Features

1. **16 Dedicated Ceremonial Chapters**:
   - **Page 01 — Luxury Invitation Cover**: Ceremonial blush envelope with 3D gold-embossed flap, royal wax seal (`A & R`), interactive opening animation, and "Skip Intro" option.
   - **Page 02 — Opening Silk Curtains**: Realistic blush pink silk drapes with golden tassels that part smoothly upon tap to reveal the inner celebration.
   - **Page 03 — Shree Ganesh Welcome**: Auspicious Vedic invocation (`॥ श्री गणेशाय नमः ॥`), sacred shlok, bride & groom proclamation, and venue callout.
   - **Page 04 — Couple Introduction**: Fine art portraits and lineages of the radiant bride (Ananya Mehta) and noble groom (Rohan Sharma).
   - **Page 05 — Family Heritage & Blessings**: Ancestral lineages of the Mehta (Vadodara/Udaipur) and Sharma (Ahmedabad/Jaipur) families with elder blessings (`अतिथि देवो भव`).
   - **Page 06 — Auspicious Wedding Date**: Calendar card for **Saturday, 12 December 2026**, Vedic Muhurat (07:30 PM Godhuli Vela), Tithi, Nakshatra, and an **"Add to Calendar (.ics)"** downloader.
   - **Page 07 — Save the Date Countdown**: Live real-time synchronized timer (Days, Hours, Minutes, Seconds) with interactive flower petal confetti shower.
   - **Page 08 — Haldi Rasam**: Golden turmeric & marigold flower theme, ceremony itinerary, and dress code recommendations.
   - **Page 09 — Mehendi Utsav**: Emerald green theme with intricate henna mandala vector art, music highlights, and dress code.
   - **Page 10 — Sangeet & Garba Night**: Royal magenta & gold theme, crossed dandiya sticks with bells, dance competitions, and midnight raas-garba details.
   - **Page 11 — Sacred Vivah Ceremony**: Royal palace mandap, holy Agni fire vector, saat phere vows, kanyadaan, and hastamelap muhurat.
   - **Page 12 — Complete Event Schedule**: Filterable interactive itinerary (All Events / Day 1 / Day 2 / Day 3) with ceremony cards and timings.
   - **Page 13 — Palace Venue & Google Maps**: Interactive embedded map for *The Oberoi Udaivilas & Jagmandir Island Palace, Udaipur*, instant "Copy Address", "Get Directions", and airport/station travel connectivity.
   - **Page 14 — Couple Photo Gallery**: 6 fine art moments with a full-screen cinematic lightbox viewer featuring zoom, next/prev controls, and keyboard navigation (Arrow keys + Esc).
   - **Page 15 — Guest RSVP Confirmation**: Fully validated RSVP form (name, mobile number, attending status, guest count 1–10, event checkboxes, dietary note) with local durability + instant pre-filled WhatsApp concierge transmission.
   - **Page 16 — Gratitude & Thank You**: Sincere closing blessings (`सन्तुष्टो भार्यया भर्ता...`), Web Share API integration, WhatsApp invite sharing, scannable SVG QR Code modal, and "Replay Invitation" button.

2. **User-Controlled Shehnai Melody**:
   - **Zero automatic playback policy** (strictly respects modern browser autoplay policies and user preference).
   - Embedded Web Audio API synthesizer generating authentic Indian classical Shehnai & Sitar melodies (*Raga Bhupali / Kalyan*).
   - Requires zero external audio downloads or network streaming; operates with 100% offline reliability.
   - Floating music button in the top bar with active soundwave animation.

3. **Trilingual Support (i18n)**:
   - Full translations across **English**, **Gujarati (ગુજરાતી)**, and **Hindi (हिन्दी)**.
   - Interactive language switcher pill in the navigation bar with `localStorage` persistence.

4. **Mobile-First Luxury Experience**:
   - Optimized for mobile viewports (360px, 375px, 390px, 430px) as well as tablets and desktops.
   - Smooth keyboard navigation (Left/Right arrow keys) and touch-friendly controls.
   - Slide-in chapters navigation drawer (`NavDrawer`) displaying all 16 chapters.

---

## 📦 Project Deliverables

- **Complete Source Code**: Fully typed in TypeScript + React 19 + Vite + Tailwind CSS + Framer Motion.
- **Production Distribution**: Built in `dist/` with gzip optimization, pre-rendered fonts, `_redirects`, and `_headers`.
- **Cloudflare Deployment ZIP**: `wedding-invitation-cloudflare.zip` located in the root directory.
- **Firebase Configuration**: `firebase.json` and `.firebaserc` ready for Firebase Hosting.

---

## 🚀 Deployment Instructions

### Option 1: Cloudflare Pages (Drag-and-Drop — Fastest)

1. Log into your [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Navigate to **Workers & Pages** > **Create application** > **Pages** > **Upload assets**.
3. Set your project name (e.g., `ananya-rohan-wedding`).
4. Drag and drop the `wedding-invitation-cloudflare.zip` file (or upload the unpacked `dist/` folder).
5. Click **Deploy site**. Your invitation will be live globally on Cloudflare's Edge Network in under 30 seconds with instant SSL!

### Option 2: Vercel (1-Click or CLI)

The project includes [`vercel.json`](file:///c:/Users/Administrator/Desktop/wedding/vercel.json) pre-configured with SPA route rewrites and immutable asset caching.

#### Method A: Git Integration (Recommended)
1. Push this project to your GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Select your repository. Vercel automatically detects the **Vite** framework, build command (`npm run build`), and output directory (`dist`).
4. Click **Deploy**. Your site will be live instantly with a free `*.vercel.app` domain and automatic HTTPS!

#### Method B: Vercel CLI
Run the following in your terminal:
```bash
npx vercel
```
- Set up and deploy? **Yes**
- Link to existing project? **No**
- What's your project's name? **royal-vivah**
- In which directory is your code located? **./**
- Want to modify these settings? **No**

To deploy directly to production:
```bash
npx vercel --prod
```

### Option 3: Cloudflare Pages (Git Integration)

1. Push this repository to GitHub or GitLab.
2. In Cloudflare Pages, connect your repository.
3. Configure the build settings:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Click **Save and Deploy**.

### Option 3: Firebase Hosting

1. Ensure the Firebase CLI is installed:
   ```bash
   npm install -g firebase-tools
   ```
2. Log into Firebase:
   ```bash
   firebase login
   ```
3. Associate your Firebase project in `.firebaserc` (or run `firebase use --add`).
4. Deploy the site:
   ```bash
   firebase deploy --only hosting
   ```
   All SPA rewrite rules and long-term asset cache headers are pre-configured in `firebase.json`.

---

## 🛠️ Local Development & Build

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Type-check and build production bundle
npm run build

# 4. Preview production build locally
npm run preview
```

---

## 🎨 Customizing Content & Names

- **Couple & Family Details**: Edit `src/config/weddingConfig.ts` to update the couple's names, parents, dates, venues, and contact numbers.
- **Translations & Text**: Edit `src/i18n/en.ts`, `src/i18n/gu.ts`, and `src/i18n/hi.ts` to adjust wording, customs, or regional terms.
- **Theme Colors**: CSS custom properties are organized in `src/styles/tokens.css` with semantic tokens (`--color-primary-pink`, `--color-champagne-gold`, `--color-deep-gold`, `--color-text`).

---

## 📄 License & Credits

- Crafted with reverence by **Rakta Infotech**.
- Designed for Royal Indian Hindu Weddings.
