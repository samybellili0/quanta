// Core institutional data for Quanta Scientific Club (Algiers 1 · Faculty of Sciences).
// All bilingual/trilingual text uses { en, fr, ar } records resolved via useLang().pick().

export const CLUB_INFO = {
  foundedIso: '2022-04-16',
  email: 'quantaclubdz@gmail.com',
  portalUrl: 'https://quanta-registrations.web.app/',
  quantersUrl: 'https://quanters.web.app',
  socials: [
    { id: 'instagram', label: '@quanta_club', url: 'https://www.instagram.com/quanta_club/' },
    { id: 'facebook', label: 'Facebook · quantaclubdz', url: 'https://www.facebook.com/quantaclubdz' },
    { id: 'linkedin', label: 'LinkedIn · quantaclubdz', url: 'https://www.linkedin.com/company/quantaclubdz/home/' },
  ],
};

export const DEPARTMENTS = [
  {
    id: 'events-stem',
    code: 'D-01',
    lead: 'Benouaret Safa',
    title: { en: 'Events & Scientific Activities', fr: 'Événements & Activités Scientifiques', ar: 'الفعاليات والأنشطة العلمية' },
    role: {
      en: 'Flagship summits, STEM workshops, summer camps, and competition logistics across the 6 science teams.',
      fr: 'Grands événements, ateliers STEM, camps d’été et coordination des 6 équipes scientifiques.',
      ar: 'تنظيم التظاهرات الكبرى، الورشات المخبرية، المخيمات الصيفية والإشراف على الفرق العلمية.',
    },
  },
  {
    id: 'hr',
    code: 'D-02',
    lead: 'Benkacir Kaouther',
    title: { en: 'Human Resources & Development', fr: 'Ressources Humaines & Développement', ar: 'الموارد البشرية والتطوير الداخلي' },
    role: {
      en: 'Trainee onboarding, buddy mentorship, 1-month probation follow-up, volunteer hour tracking, and wellbeing.',
      fr: 'Intégration des stagiaires, parrainage, période probatoire d’un mois, suivi des badges et cohésion.',
      ar: 'إدماج الأعضاء الجدد، نظام المرشد الرفيق، فترة التأهيل الشهرية، ومتابعة شارات الجدارة.',
    },
  },
  {
    id: 'finance-logistics',
    code: 'D-03',
    lead: 'Foudili Akram',
    title: { en: 'Finance, Logistics & Equipment', fr: 'Finances, Logistique & Équipement', ar: 'المالية واللوجستيات والعتاد' },
    role: {
      en: 'Budget forecasts, audited invoicing, equipment inventory, auditorium booking, and administrative clearances.',
      fr: 'Budgets prévisionnels, facturation transparente, inventaire matériel et autorisations de salles.',
      ar: 'إعداد الميزانيات التقديرية، توثيق الفواتير، جرد العتاد واستصدار تراخيص القاعات.',
    },
  },
  {
    id: 'relex',
    code: 'D-04',
    lead: 'Dahmani Imene',
    title: { en: 'External Relations & Sponsorship', fr: 'Relations Extérieures & Sponsoring', ar: 'العلاقات الخارجية والشراكات' },
    role: {
      en: 'Inter-university networking, institutional partnerships (CRAAG, Huawei), sponsorship decks, and internship sourcing.',
      fr: 'Partenariats académiques et industriels (CRAAG, Huawei), dossiers de sponsoring et stages étudiants.',
      ar: 'التشبيك مع الجامعات ومراكز البحث، ملفات الرعاية، واستقطاب المحاضرين وفرص التربص.',
    },
  },
  {
    id: 'media',
    code: 'D-05',
    lead: 'Larbi Lyna',
    title: { en: 'Media & Digital Marketing', fr: 'Média & Communication Digitale', ar: 'الإعلام والتسويق الرقمي' },
    role: {
      en: 'Visual identity systems, event photography & coverage, documentary video editing, and science editorial storytelling.',
      fr: 'Charte graphique, reportages photo/vidéo, production audiovisuelle et vulgarisation scientifique.',
      ar: 'الهوية البصرية، التغطية الإعلامية والتصوير، الإنتاج السمعي البصري، وصناعة المحتوى العلمي.',
    },
  },
  {
    id: 'it',
    code: 'D-06',
    lead: 'Bellili Samy',
    title: { en: 'IT & Technical Solutions', fr: 'IT & Solutions Numériques', ar: 'تكنولوجيا المعلومات والحلول الرقمية' },
    role: {
      en: 'Hackathon platforms, CTF cloud infrastructure, registration portals, official web platform, and QUANTERS ERP.',
      fr: 'Infrastructure CTF & hackathons, portails d’inscription, site officiel et écosystème QUANTERS.',
      ar: 'تطوير المواقع والمنصات الرقمية، البنية السحابية لمسابقات CTF، ونظام QUANTERS لإدارة النادي.',
    },
  },
];

