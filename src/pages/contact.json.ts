// /contact.json: the sales contact. The site reads it in the browser, so it can be changed on the
// server (cPanel File Manager → edit contact.json) without building the site again. The values
// built in come from site.config.mjs.
import type { APIRoute } from 'astro';
import { siteConfig } from '../../site.config.mjs';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({ email: siteConfig.salesEmail, whatsapp: siteConfig.salesWhatsApp }, null, 2) + '\n',
    { headers: { 'content-type': 'application/json; charset=utf-8' } },
  );
