// Strings of the site's own components, per language. Page content lives in src/content/docs/<lang>/.

export const LOCALES = ['en', 'ur', 'ar'] as const;
export type Locale = (typeof LOCALES)[number];

const en = {
  'nav.features': 'Features',
  'nav.pricing': 'Pricing',
  'nav.requirements': 'Requirements',
  'nav.docs': 'Docs',
  'nav.contact': 'Contact',
  'nav.cta': 'Get a license',
  'nav.menu': 'Menu',
  'footer.eula': 'License agreement',
  'footer.privacy': 'Privacy',
  'footer.refund': 'Refunds',
  'footer.contact': 'Contact',
  'footer.tagline': 'is self-hosted software.',
  'draft.title': 'Draft.',
  'draft.text': 'This document is a draft and has not yet been reviewed by a lawyer. It may change before it is final. Questions:',
  'draft.contact': 'contact',
  'contact.plan': 'Plan:',
  'contact.email': 'Email',
  'contact.whatsapp': 'WhatsApp',
  'pricing.typeLabel': 'License type',
  'pricing.lifetime': 'Lifetime',
  'pricing.yearly': 'Yearly',
  'pricing.monthly': 'Monthly',
  'pricing.loading': 'Loading current prices…',
  'pricing.period.lifetime': 'one-time',
  'pricing.period.yearly': '/ year',
  'pricing.period.monthly': '/ month',
  'pricing.note.lifetime': 'Pay once, use forever. Includes the months of updates shown on each plan.',
  'pricing.note.sub': 'Updates while subscribed. After the paid period: 7 days of grace, then read-only until renewed.',
  'pricing.popular': 'Most popular',
  'pricing.was': 'Was',
  'pricing.subs': '{n} sub-accounts',
  'pricing.subsUnlimited': 'Unlimited sub-accounts',
  'pricing.domain': '{n} production domain',
  'pricing.domains': '{n} production domains',
  'pricing.updates': '{n} months of updates',
  'pricing.updatesSub': 'Updates while subscribed',
  'pricing.buy': 'Buy',
  'pricing.fallbackTitle': 'Prices on request',
  'pricing.fallbackText': 'Tell us how many businesses (sub-accounts) you want to run and whether you prefer a one-time license or a subscription. We reply with a quote and a license key.',
  'pricing.noscript': 'Prices load with JavaScript. Contact us for a quote.',
  'pricing.contact': 'Contact us',
};

type Key = keyof typeof en;

const ur: Record<Key, string> = {
  'nav.features': 'خصوصیات',
  'nav.pricing': 'قیمتیں',
  'nav.requirements': 'ضروریات',
  'nav.docs': 'رہنمائی',
  'nav.contact': 'رابطہ',
  'nav.cta': 'لائسنس لیں',
  'nav.menu': 'مینو',
  'footer.eula': 'لائسنس معاہدہ',
  'footer.privacy': 'رازداری',
  'footer.refund': 'رقم کی واپسی',
  'footer.contact': 'رابطہ',
  'footer.tagline': 'آپ کے اپنے سرور پر چلنے والا سافٹ ویئر ہے۔',
  'draft.title': 'مسودہ۔',
  'draft.text': 'یہ دستاویز ابھی مسودہ ہے اور کسی وکیل نے اس کا جائزہ نہیں لیا۔ حتمی ہونے سے پہلے اس میں تبدیلی ہو سکتی ہے۔ سوالات کے لیے:',
  'draft.contact': 'رابطہ کریں',
  'contact.plan': 'پلان:',
  'contact.email': 'ای میل',
  'contact.whatsapp': 'WhatsApp',
  'pricing.typeLabel': 'لائسنس کی قسم',
  'pricing.lifetime': 'لائف ٹائم',
  'pricing.yearly': 'سالانہ',
  'pricing.monthly': 'ماہانہ',
  'pricing.loading': 'تازہ قیمتیں لوڈ ہو رہی ہیں…',
  'pricing.period.lifetime': 'ایک بار',
  'pricing.period.yearly': '/ سال',
  'pricing.period.monthly': '/ مہینہ',
  'pricing.note.lifetime': 'ایک بار ادائیگی، ہمیشہ کے لیے استعمال۔ ہر پلان پر لکھے مہینوں تک اپ ڈیٹس شامل ہیں۔',
  'pricing.note.sub': 'سبسکرپشن کے دوران اپ ڈیٹس۔ ادا شدہ مدت کے بعد 7 دن کی مہلت، پھر تجدید تک صرف دیکھنے کی سہولت۔',
  'pricing.popular': 'سب سے مقبول',
  'pricing.was': 'پہلے',
  'pricing.subs': '{n} سب اکاؤنٹس',
  'pricing.subsUnlimited': 'لامحدود سب اکاؤنٹس',
  'pricing.domain': '{n} پروڈکشن ڈومین',
  'pricing.domains': '{n} پروڈکشن ڈومینز',
  'pricing.updates': '{n} مہینے اپ ڈیٹس',
  'pricing.updatesSub': 'سبسکرپشن کے دوران اپ ڈیٹس',
  'pricing.buy': 'خریدیں',
  'pricing.fallbackTitle': 'قیمت کے لیے رابطہ کریں',
  'pricing.fallbackText': 'ہمیں بتائیں کہ آپ کتنے کاروبار (سب اکاؤنٹس) چلانا چاہتے ہیں اور آپ ایک بار کا لائسنس چاہتے ہیں یا سبسکرپشن۔ ہم قیمت اور لائسنس کی کے ساتھ جواب دیں گے۔',
  'pricing.noscript': 'قیمتیں JavaScript سے لوڈ ہوتی ہیں۔ قیمت کے لیے ہم سے رابطہ کریں۔',
  'pricing.contact': 'ہم سے رابطہ کریں',
};