// Six science teams, as printed in Qscience 01 (p. 05).
export const SCIENTIFIC_TEAMS = [
  { id: 't-astro', en: 'Astronomy & Astrophysics', fr: 'Astronomie & Astrophysique', ar: 'الفلك والفيزياء الفلكية' },
  { id: 't-cs', en: 'Computer Science & AI', fr: 'Informatique & IA', ar: 'علوم الحاسوب والذكاء الاصطناعي' },
  { id: 't-math', en: 'Mathematics & Modelling', fr: 'Mathématiques & Modélisation', ar: 'الرياضيات والنمذجة' },
  { id: 't-bio', en: 'Biology & Life Sciences', fr: 'Biologie & Sciences de la vie', ar: 'البيولوجيا وعلوم الحياة' },
  { id: 't-health', en: 'Health Sciences & Biophysics', fr: 'Sciences de la santé & Biophysique', ar: 'العلوم الصحية والفيزياء الحيوية' },
  { id: 't-chem', en: 'Chemistry & Materials', fr: 'Chimie & Matériaux', ar: 'الكيمياء والمواد' },
];

/**
 * TEAM — shown on /team and /team/:id.
 * Each person gets their own page automatically. To add someone, copy an entry:
 *   group: 'board' (executive board) — other groups can be added later (e.g. 'members')
 *   image: '/images/board/<id>.webp' or '' for an empty frame
 *   bio:   { en, fr, ar } or null;  links: [{ label, url }]
 */
export const EXECUTIVE_BOARD = [
  {
    id: 'farah',
    name: 'Ahmed Farah Abrar',
    role: { en: 'President', fr: 'Présidente du Club', ar: 'رئيسة النادي' },
    department: { en: 'Executive Desk', fr: 'Bureau Exécutif', ar: 'المكتب التنفيذي' },
    field: 'L3 Informatique · ISIL',
    group: 'board',
    bio: null,
    links: [],
    image: '/images/board/farah.webp',
  },
  {
    id: 'akram',
    name: 'Foudili Akram',
    role: { en: 'Vice President · Finance & Logistics', fr: 'Vice-président · Finances & Logistique', ar: 'نائب الرئيس · المالية واللوجستيات' },
    department: { en: 'Executive Desk & Treasury', fr: 'Bureau Exécutif & Trésorerie', ar: 'المكتب التنفيذي والمالية' },
    field: 'L2 Informatique',
    group: 'board',
    bio: null,
    links: [],
    image: '/images/board/akram.webp',
  },
  {
    id: 'amira',
    name: 'Lahmar Amira',
    role: { en: 'Secretary General', fr: 'Secrétaire Générale', ar: 'الأمينة العامة' },
    department: { en: 'Executive Desk · Governance', fr: 'Bureau Exécutif · Gouvernance', ar: 'المكتب التنفيذي · الأمانة العامة' },
    field: 'Master 1 · Microbiologie',
    group: 'board',
    bio: null,
    links: [],
    image: '/images/board/amira.webp',
  },
  {
    id: 'kaouther',
    name: 'Benkacir Kaouther',
    role: { en: 'HR Manager', fr: 'Responsable Ressources Humaines', ar: 'مسؤولة الموارد البشرية' },
    department: { en: 'HR & Internal Development', fr: 'RH & Développement Interne', ar: 'الموارد البشرية والتطوير الداخلي' },
    field: 'L2 Physique',
    group: 'board',
    bio: null,
    links: [],
    image: '/images/board/kaouther.webp',
  },
  {
    id: 'safa',
    name: 'Benouaret Safa',
    role: { en: 'Events & Science Manager', fr: 'Responsable Événements & Sciences', ar: 'مسؤولة الفعاليات والأنشطة العلمية' },
    department: { en: 'Events & STEM Teams', fr: 'Événements & Équipes STEM', ar: 'الفعاليات والأنشطة العلمية' },
    field: 'L2 Informatique',
    group: 'board',
    bio: null,
    links: [],
    image: '/images/board/safa.webp',
  },
  {
    id: 'lyna',
    name: 'Larbi Lyna',
    role: { en: 'Media & Digital Marketing Manager', fr: 'Responsable Média & Communication', ar: 'مسؤولة الإعلام والتسويق الرقمي' },
    department: { en: 'Media & Design', fr: 'Média & Design', ar: 'الإعلام والتسويق' },
    field: 'L3 Physique Fondamentale',
    group: 'board',
    bio: null,
    links: [],
    image: '/images/board/lyna.webp',
  },
  {
    id: 'samy',
    name: 'Bellili Samy',
    role: { en: 'IT Manager', fr: 'Responsable Solutions IT', ar: 'مسؤول تكنولوجيا المعلومات' },
    department: { en: 'IT & Technical Solutions', fr: 'IT & Solutions Numériques', ar: 'تكنولوجيا المعلومات' },
    field: 'L2 Mathématiques',
    group: 'board',
    bio: null,
    links: [],
    image: '/images/board/samy.webp',
  },
  {
    id: 'imene',
    name: 'Dahmani Imene',
    role: { en: 'External Relations Manager', fr: 'Responsable Relations Extérieures', ar: 'مسؤولة العلاقات الخارجية والشراكات' },
    department: { en: 'External Relations · Relex', fr: 'Relations Extérieures · Relex', ar: 'العلاقات الخارجية' },
    field: 'L2 Chimie',
    group: 'board',
    bio: null,
    links: [],
    image: '/images/board/imene.webp',
  },
];

