// The right data for each language: Hebrew from tours.ts/services.ts, English and Spanish overlay their words.
import { tours, kindLabel, type Tour, type TourKind } from './tours';
import { services, type Service } from './services';
import { toursEn, kindLabelEn } from './tours.en';
import { toursEs, kindLabelEs } from './tours.es';
import { servicesEn, destNamesEn } from './services.en';
import { servicesEs, destNamesEs } from './services.es';
import { altEn, type Lang } from '../i18n';
import { alt } from './photos';

export const toursFor = (lang: Lang): Tour[] => (lang === 'en' ? toursEn : lang === 'es' ? toursEs : tours);
export const servicesFor = (lang: Lang): Service[] => (lang === 'en' ? servicesEn : lang === 'es' ? servicesEs : services);
export const kindLabelFor = (lang: Lang): Record<TourKind, string> => (lang === 'en' ? kindLabelEn : lang === 'es' ? kindLabelEs : kindLabel);
/** Destination name in this language (Hebrew name when there is no translation). */
export const destNameFor = (lang: Lang, d: { slug: string; name: string }) =>
  lang === 'en' ? destNamesEn[d.slug] ?? d.name : lang === 'es' ? destNamesEs[d.slug] ?? d.name : d.name;
/** Pick the text for this language: pick(lang, 'עברית', 'English', 'Español'). */
export const pick = <T,>(lang: Lang, he: T, en: T, es: T): T => (lang === 'en' ? en : lang === 'es' ? es : he);

/** Spanish alt text for the photos on the Spanish home and about pages (the rest fall back to the file name). */
const photoAltEs: Record<string, string> = {
  'medellin-for-travelers-aburra-valley': 'Medellín y el Valle de Aburrá desde arriba',
  'private-tour-medellin-fishing': 'Pesca de trucha en un tour privado cerca de Medellín',
  'jardin-waterfall-horses': 'Cabalgata junto a una cascada en Jardín, Antioquia',
  'cueva-del-esplendor-waterfall': 'La Cueva del Esplendor, cascada dentro de una cueva en Jardín',
  'medellin-restaurants-watermelon': 'Sandía decorada con una cara sonriente frente a las luces de Medellín',
  'guatape-day-trip-umbrella-street': 'La calle de las sombrillas en Guatapé',
  'jardin-cave-waterfall-yonatan': 'Yonatan junto a la cascada de la Cueva del Esplendor, Jardín',
  'guatape-wakeboard-el-penol': 'Wakeboard en la represa de Guatapé frente a la Piedra del Peñol',
  'chiva-rumbera-party-bus': 'Fiesta dentro de una chiva rumbera en Medellín',
  'antioquia-farm-cow': 'Una vaca en una finca de Antioquia',
};
/** Alt text of a photo in this language. */
export const photoAltFor = (lang: Lang, name: string) => (lang === 'he' ? alt(name) : (lang === 'es' && photoAltEs[name]) || altEn(name));