const ar: Record<Key, string> = {
  'nav.features': 'المزايا',
  'nav.pricing': 'الأسعار',
  'nav.requirements': 'المتطلبات',
  'nav.docs': 'الوثائق',
  'nav.contact': 'تواصل معنا',
  'nav.cta': 'احصل على ترخيص',
  'nav.menu': 'القائمة',
  'footer.eula': 'اتفاقية الترخيص',
  'footer.privacy': 'الخصوصية',
  'footer.refund': 'الاسترداد',
  'footer.contact': 'تواصل معنا',
  'footer.tagline': 'برنامج يعمل على خادمك الخاص.',
  'draft.title': 'مسودة.',
  'draft.text': 'هذه الوثيقة مسودة ولم يراجعها محامٍ بعد، وقد تتغير قبل اعتمادها. للاستفسار:',
  'draft.contact': 'تواصل معنا',
  'contact.plan': 'الخطة:',
  'contact.email': 'البريد الإلكتروني',
  'contact.whatsapp': 'WhatsApp',
  'pricing.typeLabel': 'نوع الترخيص',
  'pricing.lifetime': 'مدى الحياة',
  'pricing.yearly': 'سنوي',
  'pricing.monthly': 'شهري',
  'pricing.loading': 'جارٍ تحميل الأسعار الحالية…',
  'pricing.period.lifetime': 'دفعة واحدة',
  'pricing.period.yearly': '/ سنة',
  'pricing.period.monthly': '/ شهر',
  'pricing.note.lifetime': 'ادفع مرة واحدة واستخدمه للأبد، مع التحديثات للأشهر المذكورة في كل خطة.',
  'pricing.note.sub': 'التحديثات طوال مدة الاشتراك. بعد انتهاء المدة المدفوعة: 7 أيام سماح، ثم وضع القراءة فقط حتى التجديد.',
  'pricing.popular': 'الأكثر طلبًا',
  'pricing.was': 'كان',
  'pricing.subs': '{n} حسابات فرعية',
  'pricing.subsUnlimited': 'حسابات فرعية غير محدودة',
  'pricing.domain': 'نطاق إنتاج واحد',
  'pricing.domains': '{n} نطاقات إنتاج',
  'pricing.updates': 'تحديثات لمدة {n} أشهر',
  'pricing.updatesSub': 'التحديثات طوال مدة الاشتراك',
  'pricing.buy': 'اشترِ',
  'pricing.fallbackTitle': 'الأسعار عند الطلب',
  'pricing.fallbackText': 'أخبرنا بعدد الأنشطة التجارية (الحسابات الفرعية) التي تريد إدارتها، وهل تفضّل ترخيصًا لمرة واحدة أم اشتراكًا. سنرد عليك بعرض سعر ومفتاح ترخيص.',
  'pricing.noscript': 'تُحمَّل الأسعار باستخدام JavaScript. تواصل معنا للحصول على عرض سعر.',
  'pricing.contact': 'تواصل معنا',
};

const dict: Record<Locale, Record<Key, string>> = { en, ur, ar };

/** The page's language: Starlight's locale is undefined for the English root. */
export function localeOf(astro: { locals: { starlightRoute?: { locale?: string } } }): Locale {
  const l = astro.locals.starlightRoute?.locale;
  return l === 'ur' || l === 'ar' ? l : 'en';
}

export function t(locale: Locale, key: Key, vars: Record<string, string | number> = {}): string {
  let s = dict[locale][key] ?? en[key];
  for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
  return s;
}

/** Strings for client scripts, all keys starting with prefix. */
export function pick(locale: Locale, prefix: string): Record<string, string> {
  return Object.fromEntries(Object.entries(dict[locale]).filter(([k]) => k.startsWith(prefix)));
}

/** An internal path in the page's language: /pricing/ → /ur/pricing/. */
export function href(locale: Locale, path: string): string {
  return locale === 'en' ? path : `/${locale}${path}`;
}
