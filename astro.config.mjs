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
      // Browsers without SVG favicons (Safari) and the iPhone home screen.
      head: [
        { tag: 'link', attrs: { rel: 'icon', href: '/favicon-64.png', type: 'image/png', sizes: '64x64' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
      ],
      // English at the root, the other languages under /<lang>/ (src/content/docs/<lang>/).
      // A page missing in a language falls back to English with a notice.
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        ur: { label: 'اردو', lang: 'ur', dir: 'rtl' },
        ar: { label: 'العربية', lang: 'ar', dir: 'rtl' },
        fr: { label: 'Français', lang: 'fr' },
        de: { label: 'Deutsch', lang: 'de' },
        it: { label: 'Italiano', lang: 'it' },
        es: { label: 'Español', lang: 'es' },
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
          label: 'Product', translations: { ur: 'پروڈکٹ', ar: 'المنتج', fr: 'Produit', de: 'Produkt', it: 'Prodotto', es: 'Producto' },
          items: [
            { label: 'Overview', translations: { ur: 'جائزہ', ar: 'نظرة عامة', fr: 'Présentation', de: 'Überblick', it: 'Panoramica', es: 'Resumen' }, slug: 'index' },
            { label: 'Features', translations: { ur: 'خصوصیات', ar: 'المزايا', fr: 'Fonctionnalités', de: 'Funktionen', it: 'Funzionalità', es: 'Funciones' }, slug: 'features' },
            { label: 'Pricing', translations: { ur: 'قیمتیں', ar: 'الأسعار', fr: 'Tarifs', de: 'Preise', it: 'Prezzi', es: 'Precios' }, slug: 'pricing' },
            { label: 'Requirements', translations: { ur: 'ضروریات', ar: 'المتطلبات', fr: 'Prérequis', de: 'Voraussetzungen', it: 'Requisiti', es: 'Requisitos' }, slug: 'requirements' },
            { label: 'Contact', translations: { ur: 'رابطہ', ar: 'تواصل معنا', fr: 'Contact', de: 'Kontakt', it: 'Contatti', es: 'Contacto' }, slug: 'contact' },
          ],
        },
        {
          label: 'Installation', translations: { ur: 'انسٹالیشن', ar: 'التثبيت', fr: 'Installation', de: 'Installation', it: 'Installazione', es: 'Instalación' },
          items: [{ autogenerate: { directory: 'install' } }],
        },
        {
          label: 'User guide', translations: { ur: 'صارف گائیڈ', ar: 'دليل المستخدم', fr: 'Guide de l’utilisateur', de: 'Benutzerhandbuch', it: 'Guida utente', es: 'Guía del usuario' },
          items: [{ autogenerate: { directory: 'guide' } }],
        },
        {
          label: 'Admin guide', translations: { ur: 'ایڈمن گائیڈ', ar: 'دليل المسؤول', fr: 'Guide de l’administrateur', de: 'Administratorhandbuch', it: 'Guida per l’amministratore', es: 'Guía del administrador' },
          items: [{ autogenerate: { directory: 'admin' } }],
        },
        {
          label: 'Setup guides', translations: { ur: 'سیٹ اپ گائیڈز', ar: 'أدلة الإعداد', fr: 'Guides de configuration', de: 'Einrichtungsanleitungen', it: 'Guide di configurazione', es: 'Guías de configuración' },
          items: [{ autogenerate: { directory: 'setup' } }],
        },
        {
          label: 'Developers', translations: { ur: 'ڈویلپرز', ar: 'المطورون', fr: 'Développeurs', de: 'Entwickler', it: 'Sviluppatori', es: 'Desarrolladores' },
          items: [{ autogenerate: { directory: 'developers' } }],
        },
        {
          label: 'Legal', translations: { ur: 'قانونی', ar: 'الشؤون القانونية', fr: 'Mentions légales', de: 'Rechtliches', it: 'Note legali', es: 'Legal' },
          collapsed: true,
          items: [
            { label: 'License agreement (EULA)', translations: { ur: 'لائسنس معاہدہ (EULA)', ar: 'اتفاقية الترخيص (EULA)', fr: 'Contrat de licence (EULA)', de: 'Lizenzvertrag (EULA)', it: 'Contratto di licenza (EULA)', es: 'Contrato de licencia (EULA)' }, slug: 'legal/eula' },
            { label: 'Privacy policy', translations: { ur: 'رازداری کی پالیسی', ar: 'سياسة الخصوصية', fr: 'Politique de confidentialité', de: 'Datenschutzerklärung', it: 'Informativa sulla privacy', es: 'Política de privacidad' }, slug: 'legal/privacy' },
            { label: 'Refund policy', translations: { ur: 'رقم کی واپسی کی پالیسی', ar: 'سياسة الاسترداد', fr: 'Politique de remboursement', de: 'Rückerstattungsrichtlinie', it: 'Politica di rimborso', es: 'Política de reembolso' }, slug: 'legal/refund' },
          ],
        },
      ],
    }),
  ],
});
