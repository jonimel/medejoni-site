// Three languages: Hebrew (the main site, at /), English (at /en/) and Spanish (at /es/, with Spanish URLs).
// Words that repeat across pages live here. Page-specific text sits in each view, under `en` / `es` (Hebrew is the fallback).
import { esSlugs, esSections } from './data/slugs.es';

export type Lang = 'he' | 'en' | 'es';
export const langs: Lang[] = ['he', 'en', 'es'];

/** Short label and screen-reader name of each language, for the language switch in the header. */
export const langSwitch: Record<Lang, { short: string; aria: string }> = {
  he: { short: 'עב', aria: 'גרסה בעברית' },
  en: { short: 'EN', aria: 'English version' },
  es: { short: 'ES', aria: 'Versión en español' },
};

const esSlugBack = Object.fromEntries(Object.entries(esSlugs).map(([k, v]) => [v, k]));
const esSectionBack = Object.fromEntries(Object.entries(esSections).map(([k, v]) => [v, k]));

/** Link to a page in the given language, from its Hebrew path: lp('en', '/tours/') → '/en/tours/',
 *  lp('es', '/tours/guatape-private/') → '/es/tours/tour-privado-guatape/'. Keeps any ?query or #hash. */
export const lp = (lang: Lang, path: string) => {
  if (lang === 'he') return path;
  const m = path.match(/^([^?#]*)(.*)$/)!;
  const [base, rest] = [m[1], m[2]];
  if (lang === 'en') return `/en${base === '/' ? '/' : base}${rest}`;
  if (base === '/') return `/es/${rest}`;
  if (esSections[base]) return esSections[base] + rest;
  const tour = base.match(/^\/tours\/([^/]+)\/$/);
  if (tour && esSlugs[tour[1]]) return `/es/tours/${esSlugs[tour[1]]}/${rest}`;
  return `/es${base}${rest}`;
};

/** The language of a URL path. */
export const langOf = (path: string): Lang => (/^\/en(\/|$)/.test(path) ? 'en' : /^\/es(\/|$)/.test(path) ? 'es' : 'he');

/** The Hebrew path of any page: '/en/about/' → '/about/', '/es/sobre-mi/' → '/about/'. */
export const hePathOf = (path: string) => {
  const lang = langOf(path);
  if (lang === 'en') return path.replace(/^\/en\//, '/');
  if (lang === 'es') {
    if (path === '/es/') return '/';
    if (esSectionBack[path]) return esSectionBack[path];
    const tour = path.match(/^\/es\/tours\/([^/]+)\/$/);
    if (tour && esSlugBack[tour[1]]) return `/tours/${esSlugBack[tour[1]]}/`;
    return path.replace(/^\/es\//, '/');
  }
  return path;
};

/** Pages that exist in all three languages (Hebrew path), for hreflang and the language switch. */
export const translated = (path: string) =>
  /^\/(|tours\/|tours\/[^/]+\/|services\/|about\/|terms\/|privacy\/)$/.test(hePathOf(path));

export const ui = {
  he: {
    dir: 'rtl',
    locale: 'he_IL',
    tagline: 'חוויה אותנטית בקולומביה',
    owner: 'יונתן מילמן',
    nav: { home: 'דף הבית', destinations: 'יעדים', tours: 'טיולים', services: 'הסעות וטיסות', guides: 'מאמרים', about: 'מי אני' },
    skip: 'דלג לתוכן הראשי',
    toHome: ', לדף הבית',
    mainNav: 'ניווט ראשי',
    mobileNav: 'תפריט נייד',
    openMenu: 'פתיחת תפריט',
    closeMenu: 'סגירת תפריט',
    perPerson: 'לאדם',
    from: 'החל מ־',
    colombia: 'קולומביה',
    recommended: '★ מומלץ',
    prev: 'הקודם',
    next: 'הבא',
    pauseScroll: 'עצירת גלילה',
    playScroll: 'הפעלת גלילה',
    crumbs: 'פירורי לחם',
    // Forms
    fullName: 'שם מלא',
    phoneWa: 'טלפון (וואטסאפ)',
    phone: 'טלפון',
    howMany: 'כמה אנשים?',
    send: 'שליחה',
    sending: 'שולח...',
    thanks: 'תודה! קיבלנו את הפרטים, ויונתן יחזור אליכם בהקדם.',
    sendError: 'משהו השתבש בשליחה. נסו שוב בעוד רגע.',
    tooMany: 'כבר קיבלנו את הפנייה שלכם 🙏 אפשר לשלוח שוב בעוד 10 דקות, או ',
    tooManyLink: 'לכתוב לי עכשיו בוואטסאפ',
    heardFrom: 'איך הגעתם אלינו?',
    heardPick: 'בחרו מהרשימה (לא חובה)',
    waDefault: 'היי יונתן, אשמח לפרטים על טיול בקולומביה',
    waQuestion: 'היי יונתן, יש לי שאלה',
    waFloat: 'שאלות? דברו איתנו בוואטסאפ',
    newTab: ' (נפתח בחלון חדש)',
    // Footer
    myTours: 'הטיולים שלי',
    allToursArrow: 'לכל הטיולים ←',
    articles: 'מאמרים',
    servicesTitle: 'שירותים',
    info: 'מידע',
    faq: 'שאלות נפוצות',
    accessibility: 'הצהרת נגישות',
    terms: 'תנאי הזמנה וביטולים',
    privacy: 'מדיניות פרטיות',
    cancelNote: 'ביטול עד 12 שעות לפני הטיול',
    talkToMe: 'דברו איתי',
    talkToMeSub: 'יונתן עונה לכם אישית בוואטסאפ.',
    whatsapp: 'וואטסאפ',
    rights: 'כל הזכויות שמורות.',
    instagram: 'אינסטגרם',
    tiktok: 'טיקטוק',
    logoAlt: 'Medejoni – חוויה אותנטית בקולומביה',
  },
  en: {
    dir: 'ltr',
    locale: 'en_US',
    tagline: 'Authentic Colombia experiences',
    owner: 'Yonatan Milman',
    nav: { home: 'Home', destinations: 'Destinations', tours: 'Tours', services: 'Transfers & flights', guides: 'Articles', about: 'About me' },
    skip: 'Skip to main content',
    toHome: ', home page',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    perPerson: 'per person',
    from: 'From ',
    colombia: 'Colombia',
    recommended: '★ Recommended',
    prev: 'Previous',
    next: 'Next',
    pauseScroll: 'Pause scrolling',
    playScroll: 'Resume scrolling',
    crumbs: 'Breadcrumbs',
    fullName: 'Full name',
    phoneWa: 'Phone (WhatsApp)',
    phone: 'Phone',
    howMany: 'How many people?',
    send: 'Send',
    sending: 'Sending...',
    thanks: 'Thank you! We got your details, and Yonatan will get back to you soon.',
    sendError: 'Something went wrong. Please try again in a moment.',
    tooMany: 'We already received your message 🙏 You can send again in 10 minutes, or ',
    tooManyLink: 'message me on WhatsApp now',
    heardFrom: 'How did you hear about us?',
    heardPick: 'Choose one (optional)',
    waDefault: 'Hi Yonatan, I’d like details about a tour in Colombia',
    waQuestion: 'Hi Yonatan, I have a question',
    waFloat: 'Questions? Chat with us on WhatsApp',
    newTab: ' (opens in a new tab)',
    myTours: 'Tours',
    allToursArrow: 'All tours →',
    articles: 'Articles',
    servicesTitle: 'Services',
    info: 'Info',
    faq: 'FAQ',
    accessibility: 'Accessibility',
    terms: 'Booking & cancellation terms',
    privacy: 'Privacy policy',
    cancelNote: 'Free cancellation up to 12 hours before',
    talkToMe: 'Talk to me',
    talkToMeSub: 'Yonatan answers you personally on WhatsApp.',
    whatsapp: 'WhatsApp',
    rights: 'All rights reserved.',
    instagram: 'Instagram',
    tiktok: 'TikTok',
    logoAlt: 'Medejoni – Authentic Colombia experiences',
  },
  es: {
    dir: 'ltr',
    locale: 'es_CO',
    tagline: 'Experiencias auténticas en Colombia',
    owner: 'Yonatan Milman',
    nav: { home: 'Inicio', destinations: 'Destinos', tours: 'Tours', services: 'Traslados y vuelos', guides: 'Artículos', about: 'Sobre mí' },
    skip: 'Saltar al contenido principal',
    toHome: ', página de inicio',
    mainNav: 'Navegación principal',
    mobileNav: 'Menú móvil',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    perPerson: 'por persona',
    from: 'Desde ',
    colombia: 'Colombia',
    recommended: '★ Recomendado',
    prev: 'Anterior',
    next: 'Siguiente',
    pauseScroll: 'Pausar desplazamiento',
    playScroll: 'Reanudar desplazamiento',
    crumbs: 'Ruta de navegación',
    fullName: 'Nombre completo',
    phoneWa: 'Teléfono (WhatsApp)',
    phone: 'Teléfono',
    howMany: '¿Cuántas personas?',
    send: 'Enviar',
    sending: 'Enviando...',
    thanks: '¡Gracias! Recibimos tus datos y Yonatan te responde muy pronto.',
    sendError: 'Algo salió mal. Inténtalo de nuevo en un momento.',
    tooMany: 'Ya recibimos tu mensaje 🙏 Puedes enviar otro en 10 minutos, o ',
    tooManyLink: 'escríbeme ahora por WhatsApp',
    heardFrom: '¿Cómo nos conociste?',
    heardPick: 'Elige una opción (opcional)',
    waDefault: 'Hola Yonatan, quiero información sobre un tour en Colombia',
    waQuestion: 'Hola Yonatan, tengo una pregunta',
    waFloat: '¿Preguntas? Escríbenos por WhatsApp',
    newTab: ' (se abre en una pestaña nueva)',
    myTours: 'Tours',
    allToursArrow: 'Todos los tours →',
    articles: 'Artículos',
    servicesTitle: 'Servicios',
    info: 'Información',
    faq: 'Preguntas frecuentes',
    accessibility: 'Accesibilidad',
    terms: 'Términos de reserva y cancelación',
    privacy: 'Política de privacidad',
    cancelNote: 'Cancelación gratis hasta 12 horas antes',
    talkToMe: 'Háblame',
    talkToMeSub: 'Yonatan te responde personalmente por WhatsApp.',
    whatsapp: 'WhatsApp',
    rights: 'Todos los derechos reservados.',
    instagram: 'Instagram',
    tiktok: 'TikTok',
    logoAlt: 'Medejoni – Experiencias auténticas en Colombia',
  },
} as const;

export type UI = (typeof ui)[Lang];

/** Alt text for the English and Spanish pages, from a photo's file name (no Spanish names for photos yet), e.g. 'jardin-cave-waterfall' → 'Jardin cave waterfall'. */
export const altEn = (slug: string) => {
  const s = slug.replace(/-/g, ' ');
  return s.charAt(0).toUpperCase() + s.slice(1);
};
