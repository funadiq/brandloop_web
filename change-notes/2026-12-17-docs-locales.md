# Site French, German, Italian aur Spanish mein (BrandLoop 2.6) (2026-12-17)

Docs site ab saat zabanon mein hai: English, Urdu, Arabic, aur nayi **French (`/fr/`), German
(`/de/`), Italian (`/it/`) aur Spanish (`/es/`)**. Site ka version 0.10.0.

## Kya bana

- **Har nayi zaban mein saare 63 pages** (product, install, guide, admin, setup, developers, legal):
  - kul 252 naye pages;
  - app ke button aur menu ke naam wahi jo dashboard ki fr/de/it/es files mein hain;
  - code, commands aur n8n ke UI naam English mein rehte hain.
- **Zaban ka chunav:** header ke dropdown mein saaton zabanein (Français, Deutsch, Italiano,
  Español).
- **Sidebar ke 15 hisson ke naam** chaaron zabanon mein (`astro.config.mjs`).
- **Site ke apne alfaaz** (`src/i18n/ui.ts`): header, footer, draft notice, contact aur pricing,
  chaaron zabanon mein. Starlight ke apne alfaaz (search waghera) fr/de/it/es mein pehle se aate
  hain.
- **Legal pages** (EULA, privacy, refund): har tarjume par note ke yeh sirf suhulat ke liye hai aur
  farq ho to English wala maana jayega.

## Purane pages mein durusti

- Zabanon ki purani list (sirf English, Urdu, Arabic) **saaton zabanon mein** theek ki:
  - Features;
  - Guide → Overview, Websites, Invoices;
  - Admin → Business types.
- Features mein business ke **mulk (country)** ka zikr: is se local phone number ka code sahi lagta
  hai.

## Header

- French aur German ke lambe menu alfaaz se darmiyani screen par logo kat raha tha.
- Ab "Docs" chhota likha jata hai (German mein "Doku").
- Tang screen par kam zaroori links chhup jate hain: 64rem se kam par Requirements aur Contact, 56rem
  se kam par Features. Yeh pages sidebar aur footer mein maujood hain.
- Isi se English mein ~900px par logo katne ka purana masla bhi khatam hua.

## Jaanch

- Har tarjuma English page se milaya:
  - frontmatter, sidebar ki tarteeb, imports aur components;
  - code blocks ki ginti;
  - andar ke links sahi zaban ke pate par.
- Docker (`node:24-slim`) mein `pnpm build` pass: 442 pages, koi error ya warning nahi.
- Built site ke saare andar ke links aur `#anchor` check kiye: 0 toote hue.
- Browser mein dekha:
  - saaton zabanon mein header, 800–1440px par;
  - saare 252 naye pages phone ki chaurai par (koi page side mein bahar nahi).

## Yaad rahe

- Tarjume machine ke hain. Bechne se pehle har zaban ka koi maqami bolne wala legal aur billing pages
  ek dafa zaroor dekhe.
- Docker mein build karte waqt `-e CI=true` dein, warna `pnpm install` ek sawal par ruk jata hai.
