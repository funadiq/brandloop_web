# Docs: VPS default, Apache/cPanel sirf "Advanced" (2026-12-13)

Installation docs mein ab har jagah default ye hai: **aik VPS jis par sirf BrandLoop chale**, aur
BrandLoop khud HTTPS certificate banata aur renew karta hai.

## Kya badla
- Apache/Nginx/cPanel wala page ab **"Advanced: behind another web server"** hai, sidebar mein sab
  se neeche, "Optional" badge ke saath. Page ke shuru mein likha hai ke zyada tar installs ko is ki
  zaroorat nahi. Is page mein Nginx pehle hai, cPanel/WHM baad mein.
- Overview ke qadam aur cards se cPanel hata diya; aakhir mein aik line ka link Advanced page par.
- "Install on a server": `--behind-proxy`, `--memory`, `--cpus` options ke main table se nikal kar
  neeche "Advanced" note mein.
- Requirements: "Ports 80 aur 443 free"; caution box ab "VPS, shared hosting nahi" kehta hai.
- After installing: email aur firewall se cPanel/panel ki baatein hata di.
- Troubleshooting: CSF wala hissa hata diya (woh Advanced page par hai); "port in use" par pehla
  mashwara fresh VPS.

## Check kiya
- Build: 23 pages; saare andar ke links aur anchors theek.