/**
 * PARTNERS — "Who we work with". Drop a logo file in public/partners/ and set `logo`.
 * Partners without a logo show their name as a clean wordmark until the file is added.
 * group: 'institution' | 'club' | 'company'
 */
export const PARTNERS = [
  { id: 'u1', name: 'University of Algiers 1', short: 'Algiers 1', group: 'institution', logo: '/partners/univ-algiers1.webp' },
  { id: 'fsc', name: 'Faculty of Sciences', short: 'Faculté des Sciences', group: 'institution', logo: '/logo/faculty-sciences.svg' },
  { id: 'craag', name: 'CRAAG', short: 'CRAAG', group: 'institution', logo: '/partners/craag.webp' },
  { id: 'huawei', name: 'Huawei ICT Academy', short: 'Huawei ICT', group: 'company', logo: '/partners/huawei.webp' },
  { id: 'pixelio', name: 'Pixelio', short: 'Pixelio', group: 'company', logo: '/partners/pixelio.webp', logoOnly: true },
  { id: 'taleed', name: 'Taleed Foundation', short: 'Taleed', group: 'institution', logo: '/partners/taleed.webp' },
  { id: 'ara', name: 'Algerian Radio Amateurs', short: 'ARA', group: 'institution', logo: '/partners/ara.webp' },
  { id: 'dai', name: 'Dar Al-Dhakaa Al-Istinaai (AI House)', short: 'AI House · Algiers 1', group: 'institution', logo: '' },
  { id: 'kouba', name: 'National High School of Mathematics, Kouba', short: 'Lycée Maths Kouba', group: 'institution', logo: '' },
  { id: 'asa-blida', name: 'Astronomy Association of Blida', short: 'ASA Blida', group: 'institution', logo: '/partners/asa-blida.webp' },
  { id: 'asa-douera', name: 'Astronomy Association of Douera', short: 'ASA Douera', group: 'institution', logo: '' },
  { id: 'open-source', name: 'Open Source Club', short: 'Open Source Club', group: 'club', logo: '/partners/open-source.webp' },
  { id: 'hope-buds', name: 'Hope Buds Club', short: 'Hope Buds', group: 'club', logo: '/partners/hope-buds.webp' },
  { id: 'physica', name: 'Physica Club (USTHB)', short: 'Physica', group: 'club', logo: '/partners/physica.webp' },
  { id: 'meca', name: 'MECA Club (USTHB)', short: 'MECA', group: 'club', logo: '/partners/meca.webp' },
  { id: 'astrotech', name: 'Astrotech Club (ESI)', short: 'Astrotech', group: 'club', logo: '/partners/astrotech.webp' },
  { id: 'mecaholics', name: 'Mecaholics (ENSTA)', short: 'Mecaholics', group: 'club', logo: '/partners/mecaholics.webp' },
  { id: 'cias', name: 'CIAS Club Blida', short: 'CIAS', group: 'club', logo: '/partners/cias.webp' },
  { id: 'ast', name: 'AST Club (Sidi Abdellah)', short: 'AST', group: 'club', logo: '/partners/ast.webp' },
  { id: 'data-science', name: 'Data Science Club', short: 'Data Science Club', group: 'club', logo: '/partners/data-science.webp' },
  { id: 'real-algerians', name: 'Real Algerians (Faculty of Medicine)', short: 'Real Algerians', group: 'club', logo: '/partners/real-algerians.webp' },
  { id: 'archibenevole', name: 'ArchiBenevole', short: 'ArchiBenevole', group: 'club', logo: '/partners/archibenevole.webp' },
  { id: 'wati', name: 'Wati Club', short: 'Wati', group: 'club', logo: '/partners/wati.webp' },
  { id: 'ardent', name: 'Ardent Club', short: 'Ardent', group: 'club', logo: '/partners/ardent.webp' },
  { id: 'all-in', name: 'All-in Club', short: 'All-in', group: 'club', logo: '/partners/all-in.webp' },
  // Collaborators & Media Partners (Seasons 2022–2027)
  { id: 'bua-algiers1', name: 'Central University Library (Benyoucef Benkhedda)', short: 'Central Library · Algiers 1', group: 'institution', logo: '/partners/bua-algiers1.webp' },
  { id: 'incubateur-u1', name: 'University of Algiers 1 Business Incubator', short: 'Algiers 1 Incubator', group: 'institution', logo: '/partners/incubateur-u1.webp' },
  { id: 'kaleem', name: 'Kaleem Club (HIS)', short: 'Kaleem Club', group: 'club', logo: '' },
  { id: 'curie-it', name: 'Curie IT Club', short: 'Curie IT', group: 'club', logo: '/partners/curie-it.webp' },
  { id: 'his', name: 'Higher Institute of Sciences (HIS)', short: 'HIS · Bordj El Kiffan', group: 'institution', logo: '/partners/his.webp' },
  { id: 'ayp', name: 'Algerian Young Physicists', short: 'Algerian Young Physicists', group: 'club', logo: '/partners/ayp.webp' },
  { id: 'univ-algiers2', name: 'University of Algiers 2', short: 'Algiers 2', group: 'institution', logo: '/partners/univ-algiers2.webp' },
  { id: 'muslim-scholars', name: 'Association of Algerian Muslim Scholars', short: 'Algerian Muslim Scholars', group: 'institution', logo: '/partners/muslim-scholars.webp' },
  { id: 'tv7-maarifa', name: 'Algerian Public TV · Channel 7 El Maarifa', short: 'TV7 El Maarifa', group: 'institution', logo: '' },
  { id: 'canal-algerie', name: 'Canal Algérie (EPTV)', short: 'Canal Algérie TV', group: 'institution', logo: '' },
  { id: 'wissam-al-alim', name: 'Wissam Al-Alim Organization', short: 'Wissam Al-Alim', group: 'institution', logo: '/partners/wissam-al-alim.webp' },
  { id: 'asal', name: 'Algerian Space Agency (ASAL)', short: 'ASAL · Space Agency', group: 'institution', logo: '/partners/asal.webp' },
  { id: 'auass', name: 'Arab Union of Astronomy & Space Sciences', short: 'Arab Union of Astronomy', group: 'institution', logo: '/partners/auass.webp' },
  { id: 'uaf', name: 'United Algeria Foundation', short: 'United Algeria Foundation', group: 'institution', logo: '/partners/uaf.webp' },
  { id: 'egm', name: 'EGM Entrepreneurship Initiative', short: 'EGM Week', group: 'club', logo: '/partners/egm.webp' },
  { id: 'aiesec-hec', name: 'AIESEC & Alumni HEC', short: 'AIESEC · Alumni HEC', group: 'club', logo: '/partners/aiesec-hec.webp' },
  { id: 'ylrs', name: 'Young Leader Russian School', short: 'Young Leader School', group: 'institution', logo: '' },
  { id: 'acc-hydra', name: 'American Cultural Center (Hydra)', short: 'American Cultural Center', group: 'institution', logo: '/partners/acc-hydra.webp' },
  { id: 'cse-esi', name: 'CSE (Club Scientifique de l’ESI)', short: 'CSE · ESI', group: 'club', logo: '/partners/cse-esi.webp' },
  { id: 'neuroncowork', name: 'NeuronCowork (Algiers)', short: 'NeuronCowork', group: 'company', logo: '/partners/neuroncowork.webp' },
  { id: 'in-network', name: 'IN-Network Center (Hydra)', short: 'IN-Network', group: 'company', logo: '/partners/in-network.webp' },
  { id: 'el-ikhaa', name: 'El-Ikhaa Complex', short: 'El-Ikhaa', group: 'institution', logo: '/partners/el-ikhaa.webp' },
  { id: 'teryaq', name: 'Discover with Teryaq', short: 'Teryaq', group: 'club', logo: '/partners/teryaq.webp' },
  { id: 'umc-u1', name: 'University Medical Center (Algiers 1)', short: 'Medical Center · Algiers 1', group: 'institution', logo: '/partners/umc-u1.webp' },
  { id: 'spdfs', name: 'SPDFS Journée Scientifique', short: 'SPDFS Expo', group: 'institution', logo: '' },
  { id: 'expo-sciences', name: 'Algiers Expo Sciences', short: 'Algiers Expo Sciences', group: 'institution', logo: '/partners/expo-sciences.webp' },
  { id: 'hektoc', name: 'Hektoc Mental Calculation Championship', short: 'Hektoc Championship', group: 'institution', logo: '' },
  { id: 'majalis', name: 'Majalis Reading Circles Algeria', short: 'Majalis Algeria', group: 'institution', logo: '/partners/majalis.webp' },
  { id: 'univ-algiers3', name: 'University of Algiers 3', short: 'Algiers 3', group: 'institution', logo: '/partners/univ-algiers3.webp' },
  { id: 'med-ziania', name: 'Faculty of Medicine (Ziania · Algiers 1)', short: 'Medicine Ziania', group: 'institution', logo: '/partners/med-ziania.webp' },
  // Confirmed Sponsors
  { id: 'techno-stationery', name: 'Techno Stationery', short: 'Techno Stationery', group: 'company', logo: '/partners/techno-stationery.webp' },
  { id: 'mersa-trade', name: 'Mersa Trade', short: 'Mersa Trade', group: 'company', logo: '/partners/mersa-trade.webp' },
  { id: 'winsmile', name: 'WinSmile', short: 'WinSmile', group: 'company', logo: '' },
  { id: 'tugna', name: 'Tugna', short: 'Tugna', group: 'company', logo: '/partners/tugna.webp' },
];

