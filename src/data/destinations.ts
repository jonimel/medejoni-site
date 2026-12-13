export interface Destination {
  slug: string;
  name: string;
  latin: string;
  image: string;
  hero: string;
  /** Which part of the hero photo stays visible when it is cropped (CSS object-position), e.g. 'center 80%' to show the bottom. */
  heroPos?: string;
  intro: string;
  /** Destinations without tours yet show as "בקרוב" and get no page. */
  comingSoon?: boolean;
  /** For destinations without a page yet: where the card links, and its caption. */
  link?: string;
  linkLabel?: string;
  color?: string;
  bestTime?: string;
  highlights?: { title: string; text: string }[];
  gallery?: string[];
}

export const destinations: Destination[] = [
  {
    slug: 'medellin',
    name: "מדג'ין",
    latin: 'Medellín',
    image: 'medellin-for-travelers-aburra-valley',
    hero: 'medellin-city-view-aburra-valley',
    heroPos: 'center 80%',
    gallery: ['medellin-christmas-lights-river-alumbrados', 'medellin-city-view-from-viewpoint-day', 'medellin-christmas-lights-street-trees', 'comuna-13-medellin-view', 'medellin-attractions-viewpoint-night', 'finca-mirador-el-sol-heart-medellin-night'],
    intro: "עיר האביב הנצחי: שכונות צבעוניות, תצפיות מטורפות, כדורגל וחיי לילה. מכאן יוצאים לטיולי היום באנטיוקיה.",
    bestTime: 'מזג האוויר נעים כל השנה, בערך 22–28 מעלות. דצמבר–מרץ ויולי–אוגוסט יבשים יותר.',
    highlights: [
      { title: 'קומונה 13', text: 'גרפיטי, היפ־הופ והמדרגות הנעות. יש לנו סיור מודרך.' },
      { title: 'תצפיות על העמק', text: 'העיר יושבת בעמק בין הרים, ומהתצפיות בגבעות רואים אותה נדלקת בערב.' },
      { title: 'אל פובלדו ולאורס', text: 'השכונות של בתי הקפה, המסעדות והברים. מכאן יוצאים לרוב הבילויים בערב.' },
      { title: 'כדורגל', text: 'משחק של אתלטיקו נסיונל באצטדיון אטנסיו חירארדו, עם שירים ותופים לאורך כל המשחק.' },
    ],
  },
  {
    slug: 'guatape',
    name: 'גואטפה',
    latin: 'Guatapé',
    image: 'guatape-day-trip-umbrella-street',
    hero: 'guatape-colombia-el-penol',
    intro: 'סלע אל פניול, האגם הענק והכפר הצבעוני. כשעתיים נסיעה ממדג׳ין, ואחד הטיולים הכי מבוקשים בקולומביה.',
    bestTime: 'כל השנה. מומלץ לצאת מוקדם בבוקר כדי להקדים את העומס בסלע.',
    highlights: [
      { title: 'סלע אל פניול', text: 'סלע ענק שמתנשא מעל האגם. עולים כ־700 מדרגות לתצפית על כל האזור.' },
      { title: 'הכפר הצבעוני', text: 'בתים בצבעים עזים עם תבליטים צבעוניים על החזיתות, כיכר מרכזית ומזח על האגם.' },
      { title: 'שייט באגם', text: 'שטים בין איים ירוקים, וילות ושרידי העיירה הישנה שהוצפה כשנבנה הסכר.' },
    ],
  },
  {
    slug: 'jardin',
    name: 'חרדין',
    latin: 'Jardín',
    image: 'jardin-mountains',
    hero: 'jardin-antioquia-colombia',
    intro: 'כפר קולוניאלי קסום בדרום אנטיוקיה, מוקף הרים, מפלים ומטעי קפה.',
    bestTime: 'כל השנה. בעונת הגשמים (אפריל–מאי, אוקטובר–נובמבר) כדאי להצטייד במעיל.',
  },
  {
    slug: 'antioquia',
    name: 'כפרי אנטיוקיה',
    latin: 'Antioquia',
    image: 'antioquia-countryside-colombia',
    hero: 'paragliding-medellin',
    intro: 'טבע, נופים, חוות ואטרקציות אדרנלין, במרחק נסיעה קצרה מהעיר.',
  },
  {
    slug: 'salento',
    name: 'סלנטו ואזור הקפה',
    latin: 'Salento',
    image: 'salento-colombia-wax-palm',
    hero: 'coffee-valley-colombia-cocora',
    intro: 'הרים ירוקים, חוות קפה, עמק קוקורה עם דקלי השעווה הגבוהים בעולם, ומעיינות חמים מתחת למפל.',
    bestTime: 'נעים כל השנה, בערך 15–25 מעלות. יורד גשם כמעט כל יום אחר הצהריים, אז כדאי לצאת מוקדם ולהביא מעיל קל.',
    highlights: [
      { title: 'עמק קוקורה', text: 'עמק ירוק עם דקלי השעווה, העץ הלאומי של קולומביה, שמגיעים לגובה של עשרות מטרים.' },
      { title: 'סלנטו', text: 'כפר הררי צבעוני, עם רחוב ראשי מלא חנויות קטנות ומצפה מעל העמק.' },
      { title: 'פילנדיה', text: 'כפר קטן ושקט יותר מסלנטו, עם בתים צבעוניים ונוף רחב על אזור הקפה.' },
      { title: 'חוות קפה', text: 'רואים איך הקפה הקולומביאני נולד, מהשיח ועד הכוס, וטועמים במקום.' },
      { title: 'טרמלס סנטה רוסה', text: 'בריכות מים חמים מהר הגעש, בתוך עמק ירוק ליד מפל גבוה.' },
    ],
    gallery: ['cocora-valley-wax-palms-trail', 'santa-rosa-de-cabal-hot-springs-waterfall', 'cocora-valley-horse-riding', 'coffee-tasting-cups-salento-valley-view', 'termales-santa-rosa-hot-spring-pool'],
  },
  {
    slug: 'cartagena',
    name: 'קרטחנה',
    latin: 'Cartagena',
    image: 'cartagena-old-city-street',
    hero: 'cartagena-colombia',
    intro: 'העיר העתיקה המוקפת חומה, רחובות קולוניאליים צבעוניים, מבצרים, חופים ואיים בקריביים.',
    bestTime: 'חם ולח כל השנה, בערך 28–32 מעלות. דצמבר–אפריל הם החודשים היבשים והפופולריים ביותר.',
    highlights: [
      { title: 'העיר העתיקה', text: 'רובע קולוניאלי מוקף חומה, עם בתים צבעוניים, מרפסות פרחים וכיכרות. אתר מורשת עולמית של אונסק״ו.' },
      { title: 'מבצר סן פליפה', text: 'המבצר הספרדי הגדול על הגבעה מעל העיר, שנבנה כדי להגן עליה מפני פיראטים.' },
      { title: 'חטסמני', text: 'שכונה תוססת ליד העיר העתיקה, עם ציורי קיר, ברים ומוזיקה ברחוב בערבים.' },
      { title: 'איי הרוסריו', text: 'איים קטנים מול החוף עם מים צלולים ואלמוגים. יוצאים אליהם בסירה ליום.' },
    ],
    gallery: ['cartagena-palenquera-fruit', 'cartagena-skyline-flag', 'cartagena-attractions-fort', 'cartagena-old-city-street', 'cartagena-colombia'],
  },
  {
    slug: 'santa-marta',
    name: 'סנטה מרתה',
    latin: 'Santa Marta',
    image: 'tayrona-park-cabo-san-juan',
    hero: 'tayrona-park-cabo-san-juan',
    intro: 'הקריביים הפראיים: פארק טאירונה, חופים בתוך הג׳ונגל, מפרצים ושייט בסירות מהירות.',
    bestTime: 'חם כל השנה. דצמבר–אפריל יבשים יותר. שימו לב: פארק טאירונה נסגר לכמה שבועות בשנה לשיקום.',
    highlights: [
      { title: 'פארק טאירונה', text: 'פארק לאומי שבו הג׳ונגל יורד עד הים, עם מפרצים וחופים שמגיעים אליהם בסירה או ברגל.' },
      { title: 'קאבו סן חואן', text: 'החוף המפורסם בפארק, עם הבקתה על הסלע בין שני מפרצים.' },
      { title: 'טגנגה', text: 'כפר דייגים קטן ליד סנטה מרתה, נקודת יציאה פופולרית לסירות ולצלילה.' },
      { title: 'שייט בסירה', text: 'הדרך המהירה לחופי טאירונה: מגיעים ישר לחוף, בלי שעות הליכה בג׳ונגל.' },
      { title: 'מינקה', text: 'כפר בהרי הסיירה נבדה, כחצי שעה מסנטה מרתה: מפלים, חוות קפה וקקאו, ציפורים ונוף עד הים.' },
    ],
    gallery: ['tayrona-park-beach-rocks', 'santa-marta-speedboat', 'santa-marta-colombia-taganga', 'tayrona-park-cabo-san-juan'],
  },
  {
    slug: 'amazonas',
    name: 'אמזונס',
    latin: 'Amazonas',
    image: 'amazon-river-sunset-boat-leticia',
    hero: 'amazon-canoe-sunset-javari-river',
    intro: 'יער הגשם הגדול בעולם: נהרות, אגמים, קופים ועצלנים, ולילות בלודג׳ בלב הג׳ונגל ליד לטיסיה.',
    bestTime: 'חם ולח כל השנה. דצמבר–יוני: מים גבוהים ושיט ביער המוצף. יולי–נובמבר: מים נמוכים, חופי נהר ויותר הליכות.',
    highlights: [
      { title: 'לטיסיה', text: 'העיר בקצה הדרומי של קולומביה, על המשולש של קולומביה, פרו וברזיל. מגיעים אליה בטיסה.' },
      { title: 'נהר ג׳אווארי', text: 'נהר באמזונס על הגבול בין פרו לברזיל, שטים בו כשעתיים מלטיסיה ללב הג׳ונגל.' },
      { title: 'חיות בר', text: 'קופים, עצלנים, דובי נמלים וציפורים צבעוניות, בבית הטבעי שלהם.' },
      { title: 'ויקטוריה רג׳יה', text: 'שושן המים הענק של האמזונס, עם עלים שמגיעים לרוחב של יותר ממטר.' },
    ],
    gallery: ['amazon-jungle-boardwalk-lake', 'amazon-squirrel-monkey-leticia', 'amazon-kayak-jungle-river', 'amazon-river-sunset-boat-leticia'],
  },
];

export const getDestination = (slug: string) => destinations.find((d) => d.slug === slug);
