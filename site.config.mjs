// The one place for site-wide settings. Change values here (or with the
// environment variables named below at build time) and rebuild.

export const siteConfig = {
  // Public address of this site. It moves to a new domain later: change it
  // here or build with SITE_URL=https://new-domain.example.
  url: process.env.SITE_URL || 'https://brandloop.mowjoud.com',

  productName: 'BrandLoop CRM',
  shortName: 'BrandLoop',

  // Legal name used in the footer and the legal pages.
  companyName: process.env.COMPANY_NAME || 'BrandLoop',

  // Sales contact for every "Buy" and "Contact" button.
  salesEmail: process.env.SALES_EMAIL || 'smkashif46@gmail.com',
  // WhatsApp number in international format, digits only (for wa.me links).
  // Leave empty to hide WhatsApp.
  salesWhatsApp: process.env.SALES_WHATSAPP || '923462123105',

  // Public plan list of the license server (CORS *), read in the browser.
  plansUrl: process.env.PUBLIC_PLANS_URL || 'https://codezero.mowjoud.com/v1/plans',

  // Days for a refund request after purchase (refund policy).
  refundDays: 14,
  trialDays: 14,
};
