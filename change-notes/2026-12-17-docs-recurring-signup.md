# Site par dohrane wali invoices, qistein aur khud sign-up (BrandLoop 2.5) (2026-12-17)

Site ab BrandLoop 2.5 ke hissa 5 ki do cheezein dikhati hai, teenon zabanon (English, Urdu, Arabic)
mein. Site ka version 0.9.0.

## Badle hue pages

- **Guide → Invoices:**
  - paanch tabs (naya **Repeating**);
  - naya hissa "Repeating invoices and installment plans": banana, har N hafte/mahine/saal, khatam
    hone ke teen tareeqe, qiston ka barabar batwara aur aakhri qist mein rounding, mahine ki 31
    tareekh ka qaida, list aur haalatein, Invoices / Edit / Pause / Resume / Stop, contact ka page;
  - saved card khud charge nahi hota (saaf likha);
  - automation mein `{{invoice.installment}}`.
- **Guide → Workflows:** merge fields mein `{{invoice.installment}}`.
- **Admin → Billing:**
  - naya hissa "Self sign-up": dono switch (default band), sign-up page ka pata, paanch qadam,
    "awaiting payment" mein kya band hai, 48 ghante ki safai, agency ko kya dikhta hai (notification,
    badge, Activate, contact aur deal);
  - license ki had par chetavni;
  - Plans mein "Show on website" ke saath sign-up ka link.
- **Admin → Your agency's website:** sign-up on ho to plan ka button sign-up page kholta hai, aur
  trial ke din kab dikhte hain.
- **Features:** dohrane wali invoices aur qistein; khud sign-up.

## Jaanch

- Har daawa app ke code aur UI ke alfaaz se milaya (Urdu aur Arabic mein bhi app wale naam).
- Docker (`node:24-slim`) mein `pnpm build` pass.
