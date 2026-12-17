# Docs mein Zapier, Make aur OAuth apps (BrandLoop feature #7) (2026-12-18)

BrandLoop ab OAuth 2.0 provider hai, aur Zapier aur Make ki apps ban gayi hain (go_next PRs #99,
#100, #101). Docs ab teeno ko saaton zabanon mein samjhati hain. Site ka version 0.13.0.

## Naye pages (Developers)

- **OAuth apps and connected apps** (`/developers/oauth/`):
  - ijazat ki screen (business ka chunav, aam alfaaz mein ijazatein, Allow/Cancel);
  - app kabhi jorne wale se zyada nahi kar sakti;
  - Connected apps: apni (Settings → Security) aur business ki (Settings → API keys), Remove;
  - agency owner ka Settings → OAuth apps: Zapier/Make ke switch, apni/partner app darj karna
    (redirect URLs, server wali app ka secret, ijazatein), Client ID aur pate;
  - developers ke liye poora flow: authorize, token (Bearer header nahi), refresh rotation,
    purana refresh token dobara = connection khatam, revoke, errors.
- **Zapier** (`/developers/zapier/`): jorna (BrandLoop ka pata + Allow), 13 foran triggers, actions,
  searches, ijazatein; invite link ka note; vendor ke liye package ka zikr.
- **Make** (`/developers/make/`): jorna, advanced mein apna Client ID, Watch Events (31 events),
  actions, searches, Make an API Call; invite link ka note.

## Badle hue pages

- **Developers → Overview:** teen naye cards.
- **REST API:** OAuth token ka paragraph; naya hissa "Create or update a contact"
  (`POST /contacts/upsert`, `POST /contacts/{id}/tags`, `/tags/remove`); table mein naye raaste.
- **Guide → Your account:** Security mein connected apps.
- **Features** aur **home page:** Zapier, Make aur OAuth ka zikr.
