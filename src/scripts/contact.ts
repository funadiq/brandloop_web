// Applies the sales contact to every element marked with data-contact, on every page.
// Values come from the page (built in) and are then replaced by /contact.json when it loads,
// so the email and WhatsApp number can be changed on the server without a rebuild.

interface Contact {
  email: string;
  whatsapp: string;
}

const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

function clean(raw: unknown, fallback: Contact): Contact {
  const o = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const email = typeof o.email === 'string' && EMAIL.test(o.email.trim()) ? o.email.trim() : fallback.email;
  const wa = typeof o.whatsapp === 'string' || typeof o.whatsapp === 'number' ? String(o.whatsapp).replace(/\D/g, '') : null;
  // An empty whatsapp in contact.json hides the WhatsApp buttons.
  const whatsapp = wa === null ? fallback.whatsapp : wa.length >= 8 && wa.length <= 15 ? wa : wa === '' ? '' : fallback.whatsapp;
  return { email, whatsapp };
}

function apply(c: Contact) {
  const product = document.querySelector<HTMLElement>('.site-footer')?.dataset.product || 'BrandLoop CRM';
  const plan = new URLSearchParams(location.search).get('plan')?.slice(0, 120).trim() || '';

  const subject = plan ? `${product}: ${plan}` : `${product} license`;
  const body = plan
    ? `Hello,\n\nI would like to buy ${product}, plan: ${plan}.\n\nCompany:\nDomain for the install:\n`
    : `Hello,\n\nI am interested in a ${product} license.\n\nCompany:\nNumber of businesses (sub-accounts):\n`;
  const waText = plan
    ? `Hello, I would like to buy ${product}, plan: ${plan}.`
    : `Hello, I am interested in a ${product} license.`;

  document.querySelectorAll<HTMLAnchorElement>('a[data-contact="email"]').forEach((a) => {
    a.href =
      a.dataset.contactMessage !== undefined
        ? `mailto:${c.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
        : `mailto:${c.email}`;
  });
  document.querySelectorAll<HTMLAnchorElement>('a[data-contact="whatsapp"]').forEach((a) => {
    a.href = `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(waText)}`;
    a.hidden = !c.whatsapp;
  });
  document.querySelectorAll<HTMLElement>('[data-contact-text="email"]').forEach((el) => (el.textContent = c.email));
  document
    .querySelectorAll<HTMLElement>('[data-contact-text="whatsapp"]')
    .forEach((el) => (el.textContent = c.whatsapp ? `+${c.whatsapp}` : ''));

  const planLine = document.querySelector<HTMLElement>('.bl-plan');
  if (planLine && plan) {
    planLine.querySelector('strong')!.textContent = plan;
    planLine.hidden = false;
  }
}

export function initContact() {
  const ds = document.querySelector<HTMLElement>('.site-footer')?.dataset ?? {};
  const built: Contact = { email: ds.salesEmail || '', whatsapp: ds.salesWhatsapp || '' };
  if (!document.querySelector('[data-contact], [data-contact-text], .bl-plan')) return;
  apply(built);
  fetch('/contact.json', { cache: 'no-cache', credentials: 'omit' })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => data && apply(clean(data, built)))
    .catch(() => {});
}
