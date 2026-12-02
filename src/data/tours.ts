// The tour catalog. Source: Jonathan's "אפיון טיולים מדיין" doc (Nov 2026). Prices are per person, in COP.
// To add a tour, copy one object, change the slug, and it gets its own page at /tours/<slug>/.

export type TourKind = 'group' | 'private' | 'evening';

export interface PriceTier {
  /** Smallest group size this price applies to. */
  min: number;
  price: number;
  label: string;
}

export interface AddOn {
  id: string;
  name: string;
  /** Price per person in COP. Leave undefined when the price is agreed on WhatsApp. */
  price?: number;
}

export interface Tour {
  slug: string;
  title: string;
  kind: TourKind;
  destination: string; // slug in destinations.ts
  place: string;
  short: string;
  intro: string;
  includes: string[];
  excludes: string[];
  tiers: PriceTier[];
  minPeople: number;
  addOns: AddOn[];
  addOnsNote?: string;
  /** Only one add-on can be picked. */
  singleAddOn?: boolean;
  /** The day, step by step (optional). */
  schedule?: { title: string; text?: string }[];
  pickup: string;
  bookAheadHours: number;
  duration: string;
  tags: string[];
  images: string[];
  /** Short vertical video shown under "על הטיול": public/videos/<name>.mp4, poster = photo name. */
  video?: { name: string; poster: string; title: string };
  faq: { q: string; a: string }[];
  featured?: boolean;
  /** Shown under the "טיולים לזוגות" filter on the home page. */
  couples?: boolean;
  /** "מומלץ" badge on the card and page; recommended tours are listed near the top. */
  recommended?: boolean;
  /** 3–4 short points under the title ("בקצרה"). */
  highlights?: string[];
  /** Start / end time, shown in the quick facts. */
  start?: string;
  end?: string;
  /** Guide language. Leave out when there is no guide (e.g. boat tours). */
  guide?: string;
  /** Who it suits, e.g. "מתאים לכל הגילאים". */
  ages?: string;
  /** "מה להביא" list. */
  bring?: string[];
  /** "טוב לדעת" list. */
  goodToKnow?: string[];
  /** Extra badge on the card and page, e.g. "למשוגעים בלבד". Tours with a badge are listed first. */
  badge?: string;
  /** Top of a price range (per person). When set, the price shows as "from–to" (e.g. it depends on the season),
   *  the final price is confirmed by Jonathan, and there is no online Bold payment for this tour. */
  priceTo?: number;
  /** Cancellation terms, when they differ from the usual "up to 12 hours before". */
  cancel?: string;
  /** Dark "before you book" box with strict rules (for edgier tours). */
  warning?: { title: string; text: string; rules: string[]; note: string };
}

export const kindLabel: Record<TourKind, string> = {
  group: 'קבוצתי',
  private: 'פרטי',
  evening: 'ערב',
};

const pickupHotel = 'איסוף מהמלון';
const commonFaq = [
  { q: 'עד מתי אפשר לבטל?', a: 'אפשר לבטל עד 12 שעות לפני תחילת הטיול.' },
  { q: 'המחיר הוא לאדם?', a: 'כן. כל המחירים באתר הם לאדם, בפסו קולומביאני (COP).' },
];

const english = 'מדריך מקומי דובר אנגלית';
const tayronaBring = ['בגד ים ומגבת', 'קרם הגנה וכובע', 'מים ואוכל ליום (או מזומן לקנות בחוף)', 'מזומן'];

