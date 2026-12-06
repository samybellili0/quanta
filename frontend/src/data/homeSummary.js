/**
 * Lightweight Contact Sheet & archive count extract for Home hero rendering,
 * avoiding a synchronous import of the full 131-activity dataset on initial load.
 */
export const ACTIVITIES_TOTAL = 131;

export const FEATURED_SERIES_COUNTS = {
  'quanta-talks': { count: 15, image: '/images/events/quanta-talks-cancer.webp' },
  'race-to-space': { count: 3, image: '/images/RTS4.jpeg' },
  'summer-camp': { count: 3, image: '/images/qssc3.jpg' },
  'quanta-ctf': { count: 2, image: '/images/ctf.jpeg' },
  iftar: { count: 2, image: '/images/iftar.jpeg' },
};

export const HERO_CONTACT_SHEET = [
  {
    id: '2023-08-visiophysics-national-olympiad-algerian-',
    date: '2023-08-13',
    image: '/activities/2023-08-visiophysics-national-olympiad-algerian-/01.webp',
    title: {
      en: 'VisioPhysics National Olympiad (Algerian Young Physicists × Physica × Quanta)',
      fr: 'VisioPhysics : concours et ateliers de physique',
      ar: 'ورشة ومسابقة VisioPhysics بالشراكة مع نادي فيزيكا',
    },
  },
  {
    id: '2023-12-race-to-space-2-bonjour-d-algerie-tv-bro',
    date: '2023-12-14',
    image: '/activities/2023-12-race-to-space-2-bonjour-d-algerie-tv-bro/01.webp',
    title: {
      en: 'Race To Space 2 + "Bonjour d’Algérie" TV Broadcast (15 Dec)',
      fr: 'Race To Space 2 + Passage TV Canal Algérie',
      ar: 'تظاهرة Race to Space 2 واستضافة قناة الجزائرية (Bonjour d’Algérie)',
    },
  },
  {
    id: '2024-02-astro-ai-week-artificial-intelligence-ap',
    date: '2024-02-29',
    image: '/activities/2024-02-astro-ai-week-artificial-intelligence-ap/01.webp',
    title: {
      en: 'ASTRO AI Week: Artificial Intelligence Applications in Astronomy',
      fr: 'Semaine ASTRO AI : l’IA en astrophysique',
      ar: 'فعالية ASTRO AI حول تطبيقات الذكاء الاصطناعي في علوم الفضاء',
    },
  },
  {
    id: '2024-03-inaugural-pi-day-workshops-math-games',
    date: '2024-03-14',
    image: '/activities/2024-03-inaugural-pi-day-workshops-math-games/01.webp',
    title: {
      en: 'Inaugural Pi Day (π) Workshops & Math Games',
      fr: 'Journée de π : ateliers et défis mathématiques',
      ar: 'فعالية يوم باي (π) ومسابقات الرياضيات التفاعلية',
    },
  },
  {
    id: '2024-05-spacecraft-national-aerospace-event-asal',
    date: '2024-05-05',
    image: '/activities/2024-05-spacecraft-national-aerospace-event-asal/01.webp',
    title: {
      en: 'SPACECRAFT National Aerospace Event (ASAL, CRAAG, Algerian Astronaut)',
      fr: 'Événement SPACECRAFT (ASAL, CRAAG, 11 clubs & associations)',
      ar: 'التظاهرة الفضائية SPACECRAFT بمشاركة الوكالة الفضائية ASAL وCRAAG',
    },
  },
  {
    id: '2024-06-inaugural-6-day-quanta-science-summer-ca',
    date: '2024-06-22',
    image: '/activities/2024-06-inaugural-6-day-quanta-science-summer-ca/01.webp',
    title: {
      en: 'Inaugural 6-Day Quanta Science Summer Camp (Photo, Photoshop, Web, Python, First Aid, Microbiology)',
      fr: 'Premier Summer Camp Quanta (6 jours : Design, Web, Python, Microbiologie)',
      ar: 'المخيم العلمي الصيفي الأول (6 أيام: التصوير، التصميم، الويب، بايثون والميكروبيولوجيا)',
    },
  },
  {
    id: '2024-11-quanta-talk-prostate-cancer-early-screen',
    date: '2024-11-15',
    image: '/activities/2024-11-quanta-talk-prostate-cancer-early-screen/01.webp',
    title: {
      en: 'Quanta Talk: Prostate Cancer Early Screening',
      fr: 'Quanta Talk : Cancer de la prostate',
      ar: 'حوارات كوانتا: التوعية بسرطان البروستاتا والكشف المبكر',
    },
  },
  {
    id: '2024-12-2024-2025-welcome-day-internal-charter-p',
    date: '2024-12-21',
    image: '/activities/2024-12-2024-2025-welcome-day-internal-charter-p/01.webp',
    title: {
      en: '2024–2025 Welcome Day & Internal Charter Presentation',
      fr: 'Welcome Day 2024–2025 & présentation du règlement intérieur',
      ar: 'يوم الاستقبال الرسمي لأعضاء 2024–2025 وعرض القانون الداخلي',
    },
  },
  {
    id: '2025-02-qnexus25-topological-quantum-computing-q',
    date: '2025-02-16',
    image: '/activities/2025-02-qnexus25-topological-quantum-computing-q/01.webp',
    title: {
      en: 'QNEXUS25: Topological Quantum Computing, QKD & Variational Algorithms',
      fr: 'QNEXUS25 : Informatique quantique topologique, QKD & VQA',
      ar: 'فعالية QNEXUS25 حول الحوسبة الكمومية الطوبولوجية والتشفير الكمومي',
    },
  },
  {
    id: '2025-03-cse-around-algeria-mastering-tableau-for',
    date: '2025-03-23',
    image: '/activities/2025-03-cse-around-algeria-mastering-tableau-for/01.webp',
    title: {
      en: 'CSE Around Algeria: Mastering Tableau for Data Analytics',
      fr: 'CSE Around Algeria : maîtrise de Tableau Data Analytics',
      ar: 'ورشة تحليل البيانات ببرنامج تابلوه مع النادي العلمي CSE',
    },
  },
  {
    id: '2025-11-pink-october-blue-november-health-campai',
    date: '2025-11-18',
    image: '/activities/2025-11-pink-october-blue-november-health-campai/01.webp',
    title: {
      en: 'Pink October & Blue November Health Campaign with Physicians',
      fr: 'Campagne Octobre Rose & Novembre Bleu',
      ar: 'اليوم التوعوي الصحي الشامل: أكتوبر الوردي ونوفمبر الأزرق',
    },
  },
  {
    id: '2026-04-national-science-day-interactive-exhibit',
    date: '2026-04-16',
    image: '/activities/2026-04-national-science-day-interactive-exhibit/01.webp',
    title: {
      en: 'National Science Day Interactive Exhibition (4th Quanta Anniversary)',
      fr: 'Exposition Journée du Savoir & 4e anniversaire du club',
      ar: 'المعرض العلمي التفاعلي تخليداً ليوم العلم الوطني (16 أفريل)',
    },
  },
];
