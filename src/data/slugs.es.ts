// Spanish URLs. Inside the code every tour keeps its one slug (tours.ts); only the address on the
// Spanish site changes, e.g. guatape-private → /es/tours/tour-privado-guatape/ (keywords in the URL help Google).
// lp('es', path) in i18n.ts does the swap, and esToHe() swaps back for the language switch and hreflang.

/** Tour slug → Spanish slug. A new tour needs a line here and an entry in tours.es.ts. */
export const esSlugs: Record<string, string> = {
  'guatape-group': 'tour-guatape-grupal',
  'guatape-private': 'tour-privado-guatape',
  'pablo-escobar-tour': 'tour-pablo-escobar-medellin',
  'comuna-13-tour': 'tour-comuna-13-medellin',
  'pablo-escobar-comuna-13': 'tour-pablo-escobar-y-comuna-13',
  'colombian-for-a-day': 'colombiano-por-un-dia',
  'atletico-nacional-match': 'partido-atletico-nacional-medellin',
  'medellin-viewpoints-tour': 'tour-miradores-medellin',
  'israeloco-medellin-barrio-tour': 'colombianoloco-tour-barrios-medellin',
  'jardin-day-trip': 'tour-jardin-antioquia',
  'chiva-rumbera': 'chiva-rumbera-medellin',
  'caldas-river-farm-day-trip': 'paseo-de-rio-caldas-antioquia',
  'caldas-river-overnight-camping': 'camping-de-una-noche-en-el-rio-caldas',
  'rio-claro-2-nights-antioquia': 'rio-claro-antioquia-2-noches',
  'green-west-medellin-day-trip': 'tour-montanas-occidente-medellin',
  'amazon-jungle-leticia-4-days': 'tour-amazonas-leticia-4-dias',
  'termales-santa-rosa-de-cabal': 'termales-santa-rosa-de-cabal-desde-salento',
  'coffee-farm-waterfall-salento': 'tour-finca-cafetera-y-cascada-salento',
  'cocora-valley-salento-day-trip': 'tour-valle-del-cocora-y-salento',
  'tayrona-cabo-san-juan': 'tour-tayrona-cabo-san-juan',
  'super-tayrona': 'super-tayrona-bahia-cinto-playa-cristal',
  'tayrona-bahia-cinto': 'tour-bahia-cinto-tayrona',
  'tayrona-playa-cristal': 'tour-playa-cristal-tayrona-snorkel',
  'minca-full-day-jeep-tour': 'tour-minca-en-jeep',
  'minca-cacao-waterfall-tour': 'tour-cacao-minca-cascadas-marinka',
  'cartagena-cooking-class': 'clase-de-cocina-cartagena',
  'cartagena-isla-mangata-day-trip': 'pasadia-isla-mangata-cartagena',
  'cartagena-sunset-cruise': 'paseo-atardecer-cartagena',
  'islas-del-rosario-eco-hotel-day-trip': 'pasadia-islas-del-rosario-ecohotel',
};

/** Hebrew section path → Spanish section path. */
export const esSections: Record<string, string> = {
  '/tours/': '/es/tours/',
  '/services/': '/es/servicios/',
  '/about/': '/es/sobre-mi/',
  '/terms/': '/es/terminos/',
  '/privacy/': '/es/privacidad/',
  '/booking/': '/es/reservar/',
  '/payment/': '/es/pago/',
};
