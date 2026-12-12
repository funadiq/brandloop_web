# A3-1: Product site ka dhancha aur marketing pages (2026-12-13)

BrandLoop CRM ki public website ka pehla hissa. Astro + Starlight se bani static site hai: sirf HTML,
CSS aur JS, koi server process nahi. Search (Pagefind), dark mode aur mobile layout Starlight se
khud milte hain. Na analytics, na cookies.

## Kya bana
- **Pages:** Home, Features, Pricing, Requirements, Contact.
- **Legal (draft):** EULA, Privacy, Refund (14 din). Har page ke upar "Draft, lawyer ka review baqi"
  likha hai. Province aur kuch muddatein `[ ]` mein khali chhodi hain.
- **Pricing:** browser mein `https://codezero.mowjoud.com/v1/plans` se plans aate hain.
  - Sirf woh plans dikhte hain jo admin page par visible hain, usi tarteeb mein.
  - Lifetime / Yearly / Monthly ka toggle; sirf woh types dikhte hain jin ke plans hain.
  - Request fail ho ya koi plan na ho to "Prices on request / Contact us" card.
  - Plan ka naam text ke taur par dikhta hai (HTML nahi chalta).
  - "Buy" abhi Contact page par le jata hai, plan ka naam saath (`?plan=…`); email aur WhatsApp
    ka message usi plan se bhar jata hai.
- **Tiers ka table** aur license types (trial, lifetime + 6 mahine updates, subscription + 7 din
  grace phir read-only) static likhe hain, taake API khali ho tab bhi page kaam ka ho.
- **Aik config:** `site.config.mjs` mein domain, company naam, sales email, WhatsApp number aur
  plans URL. Domain badalna ho to wahan badlein ya `SITE_URL=… pnpm build`.
- **Urdu/Arabic baad mein:** `astro.config.mjs` mein locale add karna hai, dhancha tayyar hai.
- **cPanel:** `.htaccess` (HTTPS redirect, 404 page, cache headers). `pnpm zip` se
  `brandloop-site-<version>.zip` banta hai, jis mein files seedhi top par hain.
- **CI:** GitHub Actions site build karta hai, pages check karta hai aur zip ko artifact bana deta hai.

## Check kiya
- Build: 9 pages, search index, sitemap.
- Browser: light/dark, mobile (phone menu bhi), search.
- Pricing: live API (abhi khali) par "Contact us" card; mock plans ke saath cards, toggle,
  "Most popular", purani qeemat kati hui, unlimited sub-accounts, aur Buy → Contact.

## Baqi
- Sales contact: smkashif46@gmail.com aur WhatsApp +923462123105 (`site.config.mjs`).
- Logo: app wala hi nishan (sidebar jaisa) header aur favicon mein; "BrandLoop" bold, "CRM" halka.
- Legal pages lawyer se review karwane hain.
- A3-2 se: Installation, Admin guide, User guide, Setup guides, Developer docs.
