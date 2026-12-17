# BrandLoop CRM — product site and docs

Public website and documentation for BrandLoop CRM. Built with [Astro](https://astro.build) and
[Starlight](https://starlight.astro.build): a static site (plain HTML, CSS and JS) with built-in search
(Pagefind), dark mode and a mobile layout. No server process, no analytics, no cookies.

## Develop

Requirements: Node 22.12+ and pnpm 10.

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static site in dist/
pnpm zip        # dist/ packed as brandloop-site-<version>.zip
```

## Settings

Everything site-wide lives in [`site.config.mjs`](site.config.mjs): the site address, company name,
sales email and WhatsApp number, and the license server's plans URL. Each can also be set with an
environment variable at build time, e.g. when the site moves to its own domain:

```bash
SITE_URL=https://new-domain.example pnpm build
```

## Languages

English is at the root, Urdu under `/ur/` and Arabic under `/ar/` (both right-to-left), and French,
German, Italian and Spanish under `/fr/`, `/de/`, `/it/` and `/es/`.

- Page text: `src/content/docs/ur/…` and `src/content/docs/ar/…`, same paths as the English pages.
  A page missing in a language shows the English text with a notice.
- Header, footer, pricing and contact strings: `src/i18n/ui.ts`.
- Starlight's own UI strings in Urdu: `src/content/i18n/ur.json` (Arabic, French, German, Italian and Spanish ship with Starlight).
- Fonts are served by the site itself: Gulzar for Urdu (`public/fonts/`, SIL OFL) and Noto Naskh Arabic
  (`@fontsource/noto-naskh-arabic`).

When an English page changes, update its copies in the other six languages too.

## Changing the sales email or WhatsApp on the server

The site reads `/contact.json` in the browser, so the contact can be changed on the server without a
rebuild: in cPanel → File Manager, edit `contact.json` in the document root:

```json
{
  "email": "sales@example.com",
  "whatsapp": "923001234567"
}
```

WhatsApp is the international number, digits only. An empty `"whatsapp": ""` hides the WhatsApp
buttons. A broken file is ignored and the values from `site.config.mjs` are used. A new upload of the
site replaces `contact.json` with the values from `site.config.mjs`, so change them there too.

## Pages

- `src/content/docs/` — pages (Markdown/MDX). The sidebar is set in `astro.config.mjs`.
- `src/components/Pricing.astro` — reads `GET <plansUrl>` (`{plans: PublicPlan[]}`) in the browser,
  shows a Lifetime / Yearly / Monthly toggle for the types that have visible plans, and a
  "Contact us" card when the request fails or returns no plans.
- `src/components/ContactOptions.astro` — email and WhatsApp buttons; `?plan=…` from a Buy button
  fills in the message.
- Legal pages are drafts and still need a lawyer's review.

Urdu and Arabic: add the locale in `astro.config.mjs` (`ur: { label: 'اردو', lang: 'ur', dir: 'rtl' }`)
and translated pages under `src/content/docs/ur/`.

## Deploy (cPanel)

1. `pnpm build && pnpm zip` (or download the `brandloop-site` artifact from the CI run).
2. In cPanel → File Manager, open the subdomain's document root and remove the old site files.
3. Upload the zip there and **Extract** it. The files (including the hidden `.htaccess`) go at the top
   of the document root, not in a subfolder.
4. Open the site and check the pages and the pricing.
