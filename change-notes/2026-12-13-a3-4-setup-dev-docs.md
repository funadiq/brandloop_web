# A3-4: Setup guides (BYOK) aur Developer docs (2026-12-13)

Sidebar mein do naye hisse: **Setup guides** aur **Developers**. Sab go_next ke code aur `en.json`
se liya hai (permissions ki list, API scopes, webhook signature ka code, email presets, AI presets).

## Setup guides (7 pages)
- **Overview:** BYOK kya hai, kaun kya set karta hai.
- **WhatsApp Cloud API:** Meta app, phone number ID, WABA ID, System User ka permanent token, app
  secret, callback URL aur verify token, templates, STOP/START.
- **Facebook aur Instagram:** agency ki Meta app, redirect URI, App Review ki permissions ka table
  (publishing, numbers, comments/DMs), Advanced Access, webhooks.
- **Email:** IMAP/SMTP, Gmail/Outlook/Zoho/Other ki hidayat aur ports, SPF, DKIM, DMARC.
- **Google Analytics 4:** service account, JSON key, Viewer access, Property ID.
- **AI keys:** Claude aur OpenAI-compatible (OpenAI, Gemini, Groq, OpenRouter, DeepSeek, Ollama ke
  addresses), embedding model, kharche ki had.
- **Offsite backups:** Google Drive (OAuth client), SFTP, S3 (B2, Wasabi, R2, AWS).

## Developers (6 pages)
- **Overview:** base address; har install apna API reference `/api/docs` par deta hai.
- **API keys:** `blp_…` keys, sub-account aur agency keys, `X-Sub-Account-Id`, scopes ka table,
  100 requests/minute.
- **REST API:** pehli request, contact banana, `items` + `nextCursor` paging, errors
  (problem+json aur `code`).
- **Outgoing webhooks:** request, saare events, Standard Webhooks signature check (Node, PHP,
  Python), retries aur band hona.
- **Start a workflow by webhook:** `whk_` URL, contact kaise milta hai, `{{payload.…}}`, jawab ke
  codes.
- **Chat widget aur form embeds:** embed code, dark form, `brandloop:submitted` event, UTM.

## Saath mein
- Header ka "Docs" link ab Setup aur Developers pages par bhi highlight hota hai.
- Agency settings aur Requirements se naye guides ke links.

## Check kiya
- Build: 36 pages; saare andar ke links aur anchors theek.
