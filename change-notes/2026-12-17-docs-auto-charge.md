# Docs mein saved card se auto-charge (BrandLoop 4a + 4b) (2026-12-17)

BrandLoop ke auto-charge (hissa 4a: Stripe, Square; hissa 4b: Mollie, Tap) ke docs saaton zabanon
mein. Site ka version 0.11.0.

## Badle hue pages

- **Guide → Invoices:**
  - purana note "saved cards khud charge nahi hote" hataya;
  - naya hissa "Automatic payments with a saved card":
    - do ijazatein: plan par **Charge the customer's saved card**, aur gahak Pay now ke waqt tick kare;
    - card payment service ke paas rehta hai; BrandLoop sirf ids, brand, aakhri 4 aur expiry rakhta hai;
    - Mollie aur Tap par sirf card (iDEAL, KNET, Benefit nahi);
    - nakam card: 3 koshishein, 3 din ke waqfe se; 3-D Secure;
    - card khatam hone se ek mahina pehle email; khatam card charge nahi hota;
    - band karna: gahak **Stop automatic payments**, business **Remove card**; plan badalne par card hat jata hai;
    - Tap account par saved cards aur payment agreements on hone chahiye;
  - Automation mein *Card charge failed* trigger aur `{{invoice.charge_error}}`, `{{invoice.charge_attempt}}`.
- **Guide → Workflows:** trigger table mein *Card charge failed*, aur dono merge fields.
- **Developers → Webhooks:** events ki list mein `invoice.charge_failed`.

## Jaanch

- Har daawa app ke code se milaya (4a/4b ke tests aur services).
- Dashboard aur invoice page ke button naam har zaban ki message file se liye.
- Saaton zabanon mein dhancha ek jaisa: 8 headings, 2 notes, wahi merge fields.
- Docker (`node:24-slim`) mein build pass: 442 pages; saare andar ke links aur anchors: 0 toote hue.
- English aur Urdu pages browser mein dekhe.