/** Club history, season by season — from Qscience 01, pp. 04–05. */
export const CLUB_STATS = [
  { value: 2022, prefix: '', label: { en: 'founded on Science Day', fr: 'fondé le jour de la Science', ar: 'سنة التأسيس، يوم العلم' } },
  { value: 159, prefix: '+', label: { en: 'activities since the founding', fr: 'activités depuis la fondation', ar: 'نشاطاً منذ التأسيس' } },
  { value: 2500, prefix: '+', label: { en: 'participants in 2025–2026', fr: 'participants en 2025–2026', ar: 'مشارك في موسم ⁦2025–2026⁩' } },
  { value: 201, prefix: '+', label: { en: 'members in the club', fr: 'membres au club', ar: 'عضو في النادي' } },
];

export const SEASONS = [
  {
    id: '2022-2023', count: 21, countLabel: { en: '21 documented activities', fr: '21 activités documentées', ar: '21 نشاطاً موثّقاً' },
    name: { en: 'The founding', fr: 'La fondation', ar: 'سنة التأسيس' },
    text: {
      en: 'The first workshops and meetings. Means were limited, but the enthusiasm was enough to gather students from different fields around one table: small weekly workshops given by members, and open meetings where the first science teams took shape.',
      fr: 'Les premiers ateliers et rencontres. Les moyens étaient limités, mais l’enthousiasme a suffi à réunir des étudiants de filières différentes autour d’une table : de petits ateliers hebdomadaires animés par les membres et des rencontres ouvertes où sont nées les premières équipes.',
      ar: 'أولى الورشات واللقاءات وتشكّل النواة الأولى للنادي حول فكرة التعلّم خارج المدرّج. كانت الإمكانيات قليلة، لكنّ الحماس كان كافياً لجمع طلبة من تخصصات مختلفة حول طاولة واحدة: ورشات أسبوعية صغيرة يقدّمها الأعضاء بأنفسهم، ولقاءات مفتوحة تشكّلت منها أولى الفرق العلمية.',
    },
  },
  {
    id: '2023-2024', count: 35, countLabel: { en: 'about 35 activities', fr: 'environ 35 activités', ar: 'نحو 35 نشاطاً' },
    name: { en: 'Spreading out', fr: 'L’expansion', ar: 'سنة الانتشار' },
    text: {
      en: 'The first big events, the first media appearances and the first summer camp. Race To Space was born and became a yearly date students wait for. The team learned to run large events: finding sponsors, working with research centres and hosting hundreds in one day.',
      fr: 'Les premiers grands événements, les premières apparitions médiatiques et le premier camp d’été. Race To Space est né et devient un rendez-vous annuel. L’équipe apprend à organiser de grands événements : sponsors, centres de recherche, des centaines de participants en un jour.',
      ar: 'تظاهرات علمية كبرى، وأوّل حضور إعلامي، وأوّل مخيّم صيفي رغم إمكانيات محدودة. وفيها وُلدت تظاهرة «سباق نحو الفضاء» التي صارت موعداً سنوياً ينتظره طلبة الكلية، وتعلّم الفريق تنظيم التظاهرات الكبيرة: البحث عن الرعاة، والتنسيق مع المراكز البحثية، وتسيير مئات المشاركين في يوم واحد.',
    },
  },
  {
    id: '2024-2025', count: 65, countLabel: { en: 'about 65 activities', fr: 'environ 65 activités', ar: 'نحو 65 نشاطاً' },
    name: { en: 'Diversifying', fr: 'La diversification', ar: 'سنة التنوّع' },
    text: {
      en: 'Science talks, health awareness and workshops in leadership, programming and AI. The first semester alone counted 34 activities; partners and outside speakers doubled. The second summer camp took place, and work with CRAAG on astronomy grew stronger.',
      fr: 'Conférences scientifiques, sensibilisation santé, ateliers de leadership, de programmation et d’IA. Le premier semestre compte à lui seul 34 activités ; partenaires et intervenants doublent. Deuxième camp d’été, et une collaboration renforcée avec le CRAAG en astronomie.',
      ar: 'حوارات علمية، وتوعية صحية، وورشات في القيادة والبرمجة والذكاء الاصطناعي. سجّل السداسي الأوّل وحده 34 نشاطاً، وتضاعف عدد الشركاء والمتدخلين من خارج الجامعة. وانعقدت الطبعة الثانية من المخيّم الصيفي العلمي، وتوطّد التعاون مع مركز CRAAG في الأنشطة الفلكية.',
    },
  },
  {
    id: '2025-2026', count: 51, countLabel: { en: '51 activities, 18 workshops, 2,500+ participants', fr: '51 activités, 18 ateliers, 2 500+ participants', ar: '51 نشاطاً، 18 ورشة، +2500 مشارك' },
    name: { en: 'Maturity', fr: 'La maturité', ar: 'سنة النضج' },
    text: {
      en: 'Tech competitions, partnerships with institutions and companies, and intensive training camps. The club held its first cybersecurity summit and CTF and launched its first student projects: SANAD, NABTA and FC Map. The season closed with a robotics and STEM summer camp, then the 12 August 2026 eclipse at Sidi Fredj.',
      fr: 'Compétitions techniques, partenariats avec des institutions et des entreprises, camps de formation intensifs. Le club organise son premier sommet de cybersécurité et son CTF, et lance ses premiers projets étudiants : SANAD, NABTA et FC Map. La saison se termine par un camp d’été robotique et STEM, puis l’éclipse du 12 août 2026 à Sidi Fredj.',
      ar: 'مسابقات تقنية، وشراكات مع مؤسسات علمية وشركات، ومخيّمات تكوينية مكثّفة. وفيها نظّم النادي أوّل قمّة للأمن السيبراني ومسابقة CTF، وأطلق مشاريعه الطلابية الأولى: «سند» و«نبتة» و«FC Map». وختم الموسم بمخيّم صيفي في الروبوتيك وSTEM، ثم برصد كسوف 12 أوت 2026 بسيدي فرج.',
    },
  },
  {
    id: '2026-2027', count: 113, countLabel: { en: '113 new members', fr: '113 nouveaux membres', ar: '113 منخرطاً جديداً' },
    name: { en: 'Structuring', fr: 'La structuration', ar: 'سنة الهيكلة' },
    text: {
      en: 'The first general assembly of the season, a new executive board, and the launch of this magazine. The goal: turn every member from a participant into a maker. And an exceptional date ahead: the total solar eclipse of 2 August 2027, visible from Algeria.',
      fr: 'La première assemblée générale de la saison, un nouveau bureau exécutif et le lancement du magazine. L’objectif : faire de chaque membre non plus un participant, mais un créateur. Et un rendez-vous exceptionnel : l’éclipse totale de Soleil du 2 août 2027, visible depuis l’Algérie.',
      ar: 'أوّل جمعية عامة للموسم، ومكتب تنفيذي جديد، وإطلاق هذه المجلة. والهدف: أن يتحوّل كلّ عضو جديد من مشارك في الأنشطة إلى صانع لها. وفي الأفق موعد استثنائي: كسوف الشمس الكلّي يوم 2 أوت 2027، يُرى من الجزائر، ويستعدّ له النادي منذ الآن.',
    },
  },
];