const allTours: Tour[] = [
  {
    slug: 'guatape-group',
    title: 'גואטפה – טיול קבוצתי',
    kind: 'group',
    destination: 'guatape',
    place: 'גואטפה, אנטיוקיה',
    short: 'טיול יום מלא: שייט באגם, סלע אל פניול, סיור בכפר הצבעוני, ארוחת בוקר וצהריים.',
    intro:
      'יום שלם באחד המקומות היפים בקולומביה. נוסעים ממדג׳ין בין הנופים הירוקים של אנטיוקיה, משייטים באגם של גואטפה בין האיים והווילות, עולים לסלע אל פניול לתצפית עוצרת נשימה על כל האזור, ומסיימים בסיבוב בכפר הצבעוני. באמצע יש ארוחת צהריים קולומביאנית מסורתית.',
    includes: [
      'הסעה הלוך וחזור ממדג׳ין ברכב ממוזג',
      'ארוחת בוקר מקומית',
      'ארוחת צהריים מקומית',
      'שייט בסירה באגם (כשעה)',
      'עצירה של כשעה וחצי בסלע אל פניול',
      'סיור בכפר גואטפה',
      'מדריך מקצועי באנגלית ובספרדית לאורך כל היום',
    ],
    excludes: ['כניסה לסלע אל פניול (35,000 פסו, למי שרוצה לעלות)'],
    schedule: [
      { title: 'יציאה ב־7:00 מפארק אל פובלדו', text: 'כדאי להגיע לפחות 10 דקות לפני.' },
      { title: 'ארוחת בוקר מקומית בדרך' },
      { title: 'שייט באגם גואטפה', text: 'כשעה על הסירה, עם נוף לאיים ולווילות שסביב האגם.' },
      { title: 'סלע אל פניול (La Piedra del Peñol)', text: 'כשעה וחצי לעלות ולרדת מהסלע המפורסם. הכניסה 35,000 פסו, למי שרוצה לעלות.' },
      { title: 'ארוחת צהריים קולומביאנית מסורתית' },
      { title: 'סיור בכפר הצבעוני', text: 'רחוב המטריות (Calle de las Sombrillas), רחוב הזיכרון (Calle del Recuerdo) וכיכר הזוקאלוס (Plaza de los Zócalos).' },
      { title: 'חזרה למדג׳ין בסביבות 18:00' },
    ],
    tiers: [{ min: 1, price: 149000, label: 'לאדם' }],
    minPeople: 1,
    addOns: [],
    pickup: 'יציאה מפארק אל פובלדו',
    bookAheadHours: 36,
    duration: 'יום מלא',
    tags: ['יום מלא', 'כולל ארוחות', 'כולל שייט'],
    highlights: ['שייט באגם גואטפה', 'תצפית מסלע אל פניול', 'הכפר הצבעוני', 'ארוחת בוקר וצהריים'],
    start: '7:00',
    end: 'בסביבות 18:00',
    guide: 'מדריך באנגלית ובספרדית',
    ages: 'מתאים לכל הגילאים',
    bring: ['נעליים נוחות (כ־700 מדרגות לראש הסלע)', 'קרם הגנה וכובע', 'ז׳קט קל לשייט', 'מזומן לכניסה לסלע (35,000)'],
    goodToKnow: ['העלייה לסלע לא חובה. מי שלא עולה מחכה למטה עם נוף לאגם.'],
    images: ['guatape-colombia-el-penol', 'guatape-day-trip-umbrella-street', 'day-trips-from-medellin-guatape-lake', 'guatape-colorful-streets'],
    faq: [
      { q: 'מאיפה יוצאים?', a: 'הטיול הקבוצתי יוצא מפארק אל פובלדו במדג׳ין.' },
      { q: 'הכניסה לסלע אל פניול כלולה?', a: 'לא. מי שרוצה לעלות לסלע משלם במקום 35,000 פסו.' },
      { q: 'מתי חוזרים?', a: 'יוצאים ב־7:00 בבוקר וחוזרים למדג׳ין בסביבות 18:00.' },
      { q: 'כמה זמן מראש צריך להזמין?', a: 'לפחות 36 שעות מראש. אני דואג לרישום ולשריון המקומות.' },
      ...commonFaq,
    ],
    featured: true,
  },
  {
    slug: 'guatape-private',
    couples: true,
    title: 'גואטפה – טיול פרטי',
    kind: 'private',
    destination: 'guatape',
    place: 'גואטפה, אנטיוקיה',
    short: 'נהג ומדריך צמוד, ואפשר להוסיף ווייקבורד, אופנועי ים, טיסת מסוק ועוד.',
    intro:
      'טיול פרטי לגואטפה בקצב שלכם: רכב פרטי, נהג ומדריך מקומי רק לכם. מהלך היום דומה לטיול הקבוצתי, ואפשר לשנות אותו לפי מה שבא לכם, ולהוסיף אטרקציות על האגם.',
    includes: ['הסעה פרטית מהמלון וחזרה', 'נהג', 'מדריך מקומי דובר אנגלית', 'ארוחת בוקר', 'כיבוד קל'],
    excludes: ['כניסה לסלע אל פניול (35,000)', 'אטרקציות על האגם (בתוספת תשלום)'],
    schedule: [
      { title: 'איסוף מהמלון בבוקר' },
      { title: 'ארוחת בוקר מקומית בדרך' },
      { title: 'סלע אל פניול', text: 'עולים לתצפית על האגם והאיים, למי שרוצה.' },
      { title: 'אטרקציות על האגם', text: 'אופנועי ים, ווייקבורד, סקי מים ועוד, לבחירתכם.' },
      { title: 'הכפר הצבעוני של גואטפה', text: 'רחוב המטריות והכיכר המרכזית.' },
      { title: 'חזרה למדג׳ין בערב' },
    ],
    highlights: ['רכב ומדריך רק לכם', 'מסלול גמיש', 'אטרקציות על האגם לבחירה'],
    guide: english,
    ages: 'מתאים לכל הגילאים',
    bring: ['נעליים נוחות', 'בגד ים, אם אתם מוסיפים אטרקציה על המים', 'קרם הגנה וכובע', 'מזומן'],
    tiers: [
      { min: 3, price: 299000, label: '3 משתתפים' },
      { min: 4, price: 279000, label: '4 משתתפים' },
      { min: 5, price: 229000, label: '5 משתתפים' },
      { min: 6, price: 199000, label: '6 משתתפים' },
      { min: 7, price: 179000, label: '7 משתתפים' },
      { min: 8, price: 159000, label: '8 משתתפים' },
    ],
    minPeople: 3,
    addOns: [
      { id: 'jetski', name: 'אופנועי ים' },
      { id: 'wakeboard', name: 'ווייקבורד' },
      { id: 'waterski', name: 'סקי מים' },
      { id: 'helicopter', name: 'טיסת מסוק מעל הסלע' },
      { id: 'horses', name: 'רכיבה על סוסים' },
      { id: 'paintball', name: 'פיינטבול' },
    ],
    addOnsNote: 'מחירי האטרקציות נקבעים בתיאום מראש.',
    pickup: pickupHotel,
    bookAheadHours: 48,
    duration: 'יום מלא',
    tags: [pickupHotel, 'מדריך צמוד', 'ארוחת בוקר'],
    images: ['guatape-wakeboard-el-penol', 'guatape-jet-ski', 'guatape-lake-wakeboarding', 'guatape-helicopter-view-el-penol', 'guatape-helicopter-tour', 'guatape-horse-riding', 'day-trips-from-medellin-guatape-lake'],
    faq: [
      { q: 'אפשר להוסיף אטרקציות?', a: 'כן. אופנועי ים, ווייקבורד, סקי מים ועוד, בתיאום מראש ובתוספת תשלום.' },
      { q: 'כמה זמן מראש צריך להזמין?', a: 'מומלץ לפחות 48 שעות מראש.' },
      ...commonFaq,
    ],
    featured: true,
  },
  {
    slug: 'pablo-escobar-tour',
    title: 'סיור פאבלו אסקובר',
    kind: 'private',
    destination: 'medellin',
    place: "מדג'ין",
    short: 'מוזיאון פבלו אסקובר, הקבר, הגג של הבית שבו נהרג ופארק אינפלקסיון.',
    intro:
      "סיור פבלו אסקובר פרטי במדג'ין, עם מדריך מקומי שמכיר את הסיפור מקרוב. איסוף מהמלון, עם התחלה מומלצת ב־9:00.",
    includes: [pickupHotel, 'נהג', 'מדריך מקומי דובר אנגלית'],
    excludes: ['כניסה למוזיאון פבלו אסקובר'],
    schedule: [
      { title: 'מוזיאון פבלו אסקובר', text: 'העצירה הראשונה: הסיפור שלו מקרוב.' },
      { title: 'הקבר של פבלו אסקובר', text: 'בבית הקברות מונטסקרו (Jardines Montesacro).' },
      { title: 'הגג של הבית שבו נהרג', text: 'עולים לגג בשכונת לוס אוליבוס, שם נהרג ב־1993.' },
      { title: 'פארק אינפלקסיון (Parque Inflexión)', text: 'במקום שבו עמד בניין מונקו, לזכר קורבנות הטרור.' },
    ],
    highlights: ['מוזיאון פבלו אסקובר', 'הקבר', 'הגג של הבית שבו נהרג', 'פארק אינפלקסיון'],
    start: 'מומלץ ב־9:00',
    guide: english,
    bring: ['צילום של הדרכון', 'בגדים ונעליים נוחים'],
    tiers: [
      { min: 3, price: 179000, label: '3 משתתפים' },
      { min: 4, price: 169000, label: '4 משתתפים' },
      { min: 5, price: 139000, label: '5 עד 8 משתתפים' },
    ],
    minPeople: 3,
    addOns: [],
    pickup: pickupHotel,
    bookAheadHours: 36,
    duration: '4 עד 5 שעות (לפי התנועה)',
    tags: [pickupHotel, 'מוזיאון פבלו אסקובר', 'מדריך צמוד'],
    images: ['pablo-escobar-tour-medellin', 'barrio-pablo-escobar-mural', 'pablo-escobar-museum-medellin', 'pablo-escobar-magazine-cover'],
    faq: [
      { q: 'האם סיור פבלו אסקובר בטוח?', a: 'כן. כל המקומות בסיור פתוחים לציבור.' },
      { q: 'אפשר לשלב עם קומונה 13?', a: 'כן. יש סיור משולב של פבלו אסקובר וקומונה 13 ביום אחד.' },
      ...commonFaq,
    ],
    featured: true,
  },
  {
    slug: 'comuna-13-tour',
    title: 'סיור בקומונה 13',
    kind: 'private',
    destination: 'medellin',
    place: "מדג'ין",
    short: 'גרפיטי, היפ־הופ, מדרגות נעות והסיפור של השכונה שהפכה לסמל של מדג׳ין.',
    intro:
      "סיור בקומונה 13, השכונה המפורסמת ביותר במדג'ין: אמנות רחוב, מופעי היפ־הופ, המדרגות הנעות, והסיפור המרגש של השינוי שהשכונה עברה.",
    includes: [pickupHotel, 'טעימות אוכל מקומי', 'מדריך מקומי דובר אנגלית'],
    excludes: [],
    highlights: ['גרפיטי ואמנות רחוב', 'מופעי היפ־הופ', 'המדרגות הנעות', 'טעימות אוכל מקומי'],
    guide: english,
    ages: 'מתאים לכל הגילאים',
    bring: ['נעליים נוחות (יש עליות ומדרגות)', 'קרם הגנה וכובע', 'מזומן לטיפים ולמזכרות'],
    tiers: [
      { min: 3, price: 119000, label: '3 משתתפים' },
      { min: 4, price: 99000, label: '4 עד 6 משתתפים' },
      { min: 7, price: 89000, label: '7 משתתפים' },
      { min: 8, price: 79000, label: '8 משתתפים' },
    ],
    minPeople: 3,
    addOns: [],
    pickup: pickupHotel,
    bookAheadHours: 48,
    duration: '4 עד 6 שעות',
    tags: [pickupHotel, 'טעימות אוכל', '4 עד 6 שעות'],
    images: ['comuna-13-tour-que-chimba-medellin', 'comuna-13-medellin-view', 'comuna-13-street-art', 'comuna-13-medellin', 'comuna-13-crafts-market'],
    faq: [
      { q: 'כמה זמן נמשך הסיור?', a: 'בין 4 ל־6 שעות, כולל איסוף מהמלון וחזרה.' },
      { q: 'האם קומונה 13 בטוחה?', a: 'כן. היא היום אחד המקומות המתוירים במדג׳ין, ועם מדריך מקומי מבינים גם את הסיפור שלה.' },
      { q: 'מתאים לילדים ולמבוגרים?', a: 'כן. יש מדרגות נעות, אבל גם קטעים בעלייה, אז כדאי נעליים נוחות.' },
      ...commonFaq,
    ],
    featured: true,
  },
  {
    slug: 'pablo-escobar-comuna-13',
    title: 'פבלו אסקובר + קומונה 13',
    kind: 'private',
    destination: 'medellin',
    place: "מדג'ין",
    short: 'שני הסיפורים הגדולים של מדג׳ין ביום אחד: בעקבות פבלו אסקובר, ואז הגרפיטי וההיפ־הופ של קומונה 13.',
    intro:
      "יום שמחבר את שני הצדדים של מדג'ין. בחלק הראשון יוצאים בעקבות פבלו אסקובר: המוזיאון, הקבר, הגג של הבית שבו נהרג ופארק אינפלקסיון. אחר כך עוברים לקומונה 13, עם אמנות הרחוב, מופעי ההיפ־הופ, המדרגות הנעות והסיפור של השכונה שהפכה לסמל של השינוי בעיר.",
    includes: [pickupHotel, 'נהג', 'מדריך מקומי דובר אנגלית'],
    excludes: ['כניסה למוזיאון פבלו אסקובר'],
    schedule: [
      { title: 'איסוף מהמלון' },
      { title: 'בעקבות פבלו אסקובר', text: 'מוזיאון פבלו אסקובר, הקבר, הגג של הבית שבו נהרג ופארק אינפלקסיון.' },
      { title: 'קומונה 13', text: 'גרפיטי, היפ־הופ והמדרגות הנעות.' },
      { title: 'חזרה למלון' },
    ],
    highlights: ['סיור פבלו אסקובר', 'קומונה 13', 'שני סיורים ביום אחד'],
    guide: english,
    bring: ['נעליים נוחות', 'קרם הגנה וכובע', 'מזומן'],
    tiers: [
      { min: 3, price: 199000, label: '3 משתתפים' },
      { min: 4, price: 189000, label: '4 משתתפים' },
      { min: 5, price: 159000, label: '5 עד 8 משתתפים' },
    ],
    minPeople: 3,
    addOns: [],
    pickup: pickupHotel,
    bookAheadHours: 36,
    duration: 'יום מלא',
    tags: [pickupHotel, 'מדריך צמוד', 'שני סיורים ביום אחד'],
    images: ['comuna-13-medellin-christ-statue', 'pablo-escobar-tour-medellin', 'comuna-13-tour-que-chimba-medellin', 'pablo-escobar-museum-medellin', 'comuna-13-street-art', 'comuna-13-medellin-view'],
    faq: [
      { q: 'מה ההבדל בין הסיור המשולב לסיורים הנפרדים?', a: 'בסיור המשולב עושים את שניהם ביום אחד, עם אותו נהג ומדריך, וזה יוצא זול יותר משני סיורים נפרדים.' },
      { q: 'כמה הליכה יש?', a: 'בחלק של פבלו אסקובר מעט מאוד. בקומונה 13 יש מדרגות נעות, אבל גם קטעים בעלייה.' },
      { q: 'הכניסה למוזיאון כלולה?', a: 'לא. משלמים עליה במקום.' },
      ...commonFaq,
    ],
  },
  {
    slug: 'colombian-for-a-day',
    title: 'קולומביאני ליום אחד',
    kind: 'private',
    destination: 'antioquia',
    place: 'אנטיוקיה',
    short: 'מצנח רחיפה או פיינטבול, הכפר סן פדרו, דגים את ארוחת הצהריים בעצמכם ושקיעה מעל מדג׳ין.',
    intro: "יום כפרי מחוץ למדג'ין: אדרנלין בבוקר, כפר הררי בצהריים ושקיעה מעל העיר בערב.",
    includes: ['הסעה פרטית הלוך וחזור', 'נהג', 'מדריך מקומי דובר אנגלית', 'ארוחת בוקר'],
    excludes: ['ארוחת צהריים', 'האטרקציה: מצנח רחיפה (230,000) או פיינטבול (79,000)'],
    schedule: [
      { title: 'איסוף מהמלון ב־8:00' },
      { title: 'מצנח רחיפה או פיינטבול', text: 'בוחרים אטרקציה אחת.' },
      { title: 'סן פדרו דה לוס מילגרוס', text: 'טבע, אווירה מקומית וסיבוב קצר בכפר.' },
      { title: 'ארוחת צהריים בבריכת דגים', text: 'דגים בעצמכם, והדג מגיע ישר לצלחת.' },
      { title: 'שקיעה במצפה מעל מדג׳ין' },
      { title: 'חזרה למלון בסביבות 20:00' },
    ],
    recommended: true,
    highlights: ['מצנח רחיפה או פיינטבול', 'הכפר סן פדרו', 'דגים את הארוחה בעצמכם', 'מצפה שקיעה'],
    start: '8:00',
    end: 'בסביבות 20:00',
    guide: english,
    bring: ['נעליים סגורות', 'ז׳קט קל (בסן פדרו קריר)', 'קרם הגנה', 'מזומן'],
    tiers: [
      { min: 3, price: 249000, label: '3 משתתפים' },
      { min: 4, price: 199000, label: '4 משתתפים' },
      { min: 5, price: 179000, label: '5 משתתפים' },
      { min: 6, price: 159000, label: '6 משתתפים' },
      { min: 7, price: 149000, label: '7 עד 8 משתתפים' },
    ],
    minPeople: 3,
    addOns: [
      { id: 'paragliding', name: 'מצנח רחיפה', price: 230000 },
      { id: 'paintball', name: 'פיינטבול', price: 79000 },
    ],
    addOnsNote: 'בוחרים אטרקציה אחת. המחיר לאדם.',
    singleAddOn: true,
    pickup: pickupHotel,
    bookAheadHours: 48,
    duration: 'יום מלא',
    tags: ['מצנח או פיינטבול', 'דייג וארוחה', 'שקיעה'],
    images: ['paragliding-medellin', 'paragliding-medellin-tandem-flight', 'san-pedro-trout-fishing-lunch', 'paintball-antioquia', 'san-pedro-de-los-milagros-cows', 'antioquia-countryside-colombia', 'private-tour-medellin-fishing'],
    video: { name: 'paragliding-medellin-video', poster: 'paragliding-medellin-tandem-flight', title: 'מצנח רחיפה מעל מדג׳ין – וידאו מהטיול קולומביאני ליום אחד' },
    faq: [
      { q: 'אפשר לעשות גם מצנח וגם פיינטבול?', a: 'לא. בוחרים אטרקציה אחת.' },
      { q: 'מי מלווה אותנו?', a: 'מדריך מקומי דובר אנגלית. אני דואג לכל הפרטים וזמין לכם בוואטסאפ לאורך כל היום.' },
      ...commonFaq,
    ],
  },
  {
    slug: 'atletico-nacional-match',
    title: 'משחק של אתלטיקו נסיונל',
    kind: 'evening',
    destination: 'medellin',
    place: "מדג'ין",
    short: 'כרטיס, הסעה, מדריך וכל הבירות לפני המשחק, באחת מאווירות הכדורגל הטובות בדרום אמריקה.',
    intro: 'לחוות את אחת מאווירות הכדורגל הטובות ביותר בדרום אמריקה, באצטדיון של אתלטיקו נסיונל.',
    includes: ['כרטיס למשחק ביציע Oriental Baja', 'הסעה מפארק אל פובלאדו לאצטדיון', 'ואן שמחכה ביציאה מהאצטדיון ומחזיר לפארק אל פובלאדו', 'מדריך מקומי דובר אנגלית', 'כל הבירות, במקום ליד האצטדיון לפני הכניסה'],
    excludes: ['חולצות', 'אוכל'],
    highlights: ['האצטדיון אטנסיו חירארדוט', 'יציע Oriental Baja', 'כל הבירות כלולות'],
    start: 'שעתיים עד שלוש לפני המשחק',
    guide: english,
    bring: ['תעודה מזהה או דרכון', 'חולצה ירוקה או לבנה', 'מזומן בפזו לאוכל ולחולצות'],
    goodToKnow: ['השעה המדויקת של המפגש נשלחת יום לפני המשחק.', 'לא מגיעים עם חולצה של הקבוצה היריבה.'],
    tiers: [{ min: 1, price: 199000, label: 'לאדם' }],
    minPeople: 1,
    addOns: [],
    pickup: 'מפגש בפארק אל פובלאדו',
    bookAheadHours: 48,
    duration: 'ערב',
    tags: ['כולל כרטיס', 'כל הבירות כלולות'],
    images: ['atletico-nacional-stadium-flags', 'atletico-nacional-match-medellin', 'atletico-nacional-fans-medellin'],
    video: { name: 'atletico-nacional-stadium-video', poster: 'atletico-nacional-stadium-flags', title: 'האווירה ביציע במשחק של אתלטיקו נסיונל במדג׳ין – וידאו' },
    faq: [
      { q: 'מתי יש משחקים?', a: 'לפי לוח המשחקים של הליגה. כתבו ליונתן ונבדוק תאריכים פנויים.' },
      { q: 'הכרטיס כלול במחיר?', a: 'כן. המחיר כולל כרטיס ביציע Oriental Baja, הסעה הלוך וחזור, מדריך וכל הבירות לפני המשחק.' },
      { q: 'מה ללבוש ומה להביא?', a: 'חולצה ירוקה או לבנה, תעודה מזהה או דרכון, ומזומן לאוכל. לא מגיעים עם חולצה של הקבוצה היריבה.' },
      ...commonFaq,
    ],
    featured: true,
  },
  {
    slug: 'medellin-viewpoints-tour',
    couples: true,
    title: "סיור מצפים במדג'ין",
    kind: 'evening',
    destination: 'medellin',
    place: "מדג'ין",
    short: 'שני המצפים המרכזיים של מדג׳ין, מהשקיעה ועד שהעיר נדלקת.',
    intro: "ערב מעל מדג'ין: מבקרים בשני המצפים המרכזיים של העיר, רואים את השקיעה ואת האורות נדלקים בכל העמק.",
    includes: ['הסעה הלוך וחזור', 'מדריך מקומי דובר אנגלית', 'כניסה למצפים'],
    excludes: [],
    schedule: [
      { title: 'איסוף מהמלון ב־17:00' },
      { title: 'המצפה הראשון', text: 'שקיעה מעל העיר.' },
      { title: 'המצפה השני', text: 'אורות העיר בלילה.' },
      { title: 'חזרה למלון בסביבות 22:00' },
    ],
    recommended: true,
    highlights: ['שני מצפים מרכזיים', 'שקיעה', 'אורות העיר בלילה'],
    start: '17:00',
    end: 'בסביבות 22:00',
    guide: english,
    ages: 'מתאים לכל הגילאים',
    bring: ['ז׳קט קל (בערב קריר למעלה)', 'מצלמה או טלפון טעון'],
    tiers: [
      { min: 3, price: 149000, label: '3 משתתפים' },
      { min: 4, price: 119000, label: '4 עד 5 משתתפים' },
      { min: 6, price: 109000, label: '6 משתתפים' },
      { min: 7, price: 99000, label: '7 עד 8 משתתפים' },
    ],
    minPeople: 3,
    addOns: [],
    pickup: pickupHotel,
    bookAheadHours: 48,
    duration: 'ערב',
    tags: ['17:00 עד 22:00', 'כולל כניסה', 'שקיעה'],
    images: ['medellin-attractions-viewpoint-night', 'medellin-nightlife-city-lights', 'medellin-tours-viewpoint-evening'],
    faq: [{ q: 'יש מינימום משתתפים?', a: 'כן, מינימום שלושה משתתפים.' }, ...commonFaq],
  },
  {
    slug: 'israeloco-medellin-barrio-tour',
    title: "IsraeLoco: מדג'ין האמיתית, לאמיצים שבינינו",
    kind: 'evening',
    destination: 'medellin',
    place: "מדג'ין",
    short: 'ערב בשכונות הכי פנימיות בהרי מדג׳ין: פאב שכונתי, אוכל רחוב ונוף מהמצפה הכי גבוה בעיר.',
    intro:
      "יש את מדג'ין שכולם רואים, ויש את מדג'ין שרק המקומיים מכירים. בטיול הזה נכנסים עם מדריך צמוד לבאריוס, השכונות הכי פנימיות בהרים שמעל העיר: מוזיקה ברחוב, פאב שכונתי, אוכל של דוכנים, ובסוף הערב כל העיר מתחתיכם מהמצפה הכי גבוה במדג'ין. זה טיול לא לכולם, וזה בדיוק מה שמיוחד בו.",
    includes: ['איסוף מהמלון וחזרה', 'מדריך מקומי צמוד דובר אנגלית', 'כניסה למצפה אל פיקאצו', 'בירה ראשונה בפאב'],
    excludes: ['אוכל בדוכני הרחוב (כל אחד קונה לעצמו)'],
    schedule: [
      { title: 'איסוף מהמלון בסביבות 17:00' },
      { title: 'סיבוב בבאריו', text: 'ברכב וברגל, בשכונות שבהרי מדג׳ין.' },
      { title: 'פאב שכונתי', text: 'שעה עם המקומיים, הבירה הראשונה עלינו.' },
      { title: 'ארוחת ערב בדוכני רחוב', text: 'האוכל שהשכונה באמת אוכלת.' },
      { title: 'מצפה אל פיקאצו (El Picacho)', text: 'המצפה הכי גבוה במדג׳ין, עם נוף על כל העיר ועל בייו.' },
      { title: 'חזרה למלון בסביבות 23:00' },
    ],
    badge: '🔥 למשוגעים בלבד',
    highlights: ['באריוס בהרי מדג׳ין', 'פאב שכונתי', 'אוכל רחוב', 'המצפה הכי גבוה בעיר'],
    start: 'בסביבות 17:00',
    end: 'בסביבות 23:00',
    guide: 'מדריך מקומי צמוד דובר אנגלית',
    ages: 'מבוגרים בלבד, למי שמוכן לשמור על הכללים',
    bring: ['בגדים פשוטים ונוחים', 'מזומן קטן לאוכל ברחוב', 'ז׳קט קל (במצפה קריר)'],
    warning: {
      title: 'לפני שמזמינים: זה לא טיול לכולם',
      text: 'הטיול לוקח אתכם לאזורים שתיירים בדרך כלל לא מגיעים אליהם. כדי שהחוויה תהיה טובה ובטוחה, יש כמה כללים ברורים:',
      rules: [
        'בלי תכשיטים יקרים',
        'נשארים צמודים למדריך לאורך כל הטיול',
        'לא מוציאים טלפון ולא מצלמים ברחוב, רק בנקודות שהמדריך מראה',
        'לבוש פשוט, פרופיל נמוך והתנהגות מכבדת',
      ],
      note: 'בטיול יש סיכון מסוים, וחשוב לקחת את זה בחשבון לפני ההזמנה. מי שמוכן לשמור על הכללים יראה צד של קולומביה שרוב המטיילים לא יראו לעולם.',
    },
    tiers: [
      { min: 3, price: 149000, label: '3 משתתפים' },
      { min: 4, price: 139000, label: '4 משתתפים' },
      { min: 5, price: 129000, label: '5 עד 6 משתתפים' },
      { min: 7, price: 119000, label: '7 עד 8 משתתפים' },
    ],
    minPeople: 3,
    addOns: [],
    pickup: pickupHotel,
    bookAheadHours: 48,
    duration: '5 עד 6 שעות',
    tags: ['17:00 עד 23:00', 'כולל בירה', 'למשוגעים בלבד'],
    images: [
      'israeloco-medellin-barrio-street-party',
      'israeloco-el-picacho-viewpoint-medellin-night',
      'israeloco-barrio-medellin-hills',
      'israeloco-medellin-street-food-arepas',
      'israeloco-barrio-christmas-street-medellin',
      'israeloco-medellin-street-horse-night',
      'israeloco-barrio-street-cooking-fire',
      'israeloco-medellin-neighborhood-bar-night',
      'israeloco-medellin-night-motorbike',
    ],
    video: { name: 'israeloco-medellin-street-party-video', poster: 'israeloco-medellin-barrio-street-party', title: 'מסיבת רחוב בבאריו במדג׳ין – וידאו' },
    faq: [
      { q: 'הטיול בטוח?', a: 'הולכים עם מדריך מקומי שמכיר את השכונות ואת האנשים. יש בטיול סיכון מסוים, ולכן חשוב לשמור על הכללים שלו.' },
      { q: 'אפשר לצלם?', a: 'כן, בנקודות שהמדריך מראה. ברחוב עצמו לא מוציאים טלפון.' },
      ...commonFaq,
    ],
  },
  {
    slug: 'jardin-day-trip',
    couples: true,
    title: 'יום קסום בחרדין',
    kind: 'private',
    destination: 'jardin',
    place: 'חרדין, אנטיוקיה',
    short: 'ג׳יפים, מערה ומפל, ורכיבה על סוסים בשקיעה, באחת העיירות היפות באנטיוקיה.',
    intro:
      'יום באחת העיירות היפות והאותנטיות ליד מדג׳ין. חרדין נמצאת כשעתיים נסיעה מהעיר, מוקפת הרים ירוקים, נחלים ונופים עוצרי נשימה. נוסעים ברכב פרטי, יוצאים לטיול ג׳יפים בטבע עד למערה עם מפל, ואפשר להיכנס למים ולהתרענן. אחר כך יש זמן חופשי בעיירה וארוחת צהריים, ולקראת השקיעה רוכבים על סוסים בין ההרים עם עצירות בנקודות תצפית.',
    includes: [
      'איסוף מהמלון או מהדירה וחזרה ברכב פרטי',
      'נהג דובר אנגלית',
      'טיול ג׳יפים וירידה למערה',
      'רכיבה על סוסים בשקיעה',
    ],
    excludes: ['ארוחת צהריים'],
    tiers: [
      { min: 3, price: 529000, label: '3 משתתפים' },
      { min: 4, price: 409000, label: '4 משתתפים' },
      { min: 5, price: 329000, label: '5 משתתפים' },
      { min: 6, price: 279000, label: '6 משתתפים' },
      { min: 7, price: 249000, label: '7 עד 8 משתתפים' },
    ],
    minPeople: 3,
    addOns: [],
    schedule: [
      { title: 'איסוף מהמלון או מהדירה ב־7:00', text: 'נוסעים לחרדין בין הנופים הירוקים של אנטיוקיה.' },
      { title: 'מגיעים לחרדין בסביבות 9:30' },
      { title: 'טיול ג׳יפים וירידה למערה, מ־10:00 עד 13:30', text: 'טיול בטבע עד למערה עם מפל, נחלים ונופים. אפשר להיכנס למים ולהתרענן.' },
      { title: 'זמן חופשי וארוחת צהריים, מ־13:30 עד 15:00', text: 'מנוחה בעיירה, אוכל מקומי והאווירה השלווה של חרדין.' },
      { title: 'רכיבה על סוסים בשקיעה, מ־15:30 עד 17:30', text: 'רכיבה בין ההרים עם עצירות בכמה נקודות תצפית.' },
      { title: 'יוצאים חזרה למדג׳ין ב־18:30', text: 'מגיעים בסביבות 21:00.' },
    ],
    pickup: 'איסוף מהמלון או מהדירה',
    bookAheadHours: 48,
    duration: 'יום מלא',
    tags: ['רכב פרטי', 'ג׳יפים ומערה', 'סוסים בשקיעה'],
    highlights: ['טיול ג׳יפים', 'מערה עם מפל', 'העיירה חרדין', 'רכיבה על סוסים בשקיעה'],
    start: '7:00',
    end: 'בסביבות 21:00',
    guide: 'נהג דובר אנגלית',
    bring: ['בגד ים ומגבת (נכנסים למים במערה)', 'נעליים שמותר להן להירטב', 'ז׳קט קל', 'מזומן לארוחת הצהריים'],
    images: ['jardin-town-mountain-view', 'jardin-colombia-horse-trail', 'jardin-cueva-del-esplendor', 'jardin-waterfall-horses', 'cueva-del-esplendor-waterfall', 'jardin-mountains', 'jardin-horse-ride-road', 'jardin-jungle-stream'],
    faq: [
      { q: 'מתי יוצאים ומתי חוזרים?', a: 'איסוף ב־7:00 בבוקר, וחוזרים למדג׳ין בסביבות 21:00.' },
      { q: 'האטרקציות כלולות במחיר?', a: 'כן. טיול הג׳יפים, המערה והרכיבה על סוסים כלולים. ארוחת הצהריים משולמת בנפרד.' },
      { q: 'אנחנו יותר משמונה, אפשר?', a: 'כן. דברו איתי ונתאם מחיר לקבוצה.' },
      ...commonFaq,
    ],
    featured: true,
  },
  {
    slug: 'chiva-rumbera',
    title: 'צ׳יבה רומברה',
    kind: 'evening',
    destination: 'medellin',
    place: "מדג'ין",
    short: 'מסיבת אוטובוס קולומביאנית עם מוזיקה ועצירות בנקודות מרכזיות.',
    intro: 'מסיבת אוטובוס קולומביאנית: מוזיקה, עצירות בנקודות מרכזיות ואווירה מקומית.',
    includes: ['כרטיס לצ׳יבה', 'מדריך מקומי דובר אנגלית', 'משקה ראשון'],
    excludes: [],
    highlights: ['אוטובוס מסיבות צבעוני', 'מוזיקה לטינית', 'עצירות בעיר'],
    start: '18:00',
    end: 'לפי המסלול',
    guide: english,
    bring: ['מזומן לשתייה', 'בגדים נוחים לרקוד'],
    tiers: [{ min: 1, price: 99000, label: 'לאדם' }],
    minPeople: 1,
    addOns: [],
    pickup: pickupHotel,
    bookAheadHours: 48,
    duration: 'ערב',
    tags: ['משקה ראשון', 'מדריך'],
    images: ['chiva-rumbera-medellin', 'chiva-rumbera-party-bus'],
    faq: [{ q: 'מתי יוצאים ומתי חוזרים?', a: 'יוצאים ב־18:00. שעת החזרה תלויה במסלול של אותו ערב.' }, ...commonFaq],
  },
  {
    slug: 'caldas-river-farm-day-trip',
    couples: true,
    title: 'פסאו אל ריו: יום כפרי בקלדס',
    kind: 'private',
    destination: 'antioquia',
    place: 'קלדס, אנטיוקיה',
    short: 'יום רגוע מחוץ לעיר: חווה מלאה בחיות, רכיבה על סוסים, ארוחה כפרית ושחייה בנהר צלול.',
    intro:
      "רוצים לראות איך המקומיים של מדג'ין מבלים בסוף השבוע? יוצאים לקלדס, בדרום עמק אבורה, ל\"פסאו אל ריו\": יום בטבע ליד הנהר, בלי לחץ ובלי שעון. חווה עם חיות, רכיבה על סוסים בין הגבעות, ארוחה כפרית, ואת שאר היום מעבירים במים הצלולים של הנהר.",
    includes: ['איסוף מהמלון וחזרה ברכב פרטי', 'נהג', 'מדריך מקומי דובר אנגלית', 'כניסה לחווה'],
    excludes: ['ארוחת צהריים', 'רכיבה על סוסים (המחיר לפי משך הרכיבה)'],
    schedule: [
      { title: 'איסוף מהמלון ב־7:00', text: 'נוסעים לקלדס, בדרום עמק אבורה.' },
      { title: 'חוות לה קלריטה (La Clarita Granja)', text: 'חווה מלאה בחיות, כיף לכל הגילאים.' },
      { title: 'רכיבה על סוסים', text: 'בין הגבעות הירוקות.' },
      { title: 'ארוחת צהריים כפרית' },
      { title: 'צ׳יל בנהר', text: 'את שאר היום מעבירים במים הצלולים, ואפשר להתרחץ.' },
      { title: 'חזרה למדג׳ין לקראת השקיעה' },
    ],
    highlights: ['חווה עם חיות', 'רכיבה על סוסים', 'ארוחה כפרית', 'רחצה בנהר'],
    start: '7:00',
    end: 'לקראת השקיעה',
    guide: english,
    ages: 'מתאים לכל הגילאים',
    bring: ['בגד ים ומגבת', 'נעליים שמותר להן להירטב', 'קרם הגנה', 'מזומן לארוחה ולרכיבה'],
    tiers: [
      { min: 3, price: 229000, label: '3 משתתפים' },
      { min: 4, price: 189000, label: '4 משתתפים' },
      { min: 5, price: 179000, label: '5 עד 6 משתתפים' },
      { min: 7, price: 159000, label: '7 עד 8 משתתפים' },
    ],
    minPeople: 3,
    addOns: [{ id: 'horses', name: 'רכיבה על סוסים' }],
    addOnsNote: 'מחיר הרכיבה לפי משך הזמן, בתיאום מראש.',
    pickup: pickupHotel,
    bookAheadHours: 48,
    duration: 'יום מלא',
    tags: ['חווה עם חיות', 'רכיבה על סוסים', 'רחצה בנהר'],
    images: ['caldas-river-day-trip-medellin', 'farm-day-trip-medellin-caldas', 'horse-riding-caldas-antioquia', 'farm-animals-medellin-family-trip', 'caldas-antioquia-river-swim', 'caldas-river-waterfall-nature', 'river-near-medellin-nature-trip'],
    faq: [
      { q: 'מתאים לילדים?', a: 'כן. החווה, הסוסים והנהר מתאימים לכל הגילאים.' },
      { q: 'הרכיבה על סוסים כלולה?', a: 'לא. המחיר נקבע לפי משך הרכיבה, ואפשר לסגור אותו מראש.' },
      ...commonFaq,
    ],
    featured: true,
  },
  {
    slug: 'green-west-medellin-day-trip',
    title: "ירוק בעיניים: מערב מדג'ין",
    badge: 'חדש!',
    kind: 'private',
    destination: 'medellin',
    place: "מערב מדג'ין",
    short: 'יום בהרים הירוקים שמעל העיר: כפר מקומי, ארוחה עם נוף ומצפה הרים.',
    intro:
      "40 דקות מהעיר ואתם כבר בהרים הירוקים של מערב מדג'ין. מבקרים בכפר המקומי סן אנטוניו דה פראדו, אוכלים במסעדה עם נוף פתוח, ומסיימים במצפה מעל הרכסים.",
    includes: ['איסוף מהמלון וחזרה ברכב פרטי', 'מדריך מקומי דובר אנגלית'],
    excludes: ['ארוחת צהריים'],
    schedule: [
      { title: 'איסוף מהמלון ב־8:00', text: "נוסעים כ־40 דקות להרים שבמערב מדג'ין." },
      { title: 'סן אנטוניו דה פראדו', text: 'שעה בכפר מקומי, רחוק מהמסלול התיירותי.' },
      { title: 'מסעדה עם נוף', text: 'שעה של ארוחה מול ההרים.' },
      { title: 'מצפה הרים', text: '40 דקות של נוף פתוח על הרכסים הירוקים.' },
      { title: 'חזרה למלון בסביבות 19:00' },
    ],
    highlights: ['כפר מקומי בהרים', 'ארוחה עם נוף', 'מצפה הרים', 'טבע ירוק 40 דקות מהעיר'],
    start: '8:00',
    end: 'בסביבות 19:00',
    guide: english,
    ages: 'מתאים לכל הגילאים',
    bring: ['ז׳קט קל (בהרים קריר יותר)', 'מזומן לארוחה', 'מצלמה או טלפון טעון'],
    goodToKnow: ['מצפה ההרים פתוח רק בשבת, ראשון וחגים, לכן מומלץ להזמין לסוף השבוע. אפשר להזמין גם באמצע השבוע, אבל בלי המצפה.'],
    tiers: [
      { min: 3, price: 159000, label: '3 משתתפים' },
      { min: 4, price: 139000, label: '4 עד 6 משתתפים' },
      { min: 7, price: 129000, label: '7 עד 8 משתתפים' },
    ],
    minPeople: 3,
    addOns: [],
    pickup: pickupHotel,
    bookAheadHours: 48,
    duration: 'יום מלא',
    tags: ['8:00 עד 19:00', 'טבע והרים', 'מצפה'],
    images: [
      'west-medellin-mountains-green-valley',
      'san-antonio-de-prado-green-hills',
      'west-medellin-viewpoint-coffee-colombian-flag',
      'west-medellin-restaurant-lunch-mountain-view',
      'west-medellin-mirador-restaurant-terrace',
      'west-medellin-mountain-viewpoint-clouds',
    ],
    video: { name: 'west-medellin-mountain-viewpoint-video', poster: 'west-medellin-mountains-green-valley', title: "הנוף מהמצפה במערב מדג'ין – וידאו" },
    faq: [
      { q: 'אפשר לעשות את הטיול באמצע השבוע?', a: 'כן, אבל מצפה ההרים פתוח רק בשבת, ראשון וחגים, ולכן באמצע השבוע מדלגים עליו.' },
      { q: 'הארוחה כלולה?', a: 'לא. כל אחד מזמין ומשלם במסעדה לפי מה שבא לו.' },
      ...commonFaq,
    ],
  },
  {
    slug: 'amazon-jungle-leticia-4-days',
    title: 'אמזונס קולומביה – טיול מודרך בג׳ונגל',
    kind: 'group',
    destination: 'amazonas',
    place: 'לטיסיה, אמזונס',
    short: '4 ימים ו־3 לילות בלודג׳ על נהר ג׳אווארי: הליכות ביער הגשם, שיט באגמים, קופים ושקיעות על המים.',
    intro:
      'טסים ללטיסיה, בקצה הדרומי של קולומביה, ומשם שטים כשעתיים על נהר ג׳אווארי, בין פרו לברזיל, עד ללודג׳ מול אגם בלב הג׳ונגל. 4 ימים של הליכות ביער גשם עתיק, שיט באגמים לחפש קופים, עצלנים וציפורים, ושקיעות על המים.',
    includes: [
      'קבלה בשדה התעופה בלטיסיה',
      'הסעות ושיט בנהר הלוך וחזור',
      '3 לילות בחדר פרטי בלודג׳ מול האגם',
      'כל הארוחות: בוקר, צהריים וערב, ומים',
      'מגפיים, מעיל גשם, ערסלים, כילות, שמיכות ומגבות',
      'מדריכים מקומיים דוברי אנגלית וכל הפעילויות',
      'סיוע רפואי במקום',
    ],
    excludes: ['טיסה ללטיסיה וחזרה', 'מס תיירות בכניסה ללטיסיה', 'שתייה אלכוהולית וטיפים'],
    schedule: [
      { title: 'יום 1: נחיתה בלטיסיה ושיט ללודג׳', text: 'מקבלים אתכם בשדה התעופה, ושטים כשעתיים על נהר ג׳אווארי עד ללודג׳ מול האגם.' },
      { title: 'יום 2: הליכה ביער הגשם', text: 'הליכת חקר בג׳ונגל עם מדריך מקומי, והכרות עם צמחי המרפא של הקהילות הילידיות.' },
      { title: 'יום 3: אגמים ופלגים', text: 'שיט לחפש קופים, עצלנים, דובי נמלים, ציפורים ושושן המים הענק. דייג מסורתי ושקיעה על המים.' },
      { title: 'יום 4: חזרה ללטיסיה', text: 'שיט חזרה לשדה התעופה.' },
    ],
    highlights: ['יער גשם עתיק', 'שיט באגמים ובנהר ג׳אווארי', 'קופים, עצלנים וציפורים', '3 לילות בלודג׳ מול אגם'],
    guide: 'מדריכים מקומיים דוברי אנגלית',
    bring: ['דרכון', 'כרטיס חיסון לקדחת צהובה', 'דוחה יתושים וקרם הגנה', 'בגדים ארוכים וקלים', 'פנס ראש', 'מזומן בפסו'],
    goodToKnow: [
      'המחיר תלוי בעונה ובמספר המשתתפים. אחרי ההזמנה אני חוזר אליכם עם המחיר הסופי.',
      'עונת המים הגבוהים (דצמבר עד יוני): יותר שיט ביער המוצף. עונת המים הנמוכים (יולי עד נובמבר): חופי נהר ויותר הליכות. הטיול מתאים לכל השנה.',
      'סדר הפעילויות משתנה לפי מזג האוויר וגובה המים.',
    ],
    tiers: [{ min: 1, price: 2500000, label: 'לאדם' }],
    priceTo: 3500000,
    cancel: 'בתיאום מראש',
    minPeople: 1,
    addOns: [],
    pickup: 'שדה התעופה בלטיסיה',
    bookAheadHours: 72,
    duration: '4 ימים, 3 לילות',
    tags: ['4 ימים / 3 לילות', 'לינה וארוחות', 'ג׳ונגל ונהר'],
    images: [
      'amazon-river-sunset-boat-leticia',
      'amazon-jungle-boardwalk-lake',
      'amazon-canoe-sunset-javari-river',
      'amazon-squirrel-monkey-leticia',
      'amazon-kayak-jungle-river',
      'amazon-jungle-night-walk-spider',
    ],
    faq: [
      { q: 'הטיסה כלולה?', a: 'לא. טסים ללטיסיה בעצמכם, ומשדה התעופה אני דואג לכל השאר. אשמח לעזור לכם לבחור טיסה.' },
      { q: 'למה המחיר הוא טווח?', a: 'המחיר לאדם תלוי בעונה ובמספר המשתתפים. אחרי ההזמנה אשלח לכם את המחיר הסופי.' },
      { q: 'אפשר לעשות את הטיול באופן פרטי?', a: 'כן. אפשר להצטרף לקבוצה או לצאת בטיול פרטי. כתבו לי בוואטסאפ.' },
      { q: 'צריך חיסון?', a: 'מומלץ להתחסן נגד קדחת צהובה לפחות 10 ימים לפני הטיסה, ולהביא את כרטיס החיסון.' },
      { q: 'המחיר הוא לאדם?', a: 'כן. המחירים לאדם, בפסו קולומביאני (COP).' },
    ],
  },
  // Santa Marta boat tours to Tayrona park. Source: partner catalog (Nov 2026), prices +10% per Jonathan.
  {
    slug: 'tayrona-cabo-san-juan',
    couples: true,
    title: 'טאירונה – קאבו סן חואן',
    kind: 'group',
    destination: 'santa-marta',
    place: 'פארק טאירונה, סנטה מרתה',
    short: 'שייט בסירה מהירה לחוף המפורסם ביותר בטאירונה, שבילים בג׳ונגל ותצפיות.',
    intro:
      'יום בחוף הכי מפורסם בפארק טאירונה. נפגשים במפרץ של סנטה מרתה, הסירה יוצאת ב־9:30 ומגיעה אחרי כשעה ישירות לקאבו סן חואן. משם אפשר ללכת בשבילים לחופים נוספים, ליהנות מהטבע ומתצפיות מדהימות. חוזרים ב־15:30 למפרץ סנטה מרתה.',
    includes: ['שייט בסירה הלוך וחזור', 'ביטוח נסיעות', 'ביטוח פארק טאירונה'],
    excludes: ['ארוחות ושתייה'],
    tiers: [{ min: 1, price: 239000, label: 'לאדם' }],
    minPeople: 1,
    addOns: [],
    pickup: 'נקודת מפגש: מפרץ סנטה מרתה',
    start: '9:30',
    end: '15:30',
    bring: tayronaBring,
    bookAheadHours: 24,
    duration: 'יום מלא',
    tags: ['שייט בסירה', 'יציאה ב־9:30', 'שבילים ותצפיות'],
    images: ['cabo-san-juan-tayrona', 'cabo-san-juan-aerial', 'tayrona-national-park-coast', 'cabo-san-juan-beach'],
    faq: [
      { q: 'אפשר לנסוע רק בכיוון אחד?', a: 'כן. הלוך בלבד: 159,000 COP לאדם. חזור בלבד: 119,000 COP לאדם.' },
      { q: 'מאיפה יוצאים?', a: 'ממפרץ סנטה מרתה. הסירה יוצאת ב־9:30 וחוזרת ב־15:30.' },
      { q: 'אפשר להזמין סירה פרטית?', a: 'כן. יש סירות פרטיות ל־16 עד 38 איש, ואתם בוחרים את החופים. המחיר בתיאום מולנו.' },
      ...commonFaq,
    ],
    featured: true,
  },
  {
    slug: 'super-tayrona',
    title: 'סופר טאירונה – באיה סינטו ופלאיה קריסטל',
    kind: 'group',
    destination: 'santa-marta',
    place: 'פארק טאירונה, סנטה מרתה',
    short: 'שני חופים אקזוטיים ביום אחד: באיה סינטו ופלאיה קריסטל, כולל מסכת שנורקל.',
    intro:
      'שני החופים הכי אקזוטיים בטאירונה ביום אחד. הסירה יוצאת ב־9:30 ממפרץ סנטה מרתה לבאיה סינטו, וב־12:30 ממשיכים לפלאיה קריסטל עם המים הצלולים. חוזרים לסנטה מרתה ב־15:30.',
    includes: ['שייט בסירה הלוך וחזור', 'מסכת שנורקל', 'ביטוח נסיעות', 'ביטוח פארק טאירונה'],
    excludes: ['ארוחות ושתייה'],
    tiers: [{ min: 1, price: 199000, label: 'לאדם' }],
    minPeople: 1,
    addOns: [],
    pickup: 'נקודת מפגש: מפרץ סנטה מרתה',
    start: '9:30',
    end: '15:30',
    bring: tayronaBring,
    bookAheadHours: 24,
    duration: 'יום מלא',
    tags: ['2 חופים', 'כולל שנורקל', 'יציאה ב־9:30'],
    images: ['super-tayrona-beach', 'tayrona-beach-sand', 'playa-cristal-boat', 'bahia-cinto-beach'],
    faq: [
      { q: 'מאיפה יוצאים?', a: 'ממפרץ סנטה מרתה. הסירה יוצאת ב־9:30 וחוזרת ב־15:30.' },
      { q: 'אפשר להזמין סירה פרטית?', a: 'כן. יש סירות פרטיות ל־16 עד 38 איש, ואתם בוחרים את החופים. המחיר בתיאום מולנו.' },
      ...commonFaq,
    ],
    featured: true,
  },
  {
    slug: 'tayrona-bahia-cinto',
    couples: true,
    title: 'טאירונה – באיה סינטו',
    kind: 'group',
    destination: 'santa-marta',
    place: 'פארק טאירונה, סנטה מרתה',
    short: 'אחד החופים הכי בתוליים בטאירונה: שקט, צמחייה ומים צלולים.',
    intro:
      'באיה סינטו היא אחד החופים הכי בתוליים בפארק טאירונה, עם שקט, צמחייה עשירה וחוף יפהפה. נפגשים במפרץ סנטה מרתה, הסירה יוצאת ב־9:30, ואחרי כ־40 דקות של נופים מגיעים ישירות לחוף. חוזרים ב־16:00.',
    includes: ['שייט בסירה הלוך וחזור', 'ביטוח נסיעות'],
    excludes: ['ארוחות ושתייה'],
    tiers: [{ min: 1, price: 189000, label: 'לאדם' }],
    minPeople: 1,
    addOns: [],
    pickup: 'נקודת מפגש: מפרץ סנטה מרתה',
    start: '9:30',
    end: '16:00',
    bring: tayronaBring,
    bookAheadHours: 24,
    duration: 'יום מלא',
    tags: ['שייט בסירה', 'יציאה ב־9:30', 'חוף שקט'],
    images: ['bahia-cinto-tayrona', 'bahia-cinto-beach', 'santa-marta-boat-tour'],
    faq: [
      { q: 'אפשר לנסוע רק בכיוון אחד?', a: 'כן. כיוון אחד (הלוך או חזור): 119,000 COP לאדם.' },
      { q: 'אפשר להזמין סירה פרטית?', a: 'כן. יש סירות פרטיות ל־16 עד 38 איש, ואתם בוחרים את החופים. המחיר בתיאום מולנו.' },
      ...commonFaq,
    ],
  },
  {
    slug: 'tayrona-playa-cristal',
    couples: true,
    title: 'טאירונה – פלאיה קריסטל',
    kind: 'group',
    destination: 'santa-marta',
    place: 'פארק טאירונה, סנטה מרתה',
    short: 'החוף הכי צלול בטאירונה: חול זהוב, מים שקופים ושנורקל בין האלמוגים.',
    intro:
      'הפינה הכי צלולה בפארק טאירונה. חול זהוב, מים שקופים, ושנורקל בין האלמוגים ומגוון ענק של חיים ימיים. נפגשים במפרץ סנטה מרתה, הסירה יוצאת ב־9:30 ומגיעה אחרי כ־30 דקות. חוזרים ב־15:30 לטגנגה או למרינה של סנטה מרתה.',
    includes: ['שייט בסירה הלוך וחזור', 'ביטוח נסיעות', 'ביטוח פארק טאירונה'],
    excludes: ['ארוחות ושתייה'],
    tiers: [{ min: 1, price: 159000, label: 'לאדם' }],
    minPeople: 1,
    addOns: [],
    pickup: 'נקודת מפגש: מפרץ סנטה מרתה',
    start: '9:30',
    end: '15:30',
    bring: tayronaBring,
    bookAheadHours: 24,
    duration: 'יום מלא',
    tags: ['שייט בסירה', 'שנורקל', 'יציאה ב־9:30'],
    images: ['playa-cristal-tayrona', 'playa-cristal-boat', 'tayrona-speedboat-santa-marta'],
    faq: [
      { q: 'אפשר לנסוע רק בכיוון אחד?', a: 'כן. כיוון אחד (הלוך או חזור): 119,000 COP לאדם.' },
      { q: 'לאן חוזרים?', a: 'לטגנגה או למרינה של סנטה מרתה, ב־15:30.' },
      { q: 'אפשר להזמין סירה פרטית?', a: 'כן. יש סירות פרטיות ל־16 עד 38 איש, ואתם בוחרים את החופים. המחיר בתיאום מולנו.' },
      ...commonFaq,
    ],
  },
  {
    slug: 'tayrona-bahia-concha',
    title: 'טאירונה – באיה קונצ׳ה',
    kind: 'group',
    destination: 'santa-marta',
    place: 'פארק טאירונה, סנטה מרתה',
    short: 'החוף הכי קרוב בטאירונה: ים טורקיז, חול זהוב ושביל לתצפית.',
    intro:
      'החוף הכי קרוב בפארק טאירונה, גן עדן טרופי עם ים בצבע טורקיז וחול זהוב, ושבילים שמובילים לתצפית יפהפייה. נפגשים במפרץ סנטה מרתה, הסירה יוצאת ב־9:30 ומגיעה אחרי כ־20 דקות. חוזרים ב־16:00.',
    includes: ['שייט בסירה הלוך וחזור', 'ביטוח נסיעות', 'ביטוח פארק טאירונה'],
    excludes: ['ארוחות ושתייה'],
    tiers: [{ min: 1, price: 139000, label: 'לאדם' }],
    minPeople: 1,
    addOns: [],
    pickup: 'נקודת מפגש: מפרץ סנטה מרתה',
    start: '9:30',
    end: '16:00',
    bring: tayronaBring,
    bookAheadHours: 24,
    duration: 'יום מלא',
    tags: ['20 דקות שייט', 'יציאה ב־9:30', 'תצפית'],
    images: ['bahia-concha-santa-marta', 'bahia-concha-beach-boats', 'santa-marta-boat-to-tayrona'],
    faq: [
      { q: 'אפשר להזמין סירה פרטית?', a: 'כן. יש סירות פרטיות ל־16 עד 38 איש, ואתם בוחרים את החופים. המחיר בתיאום מולנו.' },
      ...commonFaq,
    ],
  },
];

// Recommended tours first, then the rest in catalog order.
// Order: tours with a badge (e.g. "למשוגעים בלבד") first, then "מומלץ", then the rest.
const rank = (t: Tour) => (t.badge ? 2 : t.recommended ? 1 : 0);
export const tours: Tour[] = [...allTours].sort((a, b) => rank(b) - rank(a));

export const fromPrice = (t: Tour) => Math.min(...t.tiers.map((x) => x.price));
export const hasTiers = (t: Tour) => t.tiers.length > 1;
export const getTour = (slug: string) => tours.find((t) => t.slug === slug);
