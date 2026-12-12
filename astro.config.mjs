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
      // English at the root, Urdu under /ur/ and Arabic under /ar/ (src/content/docs/<lang>/).
      // A page missing in a language falls back to English with a notice.
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        ur: { label: 'اردو', lang: 'ur', dir: 'rtl' },
        ar: { label: 'العربية', lang: 'ar', dir: 'rtl' },
      },
      customCss: [
        '@fontsource/noto-naskh-arabic/arabic-400.css',
        '@fontsource/noto-naskh-arabic/arabic-700.css',
        './src/styles/custom.css',
      ],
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
          label: 'Product', translations: { ur: 'پروڈکٹ', ar: 'المنتج' },
          items: [
            { label: 'Overview', translations: { ur: 'جائزہ', ar: 'نظرة عامة' }, slug: 'index' },
            { label: 'Features', translations: { ur: 'خصوصیات', ar: 'المزايا' }, slug: 'features' },
            { label: 'Pricing', translations: { ur: 'قیمتیں', ar: 'الأسعار' }, slug: 'pricing' },
            { label: 'Requirements', translations: { ur: 'ضروریات', ar: 'المتطلبات' }, slug: 'requirements' },
            { label: 'Contact', translations: { ur: 'رابطہ', ar: 'تواصل معنا' }, slug: 'contact' },
          ],
        },
        {
          label: 'Installation', translations: { ur: 'انسٹالیشن', ar: 'التثبيت' },
          items: [{ autogenerate: { directory: 'install' } }],
        },
        {
          label: 'User guide', translations: { ur: 'صارف گائیڈ', ar: 'دليل المستخدم' },
          items: [{ autogenerate: { directory: 'guide' } }],
        },
        {
          label: 'Admin guide', translations: { ur: 'ایڈمن گائیڈ', ar: 'دليل المسؤول' },
          items: [{ autogenerate: { directory: 'admin' } }],
        },
        {
          label: 'Setup guides', translations: { ur: 'سیٹ اپ گائیڈز', ar: 'أدلة الإعداد' },
          items: [{ autogenerate: { directory: 'setup' } }],
        },
        {
          label: 'Developers', translations: { ur: 'ڈویلپرز', ar: 'المطورون' },
          items: [{ autogenerate: { directory: 'developers' } }],
        },
        {
          label: 'Legal', translations: { ur: 'قانونی', ar: 'الشؤون القانونية' },
          collapsed: true,
          items: [
            { label: 'License agreement (EULA)', translations: { ur: 'لائسنس معاہدہ (EULA)', ar: 'اتفاقية الترخيص (EULA)' }, slug: 'legal/eula' },
            { label: 'Privacy policy', translations: { ur: 'رازداری کی پالیسی', ar: 'سياسة الخصوصية' }, slug: 'legal/privacy' },
            { label: 'Refund policy', translations: { ur: 'رقم کی واپسی کی پالیسی', ar: 'سياسة الاسترداد' }, slug: 'legal/refund' },
          ],
        },
      ],
    }),
  ],
});
