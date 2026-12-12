// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { siteConfig } from './site.config.mjs';

export default defineConfig({
  site: siteConfig.url,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    starlight({
      title: siteConfig.productName,
      description:
        'Self-hosted, white-label CRM and marketing automation for agencies and small businesses.',
      favicon: '/favicon.svg',
      // English only for now. To add Urdu/Arabic later, add e.g.
      // ur: { label: 'اردو', lang: 'ur', dir: 'rtl' } and src/content/docs/ur/.
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
      },
      customCss: ['./src/styles/custom.css'],
      components: {
        Header: './src/components/Header.astro',
        SiteTitle: './src/components/SiteTitle.astro',
        SocialIcons: './src/components/HeaderLinks.astro',
        MobileMenuFooter: './src/components/MobileMenuFooter.astro',
        Footer: './src/components/Footer.astro',
      },
      credits: false,
      lastUpdated: false,
      pagination: false,
      sidebar: [
        {
          label: 'Product',
          items: [
            { label: 'Overview', link: '/' },
            { label: 'Features', slug: 'features' },
            { label: 'Pricing', slug: 'pricing' },
            { label: 'Requirements', slug: 'requirements' },
            { label: 'Contact', slug: 'contact' },
          ],
        },
        {
          label: 'Installation',
          items: [{ autogenerate: { directory: 'install' } }],
        },
        {
          label: 'User guide',
          items: [{ autogenerate: { directory: 'guide' } }],
        },
        {
          label: 'Admin guide',
          items: [{ autogenerate: { directory: 'admin' } }],
        },
        {
          label: 'Setup guides',
          items: [{ autogenerate: { directory: 'setup' } }],
        },
        {
          label: 'Developers',
          items: [{ autogenerate: { directory: 'developers' } }],
        },
        {
          label: 'Legal',
          collapsed: true,
          items: [
            { label: 'License agreement (EULA)', slug: 'legal/eula' },
            { label: 'Privacy policy', slug: 'legal/privacy' },
            { label: 'Refund policy', slug: 'legal/refund' },
          ],
        },
      ],
    }),
  ],
});