/** Six commitments — Qscience 01, p. 07. */
export const COMMITMENTS = [
  { en: ['Growing science leaders', 'A student who does not just receive, but takes initiative and leads a team. Members learn to run an event, manage a budget and speak in public.'], fr: ['Former des leaders scientifiques', 'Un étudiant qui ne se contente pas de recevoir, mais prend l’initiative et mène une équipe. On apprend à organiser un événement, gérer un budget et parler en public.'], ar: ['صناعة قادة علماء', 'طالب لا يكتفي بالتلقّي، بل يبادر ويقود فريقاً ويحمل مشروعاً من الفكرة إلى الإنجاز. في كوانتا يتدرّب العضو على تنظيم تظاهرة وإدارة ميزانية والتحدّث أمام جمهور.'] },
  { en: ['Building a strong science community', 'A network of students and researchers who support each other and stay connected after graduation.'], fr: ['Bâtir une communauté scientifique solide', 'Un réseau d’étudiants et de chercheurs qui s’entraident et restent liés après le diplôme.'], ar: ['بناء مجتمع علمي متين', 'شبكة من الطلبة والباحثين يسند بعضها بعضاً، تتقاسم المعرفة والفرص، وتبقى بعد التخرّج.'] },
  { en: ['Making science simple and shared', 'Explaining science in words everyone understands, in the magazine and in talks, without giving up accuracy, and making Arabic a language of science.'], fr: ['Simplifier et partager la science', 'Expliquer la science avec des mots que tous comprennent, dans le magazine et les conférences, sans sacrifier la précision, et faire de l’arabe une langue de science.'], ar: ['تبسيط العلم ونشره', 'أن نشرح العلم بلغة يفهمها الجميع، في المجلة وفي حوارات كوانتا، دون أن نتنازل عن الدقّة، وأن نجعل العربية لغة للعلم.'] },
  { en: ['Learning by doing', 'Workshops, competitions, camps and real projects: what we learn with our hands lasts longer.'], fr: ['Apprendre en pratiquant', 'Ateliers, compétitions, camps et vrais projets : ce que l’on apprend avec ses mains dure plus longtemps.'], ar: ['التعلّم بالممارسة', 'ورشات ومسابقات ومخيّمات ومشاريع حقيقية: ما نتعلّمه بأيدينا يبقى أطول ممّا نحفظه.'] },
  { en: ['Bringing fields together', 'Physics meets computer science, biology, chemistry and mathematics, because new ideas are born at the borders. Six science teams work on shared questions.'], fr: ['Réunir les disciplines', 'La physique rencontre l’informatique, la biologie, la chimie et les maths, car les idées naissent aux frontières. Six équipes travaillent sur des questions communes.'], ar: ['الجمع بين التخصّصات', 'لقاءات بين الفيزياء والإعلام الآلي والبيولوجيا والرياضيات والكيمياء، لأنّ الأفكار الجديدة تولد عند الحدود. ستّ فرق علمية تعمل معاً على أسئلة مشتركة.'] },
  { en: ['Linking the university to its community', 'Partnerships with research centres and institutions, first among them CRAAG, and projects that go into society, as SANAD did during the summer 2026 fires.'], fr: ['Relier l’université à son environnement', 'Des partenariats avec les centres de recherche, le CRAAG en tête, et des projets qui vont vers la société, comme SANAD pendant les incendies de l’été 2026.'], ar: ['ربط الجامعة بمحيطها', 'شراكات مع المراكز البحثية والمؤسسات، وفي مقدّمتها مركز CRAAG، ومشاريع تخدم المجتمع كما فعلنا مع «سند» خلال حرائق صيف 2026.'] },
];

