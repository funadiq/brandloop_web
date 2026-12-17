# Docs mein YouTube aur TikTok (BrandLoop feature #6) (2026-12-18)

Social Planner ab YouTube aur TikTok par bhi post karta hai (go_next PRs #97, #98). Docs ab dono ko
saaton zabanon mein samjhati hain. Site ka version 0.12.0.

## Naya page

- **Setup → YouTube and TikTok** (`/setup/youtube-tiktok/`):
  - YouTube: agency ki wahi Google app (calendar sync / Google Business Profile wali), YouTube Data
    API v3 on karna, wahi Google redirect URL, Google ki verification; audit se pehle uploads private,
    rozana quota;
  - TikTok: developers.tiktok.com par app, Login Kit + Content Posting API (Direct Post), Settings →
    Agency ke TikTok card se redirect URL, media ka pata (URL properties mein verify, photo posts ke
    liye), client key/secret, audit; audit se pehle har post "Only me" aur roz 5 log;
  - accounts jorna aur Reconnect.

## Badle hue pages

- **Guide → Social planner:** YouTube posts (title, visibility, made for kids, category, thumbnail,
  Short, tukron mein upload, quota) aur TikTok posts (video ya photo post, direct ya draft, privacy
  bina default, comments/duet/stitch, commercial content ke labels, AI label, music ki shart,
  schedule par privacy ki dobara jaanch); numbers aur YouTube comments.
- **Setup → Overview:** naya card aur description.
- **Features** aur **home page:** YouTube aur TikTok ka zikr.
