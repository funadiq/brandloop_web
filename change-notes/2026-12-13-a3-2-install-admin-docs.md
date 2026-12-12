# A3-2: Installation docs aur Admin guide (2026-12-13)

Site par "Docs" ka hissa shuru hua. Header mein naya "Docs" link hai, aur sidebar mein do naye
groups: **Installation** aur **Admin guide**. Sab kuch go_next ke README, `deploy/install.sh`,
`deploy/brandloop`, `packages/shared/src/access.ts` aur `en.json` se liya hai.

## Installation (6 pages)
- **Overview:** kya install hota hai (caddy, web, api, worker, postgres, valkey) aur 6 qadam.
- **Install on a server:** Docker, bundle kholna, `install.sh --domain --email`, installer kya
  karta hai, saare options ka table, dobara chalana.
- **Behind Apache or Nginx:** `--behind-proxy`, `--memory`, `--cpus`; cPanel/WHM ki include file,
  CSF ka `TCP_OUT`, Nginx config.
- **After installing:** `/setup` par owner, two-factor, system email (SMTP aur SPF), license,
  `show-keys`, firewall, backups, `brandloop doctor`.
- **The brandloop command:** saari commands ke tables.
- **Troubleshooting:** installer ke errors, DNS/certificate, CSF, email, disk.

## Admin guide (8 pages)
- **Overview:** Settings ke kaunse page kis role ko dikhte hain.
- **Team and roles:** 5 roles aur un ke haq (access.ts se), invite, disable.
- **Sub-accounts:** banana, license ki had, suspend, AI token limit.
- **Agency settings and security:** theme, two-factor rules, WhatsApp sign-in codes, Meta app.
- **License:** activate, rozana check, inactive hone par kya hota hai, subscription grace aur
  read-only, lifetime updates, server badalna.
- **White-label branding**, **Backups** (offsite, restore, naya server), **Updates** (dashboard,
  CLI, rollback, raat ke fixes).

## Saath mein
- Header mein "Docs" link; Admin pages par bhi woh highlight hota hai.
- Requirements page se Installation ka link.

## Check kiya
- Build: 23 pages. Saare andar ke links aur anchors check kiye, koi toota hua nahi.
- Browser: dark, light aur mobile; code blocks scroll hote hain aur copy button hai.

## Dhyan dein
- Docs kehte hain ke release bundle (`brandloop-x.y.z.tar`) license ya trial ke saath milta hai.
  Customer ko bundle kaise milega (download link ya email), ye abhi tay karna hai.
- Team page par role baad mein badalne ka option app mein nahi hai, is liye docs mein bhi nahi likha.

## Baaqi
- A3-3: har module ka User guide, screenshots ke saath.
- A3-4: Setup guides (BYOK) aur Developer docs.