/** Recurring series shown on Home and /activities. `id` matches the `series` field in activities.js. */
export const SERIES = [
  { id: 'quanta-talks', name: 'Quanta Talks', image: '/images/events/quanta-talks.webp', note: { en: 'Regular science and health talks with researchers and physicians, open to all students.', fr: 'Conférences régulières de science et de santé avec chercheurs et médecins, ouvertes à tous.', ar: 'حوارات علمية وصحية منتظمة مع باحثين وأطباء، مفتوحة لكل الطلبة.' } },
  { id: 'race-to-space', name: 'Race To Space', image: '/images/events/race-to-space.webp', editions: 4, note: { en: 'Our big astronomy event since 2023. The 4th edition (20–21 April 2026) welcomed more than 150 students.', fr: 'Notre grand événement d’astronomie depuis 2023. La 4e édition (20–21 avril 2026) a accueilli plus de 150 étudiants.', ar: 'تظاهرتنا الفلكية الكبرى منذ 2023. بلغت طبعتها الرابعة يومي 20 و21 أفريل 2026 بأكثر من 150 طالباً.' } },
  { id: 'week-to-peak', name: 'Week to Peak', image: '/activities/2025-05-week-to-peak-1st-edition/01.webp', editions: 2, note: { en: 'An intensive training week. The 2nd edition was four days of hands-on generative AI.', fr: 'Une semaine de formation intensive. La 2e édition : quatre jours d’IA générative en pratique.', ar: 'أسبوع تكويني مكثّف. الطبعة الثانية كانت أربعة أيام تطبيقية في الذكاء الاصطناعي التوليدي.' } },
  { id: 'summer-camp', name: 'Quanta Summer Camp', image: '/images/qssc3.jpg', editions: 3, note: { en: 'Three editions. In 2026: ten days of robotics and STEM, more than 80 students and 12 teachers.', fr: 'Trois éditions. En 2026 : dix jours de robotique et STEM, plus de 80 étudiants et 12 enseignants.', ar: 'ثلاث طبعات. طبعة جويلية 2026: عشرة أيام في الروبوتيك وSTEM، بأكثر من 80 طالباً يؤطّرهم 12 أستاذاً.' } },
  { id: 'sahra-science', name: 'Sahra Science', image: '/images/events/sahra-science.webp', note: { en: 'Evening science gatherings, including Astro Sahra: ten nights of astronomy dialogues between clubs.', fr: 'Soirées scientifiques, dont Astro Sahra : dix nuits de dialogues astronomiques entre clubs.', ar: 'سهرات علمية، منها «أسترو سهرة»: عشر ليالٍ من الحوارات الفلكية بين النوادي.' } },
  { id: 'quanta-ctf', name: 'Quanta CTF', image: '/images/ctf.jpeg', note: { en: 'The club’s first cybersecurity summit: a 24-hour CTF on 12–13 February 2026.', fr: 'Le premier sommet de cybersécurité du club : un CTF de 24 h les 12 et 13 février 2026.', ar: 'أوّل قمّة للأمن السيبراني ينظّمها النادي، ومعها مسابقة CTF لمدة 24 ساعة يومي 12 و13 فيفري 2026.' } },
  { id: 'iftar', name: 'Community Iftar', image: '/images/iftar.jpeg', note: { en: 'Because the club is also a family: Ramadan iftars and gatherings outside the lecture halls.', fr: 'Parce que le club est aussi une famille : iftars du Ramadan et rencontres hors des amphis.', ar: 'لأنّ النادي عائلة أيضاً: إفطارات رمضانية جماعية ولقاءات تقرّب الأعضاء خارج قاعات الدرس.' } },
];

