# Site Urdu aur Arabic mein (2026-12-13)

Poori site ab teen zubaanon mein hai: English (`/`), Urdu (`/ur/`) aur Arabic (`/ar/`).

## Kya badla
- Header mein **zubaan ka picker** (phone ke menu mein bhi). Urdu aur Arabic pages daaen se baaen (RTL).
- Har page (product, pricing, install, user guide, admin guide, setup guides, developers, legal) ka
  Urdu aur Arabic tarjuma `src/content/docs/ur/` aur `src/content/docs/ar/` mein.
- App ke buttons aur menus ke naam wohi rakhe jo app ki Urdu/Arabic screen par hain
  (go_next ki `ur.json` / `ar.json` se), taake guide aur app ek jaise dikhein.
- Header, footer, pricing cards, contact buttons aur "Draft" notice bhi zubaan ke hisaab se
  (`src/i18n/ui.ts`). Starlight ke apne alfaaz Urdu mein `src/content/i18n/ur.json` mein.
- Font: Urdu **Gulzar** (Nastaliq, wohi jo app mein hai, `public/fonts/`), Arabic **Noto Naskh
  Arabic** (site ke andar, bahar se koi font load nahi hota). Code, commands aur raqam baaen se daaen.
- Search (Pagefind) har zubaan ke pages alag dhoondta hai.
- Agar kabhi koi page tarjume ke baghair ho, wahan English text "abhi aap ki zubaan mein nahi" ke
  notice ke saath dikhta hai.

## Dhyan dein
- Legal pages ke tarjume par note hai: farq ho to English wala lagu hoga. Legal pages abhi bhi draft
  hain (wakeel ka jaiza baqi).
- Tarjuma machine se kiya gaya hai aur app ke alfaaz se milaya gaya hai; kisi Urdu/Arabic bolne wale
  se aik nazar dikhwa lena behtar hai.
- Sales ko jaane wali email/WhatsApp ka message English mein hi rehta hai.
