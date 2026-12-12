# Email aur WhatsApp server par badalna: contact.json (2026-12-13)

Ab sales email aur WhatsApp number badalne ke liye site dobara banane ki zaroorat nahi.

## Kaise badlein
1. cPanel → File Manager mein site ka document root kholein.
2. `contact.json` par right-click → **Edit** karein:

   ```json
   {
     "email": "smkashif46@gmail.com",
     "whatsapp": "923462123105"
   }
   ```
3. Save karein. Site par agli dafa page kholte hi naya email/number aa jata hai.

- WhatsApp sirf digits mein, country code ke saath (`92…`), `+` ya spaces na bhi hon to chalta hai.
- `"whatsapp": ""` (khali) karne se WhatsApp ke buttons chhup jate hain.
- File ghalat ho jaye (koi quote ya comma reh jaye) to site purane (build wale) email/number par
  chalti rehti hai, tootti nahi.
- Dhyan dein: site ki nayi zip upload karne se `contact.json` dobara `site.config.mjs` wali values par
  aa jati hai. Is liye badla hua email mujhe bhi bata dein, taake main config mein bhi daal doon.

## Kahan lagta hai
Contact page ke dono buttons (Buy se aaye plan ke naam samait) aur legal pages ke email links.

## Check kiya
Browser mein: nayi values, khali WhatsApp (button chhup gaya) aur tooti hui file (purani values).