export const ONBOARDING_ROADMAP = [
  {
    step: '01',
    date: '2026-11-16',
    mode: { en: 'Online · Google Meet · 64 attendees', fr: 'En ligne · Google Meet · 64 participants', ar: 'عن بُعد · Google Meet · 64 مشاركاً' },
    title: {
      en: 'Session 01 — How Quanta Operates',
      fr: 'Session 01 — Vision, pôles et règles du club',
      ar: 'اللقاء الأول — «نتعرف على كوانتا وكيف نعمل»',
    },
    detail: {
      en: 'Presentation of the 6 operational departments, 5 STEM divisions, buddy mentoring system, and 1-month probation milestones.',
      fr: 'Présentation des 6 départements, des 5 équipes STEM, du système de parrainage et de la période d’intégration d’un mois.',
      ar: 'عرض الأقسام الستة والفرق العلمية الخمسة، تفعيل نظام المرشد الرفيق، وضوابط فترة التأهيل الشهرية قبل الترسيم.',
    },
  },
  {
    step: '02',
    date: '2026-11-18',
    mode: { en: 'Online · Platform Walkthrough', fr: 'En ligne · Démonstration plateforme', ar: 'عن بُعد · جولة تطبيقية' },
    title: {
      en: 'Session 02 — QUANTERS Digital Ecosystem',
      fr: 'Session 02 — Découverte de QUANTERS',
      ar: 'اللقاء الثاني — جولة تطبيقية في منصة QUANTERS',
    },
    detail: {
      en: 'Live walkthrough of the Digital Quanter ID, workshop QR check-in codes, XP ranks (Level 1–10), daily science quizzes, and team proposals.',
      fr: 'Prise en main de la carte Quanter numérique, pointage QR des ateliers, progression XP (niveaux 1 à 10) et dépôt de propositions.',
      ar: 'شرح بطاقة العضو الرقمية، تسجيل الحضور برموز QR، سُلّم الرتب العشر، الاختبارات اليومية وبوابة اقتراح المشاريع.',
    },
  },
  {
    step: '03',
    date: '2026-11-19',
    mode: { en: 'In-Person · Faculty of Sciences', fr: 'Présentiel · Faculté des Sciences', ar: 'حضوري · كلية العلوم' },
    title: {
      en: 'Welcome Day — Cohort 2026–2027 Induction',
      fr: 'Welcome Day — Accueil de la promotion',
      ar: 'يوم الترحيب الحضوري — دفعة ⁦2026–2027⁩',
    },
    detail: {
      en: 'On-campus gathering introducing trainees to department leads, peer groups, and initial team projects for the academic year.',
      fr: 'Rencontre sur le campus entre nouveaux membres, responsables de départements et équipes scientifiques.',
      ar: 'اللقاء الميداني الأول داخل الكلية للتعارف المباشر والانطلاق الفعلي داخل الأقسام والفرق العلمية.',
    },
  },
];

