# Docs mein business ka mulk aur Details (BrandLoop 2.6) (2026-12-17)

BrandLoop 2.6 mein business par **country** aaya tha. Docs ab use saaton zabanon mein samjhati hain.
Site ka version 0.10.1.

## Badle hue pages

- **Admin → Sub-accounts:**
  - naya business banate waqt country; mulk chunne par currency aur time zone khud bhar jate hain;
    currency list se, ya **Other…** mein koi bhi 3 harfi code;
  - naya hissa "Change a sub-account's details": **Details** button se naam, mulk, time zone,
    currency aur zaban; zaban ka matlab; suspend/activate ab yeh khane nahi badalta;
  - naya hissa "The country and phone numbers":
    - bina code ka number business ke mulk ka samjha jata hai (contacts, forms, CSV import, SMS);
    - mulk na ho to pehle ki tarah currency se andaza;
    - euro se andaza nahi lagta, is liye euro wale business ka mulk lazmi likhein.
- **Guide → Contacts:** bina code ke phone number ka qaida, Sub-accounts ke link ke saath.
- **Admin → Billing (self sign-up):** sign-up form par mulk ikhtiyari hai.

## Jaanch

- Har daawa app ke code se milaya:
  - `phoneRegion` aur `normalizePhone`;
  - EUR ka currency se koi andaza nahi;
  - form mein ghalat number chhor diya jata hai, is liye "not accepted" likha.
- Dashboard ke button naam har zaban ki message file se liye (Details, تفصیل، Détails, Dettagli…).
- Docker (`node:24-slim`) mein build pass: 442 pages, koi error ya warning nahi.
- Saare andar ke links aur anchors: 0 toote hue.
- Saaton zabanon mein badle hue pages ka dhancha ek jaisa: headings, code aur links.
- English aur Urdu pages browser mein dekhe.
