// Blog / guide articles. Body sections are placeholders until Jonathan writes the content.

export interface Guide {
  slug: string;
  title: string;
  sub: string;
  image: string;
  description: string;
  tag: string;
  /** Title for the browser tab / Google, when it differs from the on-page title. */
  seoTitle?: string;
  /** Full article body lives in src/articles/<slug>.md instead of sections. */
  markdown?: boolean;
  /** Tours this guide talks about (shown as cards at the end, and links the guide from those tours/destinations). */
  tours?: string[];
  /** Questions shown at the end of the article and sent to Google as FAQPage. */
  faq?: { q: string; a: string }[];
  sections: { id: string; title: string; paragraphs: string[]; image?: string; tip?: string; tours?: string[] }[];
}

export const guides: Guide[] = [
  {
    slug: 'colombia-two-week-itinerary',
    title: 'מסלול טיול בקולומביה לשבועיים: ערים, קפה וחופים בלי לרוץ בין יעדים',
    seoTitle: 'מסלול טיול בקולומביה לשבועיים: ערים, קפה וחופים',
    sub: "מדג׳ין, גואטפה, אזור הקפה והקריביים",
    image: 'guatape-colorful-streets',
    tag: 'מסלולים',
    description: 'בונים מסלול לקולומביה? גלו איך לשלב מדג׳ין, גואטפה, אזור הקפה והקריביים בשבועיים, ומה כדאי לדעת על החוויות שמקבלות תשומת לב.',
    markdown: true,
    tours: ['guatape-group', 'comuna-13-tour', 'amazon-jungle-leticia-4-days'],
    sections: [],
  },
  {
    slug: 'colombia-weather-best-time',
    title: 'מזג אוויר בקולומביה: מתי כדאי לטוס ואיך בוחרים מסלול לפי העונה?',
    seoTitle: 'מזג אוויר בקולומביה: מתי לטוס ולאיזה אזור?',
    sub: 'עונות הגשם, חודש אחרי חודש, לפי אזור',
    image: 'salento-colombia-wax-palm',
    tag: 'תכנון',
    description: 'מתי כדאי לטוס לקולומביה? מדריך לעונות הגשם, למדג׳ין, לבוגוטה ולחופים, עם חלוקה לחודשים וטיפים לבניית מסלול שמתאים לעונה.',
    markdown: true,
    tours: ['amazon-jungle-leticia-4-days'],
    sections: [],
  },
  {
    slug: 'colombia-money-budget',
    title: 'כסף בקולומביה: איך משלמים וכמה כסף צריך לטיול?',
    seoTitle: 'כסף בקולומביה: מטבע, אשראי ותכנון תקציב לטיול',
    sub: 'פזו, אשראי, כספומטים ובניית תקציב',
    image: 'cartagena-old-city-street',
    tag: 'תכנון',
    description: 'מתכננים טיול בקולומביה? הכירו את הפזו, בדקו איך להחליף ולמשוך כסף, והבינו אילו הוצאות לכלול בתקציב כדי להגיע מוכנים.',
    markdown: true,
    sections: [],
  },
  {
    slug: 'guatape-group-or-private',
    title: 'טיול לגואטפה: קבוצתי או פרטי, ומה לא לפספס',
    seoTitle: "טיול לגואטפה ממדג'ין: איך מגיעים ומה עושים",
    sub: 'מה ההבדל, כמה זה עולה ומה כדאי לכם',
    image: 'day-trips-from-medellin-guatape-lake',
    tag: 'מדריך יעד',
    description: "טיול לגואטפה (גוואטפה) ממדג'ין: איך מגיעים, טיול קבוצתי או פרטי, העלייה לסלע אל פניול, הכפר הצבעוני והאטרקציות על האגם.",
    markdown: true,
    tours: ['guatape-group', 'guatape-private'],
    sections: [],
  },
  {
    slug: 'things-to-do-in-medellin',
    title: "מה עושים במדג'ין: המדריך המלא",
    seoTitle: "מה עושים במדג'ין: אטרקציות, שכונות וטיפים",
    sub: 'שכונות, תצפיות, כדורגל וחיי לילה',
    image: 'medellin-tours-viewpoint-evening',
    tag: 'מדריך עיר',
    description: "מה עושים במדג'ין? קומונה 13, אל פובלדו ולאורלס, סיור אסקובר, תצפיות, משחק של נסיונל וחיי לילה, עם טיפים מקומיים.",
    markdown: true,
    tours: ['comuna-13-tour', 'pablo-escobar-tour', 'medellin-viewpoints-tour', 'israeloco-medellin-barrio-tour', 'atletico-nacional-match', 'chiva-rumbera'],
    sections: [],
  },
  {
    slug: 'nature-near-medellin',
    title: "מפלים, מערות וטבע ליד מדג'ין",
    sub: 'הטבע הכי יפה במרחק נסיעה מהעיר',
    image: 'jardin-cave-waterfall',
    tag: 'טבע',
    description: "טבע ליד מדג'ין: חרדין עם מערה ומפל, רכיבה על סוסים, כפרי אנטיוקיה, מצנח רחיפה וגואטפה. איך בוחרים את טיול היום שמתאים לכם.",
    markdown: true,
    tours: ['jardin-day-trip', 'green-west-medellin-day-trip', 'colombian-for-a-day', 'guatape-private'],
    sections: [],
  },
  {
    slug: 'colombia-safety-israelis',
    title: 'האם בטוח לטייל בקולומביה? המדריך לישראלים',
    seoTitle: 'האם בטוח בקולומביה? טיפים לישראלים',
    sub: 'מה באמת צריך לדעת לפני שנוסעים',
    image: 'medellin-colombia',
    tag: 'תכנון',
    description: "האם בטוח לטייל בקולומביה? מה לבדוק לפני הטיסה, הכלל no dar papaya, מוניות, בילויים בלילה ואיפה לישון.",
    markdown: true,
    sections: [],
  },
  {
    slug: 'medellin-airport-transfer',
    title: "משדה התעופה למדג'ין: הסעה, מונית או אוטובוס?",
    seoTitle: "משדה התעופה ריונגרו למדג'ין: הסעה או מונית",
    sub: 'שדה התעופה חוסה מריה קורדובה (MDE) בריונגרו',
    image: 'medellin-airport-transfer-van',
    tag: 'תכנון',
    description: "איך מגיעים משדה התעופה של מדג'ין (MDE, ריונגרו) למלון: הסעה פרטית, מונית מהעמדה הרשמית, אוטובוס או אפליקציה, וטיפים לנחיתה.",
    markdown: true,
    sections: [],
  },
  {
    slug: 'where-to-stay-medellin',
    title: "איפה לישון במדג'ין: אל פובלדו, לאורלס או אנביגאדו?",
    seoTitle: "איפה לישון במדג'ין: פובלדו או לאורלס?",
    sub: 'השכונות הכי טובות לפי סוג המטייל',
    image: 'medellin-nightlife-city-lights',
    tag: 'מדריך עיר',
    description: "איפה לישון במדג'ין? השוואה בין אל פובלדו, לאורלס ואנביגאדו: למי מתאימה כל שכונה, רעש, מחירים וטיפים להזמנת מלון.",
    markdown: true,
    sections: [],
  },
  {
    slug: 'colombia-trip-over-50',
    title: 'טיול לקולומביה בגיל 50 ומעלה: המדריך לטיול נוח, בטוח ובקצב שלכם',
    seoTitle: 'טיול לקולומביה בגיל 50+: מאורגן או פרטי?',
    sub: 'טיול מאורגן או פרטי, קצב, גובה, חיסונים וביטוח',
    image: 'jardin-town-mountain-view',
    tag: 'תכנון',
    description: "טיול לקולומביה בגיל 50 ומעלה: קבוצה מאורגנת או טיול פרטי בקצב שלכם? קצב, גובה, חיסונים, ביטוח ואילו טיולי יום ממדג'ין מתאימים.",
    markdown: true,
    tours: ['guatape-private', 'caldas-river-farm-day-trip', 'medellin-viewpoints-tour', 'green-west-medellin-day-trip', 'colombian-for-a-day', 'tayrona-bahia-concha'],
    faq: [
      {
            "q": "האם קולומביה מתאימה לטיול בגיל 60 ומעלה?",
            "a": "כן. עם בסיס נוח במדג'ין, טיולי יום פרטיים ברכב וקצב רגוע, קולומביה מתאימה מאוד גם בגיל 60 ו־70. כדאי לבחור טיולים עם מעט הליכה ולהימנע מטרקים ארוכים."
      },
      {
            "q": "מה עדיף בגיל 50+: טיול מאורגן לקולומביה או טיול פרטי?",
            "a": "טיול מאורגן חוסך תכנון, אבל הקצב קבוע והמלונות מתחלפים. טיול פרטי מאפשר לבחור תאריכים, קצב וימי מנוחה, עם איסוף מהמלון ורכב פרטי."
      },
      {
            "q": "כמה הליכה יש בטיולי היום ממדג'ין?",
            "a": "זה תלוי בטיול. בסיור המצפים ובפסאו אל ריו כמעט אין הליכה. בגואטפה העלייה לסלע אל פניול לא חובה. בקומונה 13 יש מדרגות נעות, אבל גם קטעים בעלייה."
      },
      {
            "q": "האם צריך חיסון לקדחת צהובה לקולומביה?",
            "a": "זה תלוי באזורים שבהם תטיילו. לפי הדיווחים, מאז 2025 הפארקים הלאומיים כמו טאירונה מבקשים תעודת חיסון. בגיל 60 ומעלה חשוב להתייעץ במרפאת מטיילים לפני שמתחסנים."
      },
      {
            "q": "האם מחלת גבהים בבוגוטה היא בעיה למבוגרים?",
            "a": "בוגוטה נמצאת בגובה של כ־2,600 מטר, וחלק מהאנשים מרגישים בה עייפות או כאב ראש בימים הראשונים. מדג'ין נמוכה בהרבה. מי שיש לו בעיות לב או ריאות צריך להתייעץ עם רופא."
      },
      {
            "q": "כמה ימים כדאי להקדיש לקולומביה בגיל 50+?",
            "a": "לטיול רגוע מומלץ לפחות 10 עד 14 ימים, עם שבוע בבסיס אחד במדג'ין וימי מנוחה בין הטיולים."
      },
      {
            "q": "מה חשוב לבדוק בביטוח נסיעות בגיל 60+?",
            "a": "כיסוי למצב רפואי קודם, פינוי רפואי מאזורים מרוחקים, הגבלות גיל, וכיסוי לפעילויות כמו רכיבה על סוסים."
      },
      {
            "q": "האם המדריכים מדברים אנגלית, ומי זמין אם יש בעיה?",
            "a": "המדריכים בשטח הם מקומיים ודוברי אנגלית. אני מתכנן איתכם את הטיול מראש וזמין בוואטסאפ לאורך כל הטיול."
      }
    ],
    sections: [],
  },
  {
    slug: 'colombia-vaccines-health',
    title: 'חיסונים לקולומביה: קדחת צהובה, מלריה ומה לשאול במרפאת מטיילים',
    seoTitle: 'חיסונים לקולומביה וקדחת צהובה: המדריך',
    sub: 'מה השתנה ב־2025, ומה חשוב בגיל 60+',
    image: 'amazon-river-sunset-boat-leticia',
    tag: 'תכנון',
    description: 'אילו חיסונים צריך לקולומביה? קדחת צהובה ותעודת החיסון בפארקים הלאומיים, מלריה באמזונס, גובה בבוגוטה וטיפים לגיל 60 ומעלה.',
    markdown: true,
    tours: ['tayrona-bahia-concha', 'amazon-jungle-leticia-4-days'],
    faq: [
      {
            "q": "אילו חיסונים צריך לקולומביה?",
            "a": "זה תלוי במסלול. במרפאת מטיילים בדרך כלל ממליצים על צהבת A, ולפי האזורים גם על קדחת צהובה, טיפוס הבטן ועוד. קבעו תור כחודש עד חודשיים לפני הטיסה."
      },
      {
            "q": "האם צריך חיסון לקדחת צהובה כדי להיכנס לטאירונה?",
            "a": "לפי הדיווחים, מאז 2025 הפארקים הלאומיים בקולומביה, כולל טאירונה, מבקשים תעודת חיסון לקדחת צהובה. כדאי להגיע עם התעודה."
      },
      {
            "q": "כמה זמן לפני הטיסה צריך להתחסן לקדחת צהובה?",
            "a": "לפחות 10 ימים לפני ההגעה לאזור, כי רק אז החיסון נחשב תקף. התעודה תקפה לכל החיים."
      },
      {
            "q": "האם חיסון לקדחת צהובה מתאים בגיל 60 ומעלה?",
            "a": "לפי הנחיות ה־CDC, חיסון ראשון בגיל 60 ומעלה דורש שקילה זהירה של סיכונים ותועלת, כי תופעות לוואי חמורות נדירות שכיחות יותר. ההחלטה מתקבלת עם רופא במרפאת מטיילים."
      },
      {
            "q": "האם יש מלריה במדג'ין?",
            "a": "לפי ה־CDC, אין מלריה בערים מדג'ין, בוגוטה וקרטחנה. באמזונס ובאזורים נמוכים מחוץ לערים יש סיכון, וכדאי לשאול במרפאה על טיפול מונע."
      }
    ],
    sections: [],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);

/**
 * A guide whose text is still placeholders ("[פסקה.]"). Such pages are hidden from Google
 * (noindex + left out of the sitemap) until Jonathan writes them, because empty pages hurt SEO.
 */
export const isDraft = (g: Guide) => !g.markdown && g.sections.every((s) => s.paragraphs.every((p) => p.trim().startsWith('[')));
