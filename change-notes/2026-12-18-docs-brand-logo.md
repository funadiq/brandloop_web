# Docs site par BrandLoop ka naya logo (2026-12-18)

go_next PR #103 wala naya logo docs site par bhi. Site ka version 0.13.1.

## Kya badla

- Header ka mark (`SiteTitle.astro`): loop square ke beech mein, purana chhota dot hata diya. Light mein Indigo, dark mein halka Indigo, pehle jaisa.
- `public/favicon.svg`: naya loop; browser dark mode mein khud halka Indigo.
- Naye `public/favicon-64.png` (jo browser SVG favicon nahi lete, maslan Safari) aur `public/apple-touch-icon.png` (iPhone home screen); `astro.config.mjs` ke `head` mein jore.
- `public/brand/logo-light.svg`, `logo-dark.svg`: poora logo (text shakal mein), download ya doosri jagah istemal ke liye.