export const CLUB_CHARTER_RULES = [
  {
    code: 'R-01',
    en: 'Attendance & active participation across assigned department tasks and workshops.',
    fr: 'Assiduité et contribution active aux réunions et ateliers de son département.',
    ar: 'المواظبة والمشاركة الفعالة في ورشات وأنشطة القسم والفريق التخصصي.',
  },
  {
    code: 'R-02',
    en: 'Transparency & verifiable attribution on every technical, editorial, or financial deliverable.',
    fr: 'Transparence et traçabilité sur chaque livrable technique, éditorial ou financier.',
    ar: 'الشفافية التامة وتوثيق المساهمات والمخرجات العلمية والمالية.',
  },
  {
    code: 'R-03',
    en: 'Mentorship continuity: every trainee pairs with an experienced active buddy during month 1.',
    fr: 'Continuum de mentorat : chaque nouveau membre est accompagné durant son premier mois.',
    ar: 'ثقافة المرافقة التربوية: يتكفل عضو نشط بمرافقة كل متربص خلال الشهر الأول.',
  },
  {
    code: 'R-04',
    en: 'Zero discrimination & strict academic integrity across Qscience and Quanta Lab releases.',
    fr: 'Intégrité scientifique stricte dans toutes les productions Qscience et Quanta Lab.',
    ar: 'النزاهة الأكاديمية الصارمة والمراجعة العلمية في جميع منشورات Qscience ومختبر كوانتا.',
  },
];
