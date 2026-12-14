/**
 * QUANTA — ACTIVITIES
 * One list for every event and activity, newest first.
 * Covers every season since 2023.
 *
 * To add an activity: copy one object, give it a unique id, fill the fields.
 *   type:  'flagship' | 'talks' | 'workshop' | 'competition' | 'conference' | 'community'
 *   image:   '/activities/<id>/01.webp' — or '' to keep an empty frame until a photo exists
 *   gallery: optional list of extra photos (first one is the cover)
 *   series:  optional recurring series id (quanta-talks, sahra-science, race-to-space, summer-camp,
 *            week-to-peak, quanta-ctf, iftar, welcome-day) — see SERIES in src/data/club.js
 *   summary / highlights are optional; title, place and summary take { en, fr, ar }.
 */
export const ACTIVITIES = [
  {
    "id": "2026-12-06-qscience-issue-01-launch",
    "date": "2026-12-06",
    "season": "2026-2027",
    "type": "flagship",
    "title": {
      "en": "Qscience Issue 01 — Official Digital Release & Print Showcase (88 Pages)",
      "fr": "Qscience N° 01 — Sortie officielle & édition de 88 pages",
      "ar": "إطلاق العدد الأول من مجلة Qscience العلمية (88 صفحة)"
    },
    "place": {
      "en": "Faculty of Sciences · University of Algiers 1 & quantaclubdz.com",
      "fr": "Faculté des Sciences · Université d’Alger 1 & quantaclubdz.com",
      "ar": "كلية العلوم · جامعة الجزائر 1 ومنصة quantaclubdz.com"
    },
    "summary": {
      "en": "Public launch of Qscience Issue 01 (“The Sky Above Us”): 88 pages authored by 17 university students, reviewed scientifically and linguistically, featuring interviews with Dr. Yacine Rahmani (CRAAG) and Dr. Sara Medani (Algiers 1).",
      "fr": "Sortie publique du numéro 01 de Qscience (« Le ciel au-dessus de nous ») : 88 pages par 17 étudiants et deux entretiens avec des chercheurs algériens.",
      "ar": "الإطلاق الرسمي للعدد الأول من مجلة كوانتا العلمية Qscience («السماء فوقنا») في 88 صفحة بأقلام 17 طالباً وباحثاً وحوارين مع د. ياسين رحماني ود. سارة مداني."
    },
    "image": "/magazine/issue-01/cover-v2.webp"
  },
  {
    "id": "quanta-talks-02-cancer",
    "date": "2026-11-26",
    "season": "2026-2027",
    "type": "talks",
    "title": {
      "en": "Quanta Talks #02 — Cancer: Science Behind the Fight",
      "fr": "Quanta Talks #02 — Cancer : la science derrière le combat",
      "ar": "حوارات كوانتا ⁦#02⁩ — السرطان: العلم وراء المواجهة (جيب زربيتك)"
    },
    "place": {
      "en": "Faculty Garden · 13:00",
      "fr": "Jardin de la Faculté · 13 h",
      "ar": "حديقة الكلية · 13:00"
    },
    "summary": {
      "en": "Outdoor scientific dialogue in the Faculty Garden (\"Jib Zarbitek\") examining molecular oncology, cellular defense mechanisms, and prevention evidence with biology and health researchers.",
      "fr": "Rencontre scientifique en plein air (« Jib Zarbitek ») dans le jardin de la faculté consacrée aux mécanismes cellulaires du cancer et aux données récentes de prévention.",
      "ar": "لقاء علمي مفتوح في حديقة الكلية («جيب زربيتك») يناقش البيولوجيا الجزيئية للأورام، آليات الاستجابة المناعية، والمعطيات الحديثة للوقاية والكشف المبكر."
    },
    "highlights": [
      {
        "en": "Open seating on campus · Jib Zarbitek tradition",
        "fr": "Rencontre en plein air sur le campus",
        "ar": "جلسة حوارية مفتوحة بحديقة الكلية"
      },
      {
        "en": "Molecular mechanisms & clinical screening dialog",
        "fr": "Mécanismes cellulaires & dépistage précoce",
        "ar": "نقاش تفاعلي في البيولوجيا الخلوية والوقاية"
      }
    ],
    "image": "/images/events/quanta-talks-cancer.webp",
    "time": "13:00",
    "legacyId": "quanta-talks-02-cancer",
    "series": "quanta-talks"
  },
  {
    "id": "relex-workshop-2026",
    "date": "2026-11-24",
    "season": "2026-2027",
    "type": "workshop",
    "title": {
      "en": "External Relations & Sponsorship Workshop (Speaker: Boukeha Mohamed Akram)",
      "fr": "Atelier Relations Extérieures & Sponsoring (Boukeha M. Akram)",
      "ar": "ورشة العلاقات الخارجية واستقطاب الرعايات (بوخخة محمد أكرم)"
    },
    "place": {
      "en": "Faculty Library · 13:30",
      "fr": "Bibliothèque Faculté · 13 h 30",
      "ar": "مكتبة الكلية · 13:30"
    },
    "summary": {
      "en": "Practical training session delivered by Boukeha Mohamed Akram covering partnership structuring, institutional networking, sponsorship decks, and sustainable event financing.",
      "fr": "Session pratique animée par Boukeha Mohamed Akram sur le montage de partenariats, le réseautage institutionnel et les stratégies de sponsoring.",
      "ar": "ورشة تدريبية قدّمها بوخخة محمد أكرم حول بناء الشراكات المؤسسية، التشبيك الأكاديمي، وهندسة ملفات الرعاية لتمويل المشاريع العلمية."
    },
    "highlights": [
      {
        "en": "Speaker: Boukeha Mohamed Akram",
        "fr": "Intervenant : Boukeha Mohamed Akram",
        "ar": "المؤطّر: بوخخة محمد أكرم"
      },
      {
        "en": "Partnerships, Pitching & Development strategies",
        "fr": "Partenariats, négociation et développement",
        "ar": "الشراكات، التفاوض وتطوير الفرص"
      }
    ],
    "image": "/activities/relex-workshop-2026/01.webp",
    "time": "13:30",
    "legacyId": "relex-workshop-2026"
  },
  {
    "id": "2026-11-2026-2027-executive-board-ratification-8",
    "date": "2026-11-22",
    "season": "2026-2027",
    "type": "community",
    "title": {
      "en": "2026–2027 Executive Board Ratification (8 Officers)",
      "fr": "Installation du Bureau Exécutif 2026–2027",
      "ar": "تنصيب المكتب التنفيذي الرسمي لموسم 2026–2027"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم"
    },
    "image": "/activities/2026-11-2026-2027-executive-board-ratification-8/01.webp"
  },
  {
    "id": "welcome-day-2026",
    "date": "2026-11-19",
    "season": "2026-2027",
    "type": "flagship",
    "title": {
      "en": "Welcome Day 2026 — End of an Era, Beginning of a Generation",
      "fr": "Welcome Day 2026 — Accueil de la promotion",
      "ar": "يوم الترحيب 2026 — نهاية حقبة، بداية جيل جديد"
    },
    "place": {
      "en": "Faculty of Sciences · Algiers 1",
      "fr": "Faculté des Sciences · Alger 1",
      "ar": "كلية العلوم · جامعة الجزائر 1"
    },
    "summary": {
      "en": "Following two online orientation sessions with 64 attendees, Quanta hosted its in-person Welcome Day uniting the Executive Board, mentors, and newly accepted trainees and active teams.",
      "fr": "Dans le sillage des deux séances d’orientation en ligne (64 participants), cette journée en présentiel a réuni le bureau exécutif, les parrains et la promotion 2026–2027.",
      "ar": "تتويجاً للقائَي التوجيه عن بُعد (64 مشاركاً)، جمع يوم الترحيب الحضوري أعضاء المكتب التنفيذي والمنخرطين الجدد للانطلاق الفعلي داخل الأقسام والفرق العلمية."
    },
    "highlights": [
      {
        "en": "114 trainees + 68 active team members inducted",
        "fr": "114 stagiaires + 68 membres actifs réunis",
        "ar": "إدماج 114 متربصاً و68 عضواً نشطاً"
      },
      {
        "en": "Buddy mentoring & QUANTERS digital ID onboarding",
        "fr": "Parrainage et activation de la carte QUANTERS",
        "ar": "تفعيل نظام المرشد الرفيق ومنصة QUANTERS"
      }
    ],
    "image": "/images/events/welcome-day.webp",
    "time": "13:00",
    "legacyId": "welcome-day-2026",
    "series": "welcome-day"
  },
  {
    "id": "2026-11-new-members-onboarding-session-02-quante",
    "date": "2026-11-18",
    "season": "2026-2027",
    "type": "workshop",
    "title": {
      "en": "New Members Onboarding Session 02 — QUANTERS Live Walkthrough",
      "fr": "Session d’intégration 02 — Démonstration QUANTERS",
      "ar": "لقاء الإدماج الثاني — جولة تطبيقية في منصة QUANTERS"
    },
    "place": {
      "en": "Google Meet",
      "fr": "Google Meet",
      "ar": "عن بُعد"
    },
    "image": ""
  },
  {
    "id": "2026-11-new-members-onboarding-session-01-depart",
    "date": "2026-11-16",
    "season": "2026-2027",
    "type": "workshop",
    "title": {
      "en": "New Members Onboarding Session 01 — Departments & Charter",
      "fr": "Session d’intégration 01 — Architecture & charte",
      "ar": "لقاء الإدماج الأول — الهيكلة، الأقسام الستة ونظام المرشد الرفيق"
    },
    "place": {
      "en": "Google Meet (64 attendees)",
      "fr": "Google Meet (64 participants)",
      "ar": "عبر Google Meet (64 مشاركاً)"
    },
    "image": ""
  },
  {
    "id": "2026-11-november-1st-commemoration-student-mobil",
    "date": "2026-11-01",
    "season": "2026-2027",
    "type": "community",
    "title": {
      "en": "November 1st Commemoration & Student Mobility Guide",
      "fr": "Commémoration du 1er Novembre",
      "ar": "إحياء ذكرى الفاتح من نوفمبر المجيد"
    },
    "place": {
      "en": "University of Algiers 1",
      "fr": "Université d’Alger 1",
      "ar": "جامعة الجزائر 1"
    },
    "image": ""
  },
  {
    "id": "2026-10-members-of-the-month-october-khelil-djom",
    "date": "2026-10-31",
    "season": "2026-2027",
    "type": "community",
    "title": {
      "en": "Members of the Month (October): Khelil Djomana Rouaa & Chaima Belhamel",
      "fr": "Membres du mois (octobre) : Khelil D. Rouaa & Chaima Belhamel",
      "ar": "عضوتا الشهر (أكتوبر): خليل جمانة رؤى وشيماء بلحامل"
    },
    "place": {
      "en": "Quanta Channels",
      "fr": "Canaux Quanta",
      "ar": "منصات كوانتا"
    },
    "image": ""
  },
  {
    "id": "open-day-2026",
    "date": "2026-10-27",
    "season": "2026-2027",
    "type": "community",
    "title": {
      "en": "Open Day 2026 — Meet & Share, Try It, Your Touch",
      "fr": "Journée Portes Ouvertes 2026",
      "ar": "الأبواب المفتوحة 2026 لاستقطاب الطلبة الجدد"
    },
    "place": {
      "en": "Faculty of Sciences Hall",
      "fr": "Hall Faculté des Sciences",
      "ar": "بهو كلية العلوم"
    },
    "summary": {
      "en": "Interactive campus exhibition showcasing live physics, biology, and computer science demonstrations to hundreds of incoming Faculty of Sciences freshmen under the theme: Meet & Share, Try It, Your Touch.",
      "fr": "Exposition interactive sur le campus proposant démonstrations de physique, biologie et informatique à des centaines de nouveaux étudiants.",
      "ar": "معرض علمي تفاعلي استقبل مئات الطلبة الجدد عبر أركان تجريبية حيّة في الفيزياء والبيولوجيا والإعلام الآلي للتعريف بأنشطة النادي وفرقه."
    },
    "highlights": [
      {
        "en": "Live science demonstrations across 5 tracks",
        "fr": "Démonstrations pratiques dans 5 disciplines",
        "ar": "تجارب علمية حيّة عبر خمس فرق تخصصية"
      },
      {
        "en": "Direct cohort sign-up orientation",
        "fr": "Orientation directe vers les candidatures",
        "ar": "توجيه مباشر للتسجيل في الفرق التخصصية"
      }
    ],
    "image": "/images/events/open-day-01.webp",
    "time": "09:30",
    "legacyId": "open-day-2026",
    "series": "welcome-day"
  },
  {
    "id": "CRAAG",
    "date": "2026-08-12",
    "season": "2026-2027",
    "type": "flagship",
    "title": {
      "en": "Partial Solar Eclipse Public Observation with CRAAG Observatory",
      "fr": "Observation publique de l’éclipse solaire avec le CRAAG",
      "ar": "رصد الكسوف الشمسي الجزئي بسيدي فرج بالشراكة مع CRAAG"
    },
    "place": {
      "en": "Sidi Fredj · Algiers",
      "fr": "Sidi Fredj · Alger",
      "ar": "سيدي فرج · الجزائر"
    },
    "summary": {
      "en": "Joint public observation mission led by CRAAG astrophysicists and Quanta members using certified solar filters, educational eclipse glasses, and live orbital mechanics lectures at Sidi Fredj.",
      "fr": "Observation publique organisée en partenariat officiel avec le CRAAG : télescopes équipés de filtres solaires certifiés, lunettes distribuées et vulgarisation scientifique.",
      "ar": "فعالية رصد فلكي كبرى بالشراكة الرسمية مع مركز البحث في علم الفلك CRAAG، تخللتها تلسكوبات بفالتر شمسية معتمدة وتوزيع نظارات الكسوف وشروحات حول ميكانيكا الأجرام."
    },
    "highlights": [
      {
        "en": "Official CRAAG Research Center partnership",
        "fr": "Partenariat officiel CRAAG",
        "ar": "شراكة رسمية مع مركز الأبحاث الفلكية CRAAG"
      },
      {
        "en": "Certified solar telescopes & hundreds of visitors",
        "fr": "Télescopes solaires certifiés & grand public",
        "ar": "رصد حي وتوزيع نظارات الكسوف لمئات الزوار"
      }
    ],
    "image": "/images/sidifredj.jpg",
    "time": "16:00",
    "legacyId": "CRAAG",
    "gallery": [
      "/images/sidifredj.jpg",
      "/activities/CRAAG/01.webp",
      "/activities/CRAAG/02.webp",
      "/activities/CRAAG/dossier-04.webp",
      "/activities/CRAAG/dossier-05.webp"
    ]
  },
  {
    "id": "2026-07-advanced-crochet-amigurumi-pattern-desig",
    "date": "2026-07-23",
    "season": "2025-2026",
    "type": "workshop",
    "title": {
      "en": "Advanced Crochet & Amigurumi Pattern Design (Part 2)",
      "fr": "Atelier crochet avancé & amigurumi (Partie 2)",
      "ar": "ورشة فن الكروشيه المتقدم وحياكة المجسمات (الجزء الثاني)"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم"
    },
    "image": "/activities/2026-07-advanced-crochet-amigurumi-pattern-desig/01.webp",
    "gallery": [
      "/activities/2026-07-advanced-crochet-amigurumi-pattern-desig/01.webp",
      "/activities/2026-07-advanced-crochet-amigurumi-pattern-desig/02.webp",
      "/activities/2026-07-advanced-crochet-amigurumi-pattern-desig/03.webp",
      "/activities/2026-07-advanced-crochet-amigurumi-pattern-desig/04.webp",
      "/activities/2026-07-advanced-crochet-amigurumi-pattern-desig/05.webp"
    ]
  },
  {
    "id": "2026-07-quanta-summer-camp-3-12-functional-proto",
    "date": "2026-07-16",
    "season": "2025-2026",
    "type": "flagship",
    "title": {
      "en": "Quanta Summer Camp 3 — 12 Functional Prototypes Juried National Expo",
      "fr": "Summer Camp 3 — Jury final des 12 prototypes fonctionnels",
      "ar": "المعرض الختامي للمخيم الصيفي 3 وتحكيم 12 نموذجاً أولياً وظيفياً"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم"
    },
    "image": "/activities/2026-07-quanta-summer-camp-3-12-functional-proto/01.webp",
    "series": "summer-camp",
    "gallery": [
      "/activities/2026-07-quanta-summer-camp-3-12-functional-proto/01.webp",
      "/activities/2026-07-quanta-summer-camp-3-12-functional-proto/02.webp",
      "/activities/2026-07-quanta-summer-camp-3-12-functional-proto/03.webp"
    ]
  },
  {
    "id": "QSSC3",
    "date": "2026-07-06",
    "season": "2025-2026",
    "type": "flagship",
    "title": {
      "en": "Quanta Summer Camp 3 — Robotics, Environmental IoT & 3D Fabrication Labs",
      "fr": "Summer Camp 3 — Robotique embarquée, IoT & impression 3D",
      "ar": "المخيم الصيفي 3 — مسارات الروبوتيك المضمنة وIoT والتصنيع ثلاثي الأبعاد"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم"
    },
    "summary": {
      "en": "Ten intensive days (>60 training hours) guiding 80+ students and 12 faculty trainers across four parallel engineering tracks: Embedded Robotics, AI & Data Science, Scientific Writing, and Rapid 3D Prototyping — culminating in 12 working prototypes.",
      "fr": "Dix jours immersifs (>60 h) réunissant plus de 80 étudiants et 12 encadreurs autour de la robotique embarquée, de l’IA, de la recherche et du prototypage rapide : 12 prototypes présentés.",
      "ar": "عشرة أيام من التكوين التطبيقي (+60 ساعة تدريبية) بمشاركة أكثر من 80 طالباً و12 مؤطراً في أربعة مسارات: الروبوتيك، الذكاء الاصطناعي، البحث العلمي والتصنيع الرقمي، وتُوّجت بـ 12 نموذجاً أولياً وظيفياً."
    },
    "highlights": [
      {
        "en": "12 working hardware & biotech prototypes delivered",
        "fr": "12 prototypes fonctionnels présentés au jury",
        "ar": "تتويج 12 نموذجاً أولياً وظيفياً أمام لجنة الخبراء"
      },
      {
        "en": "60+ hands-on lab & prototyping hours",
        "fr": "Plus de 60 heures de laboratoire et fabrication",
        "ar": "أزيد من 60 ساعة من الورشات والمخابر التطبيقية"
      }
    ],
    "image": "/images/qssc3.jpg",
    "time": "09:00 · 10 days",
    "legacyId": "QSSC3",
    "series": "summer-camp"
  },
  {
    "id": "2026-06-spdfs-journee-scientifique-resolution-12",
    "date": "2026-06-28",
    "season": "2025-2026",
    "type": "conference",
    "title": {
      "en": "SPDFS Journée Scientifique & Resolution 1275 Startup Pitch Expo",
      "fr": "Journée scientifique SPDFS : projets innovants & Arrêté 1275",
      "ar": "اليوم العلمي لعرض مشاريع التخرج ووسم مؤسسة ناشئة (قرار 1275)"
    },
    "place": {
      "en": "Dar El-Dhaka (DAI)",
      "fr": "Maison de l’IA (DAI)",
      "ar": "دار الذكاء الاصطناعي"
    },
    "image": ""
  },
  {
    "id": "WTP",
    "date": "2026-06-15",
    "season": "2025-2026",
    "type": "flagship",
    "title": {
      "en": "Week to Peak 2nd Ed.: 4-Day Generative AI Training Week",
      "fr": "Week to Peak (2e éd.) : semaine IA générative",
      "ar": "أسبوع الذكاء الاصطناعي التوليدي Week to Peak (4 ورشات تطبيقية)"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم"
    },
    "summary": {
      "en": "Four-track applied AI curriculum across June 15–20: Creative Design with AI, Prompt Engineering, AI in Academic Research, and AI-Accelerated Software Coding.",
      "fr": "Formation intensive en 4 axes (15–20 juin) : Design assisté par IA, Prompt Engineering, IA pour la recherche académique et développement logiciel assisté.",
      "ar": "أربع ورشات تطبيقية متسلسلة من 15 إلى 20 جوان: التصميم بالذكاء الاصطناعي، هندسة الأوامر، البحث العلمي وتحليل المقالات، والبرمجة الذكية."
    },
    "highlights": [
      {
        "en": "4 structured daily AI tracks",
        "fr": "4 journées pratiques thématiques",
        "ar": "4 مسارات تطبيقية مكثفة"
      },
      {
        "en": "Prompting, paper analysis & smart coding",
        "fr": "Prompting, synthèse documentaire & code",
        "ar": "هندسة الأوامر، تلخيص الأبحاث والبرمجة"
      }
    ],
    "image": "/activities/WTP/01.webp",
    "time": "10:00 · 4 days",
    "legacyId": "WTP",
    "series": "week-to-peak"
  },
  {
    "id": "2026-05-material-sciences-sm-specialization-orie",
    "date": "2026-05-06",
    "season": "2025-2026",
    "type": "community",
    "title": {
      "en": "Material Sciences (SM) Specialization Orientation & Zulfa Gathering",
      "fr": "Journée d’orientation Sciences de la Matière & Zulfa",
      "ar": "يوم التوجيه الأكاديمي لطلبة علوم المادة وملتقى زلفى القيمي"
    },
    "place": {
      "en": "DAI & Online",
      "fr": "DAI & En ligne",
      "ar": "دار الذكاء الاصطناعي وعن بُعد"
    },
    "image": "/activities/2026-05-material-sciences-sm-specialization-orie/01.webp"
  },
  {
    "id": "2026-05-data-biology-symposium-genomics-ai-with-",
    "date": "2026-05-02",
    "season": "2025-2026",
    "type": "conference",
    "title": {
      "en": "Data Biology Symposium: Genomics AI with Data Science Club",
      "fr": "Colloque Data Biology : IA génomique & bio-informatique",
      "ar": "ملتقى بيولوجيا البيانات والمعلوماتية الحيوية بشراكة Data Science Club"
    },
    "place": {
      "en": "Amphi Ibn Baatouch",
      "fr": "Amphi Ibn Baatouch",
      "ar": "مدرج ابن بعطوش"
    },
    "image": ""
  },
  {
    "id": "2026-05-handicrafts-creative-crochet-wellness-wo",
    "date": "2026-05-02",
    "season": "2025-2026",
    "type": "workshop",
    "title": {
      "en": "Handicrafts & Creative Crochet Wellness Workshop (Part 1)",
      "fr": "Atelier créatif crochet & gestion du stress (Partie 1)",
      "ar": "ورشة تعليم فن الكروشيه والأعمال اليدوية (الجزء الأول)"
    },
    "place": {
      "en": "Faculty Library",
      "fr": "Bibliothèque Faculté",
      "ar": "مكتبة كلية العلوم"
    },
    "image": "/activities/2026-05-handicrafts-creative-crochet-wellness-wo/01.webp"
  },
  {
    "id": "RTS",
    "date": "2026-04-20",
    "season": "2025-2026",
    "type": "flagship",
    "title": {
      "en": "Race To Space 4 (Days 1–2): 150+ Participants, CRAAG & ARA Telescopes",
      "fr": "Race To Space 4 : 2 jours d’astrophysique (150+ participants)",
      "ar": "تظاهرة سباق نحو الفضاء 4 — الحدث الفلكي الأبرز بشراكة CRAAG وARA"
    },
    "place": {
      "en": "Ibn Baatouch & Letters Block",
      "fr": "Ibn Baatouch & Complexe Lettres",
      "ar": "ابن بعطوش ومجمع الحروف"
    },
    "summary": {
      "en": "Algiers’ flagship student space gathering attracting 150+ participants for two days of lectures and hands-on satellite tracking with CRAAG researchers and Algerian Radio Amateurs (ARA).",
      "fr": "Rendez-vous phare d’astrophysique réunissant plus de 150 participants autour de conférences CRAAG, suivi orbital (LEO/MEO/GEO) et atelier télécoms avec l’ARA.",
      "ar": "التظاهرة الفلكية الأبرز بالعاصمة بحضور أزيد من 150 طالباً وباحثاً على مدار يومين، بمحاضرات خبراء CRAAG وجمعية هواة اللاسلكي ARA وورشات المدارات الفضائية والرصد بالتلسكوب."
    },
    "highlights": [
      {
        "en": "150+ students & researchers · 2 full days",
        "fr": "150+ participants · 2 journées complètes",
        "ar": "150+ طالب وباحث على مدار يومين"
      },
      {
        "en": "Partnered with CRAAG & ARA",
        "fr": "En partenariat avec CRAAG et ARA",
        "ar": "شراكة مع مركز CRAAG وجمعية ARA"
      }
    ],
    "image": "/images/RTS4.jpeg",
    "time": "09:00",
    "legacyId": "RTS",
    "series": "race-to-space",
    "gallery": [
      "/images/RTS4.jpeg",
      "/activities/RTS/dossier-02.webp",
      "/activities/RTS/dossier-03.webp"
    ]
  },
  {
    "id": "2026-04-pfe-thesis-preparation-workshop-latex-zo",
    "date": "2026-04-18",
    "season": "2025-2026",
    "type": "workshop",
    "title": {
      "en": "PFE Thesis Preparation Workshop: LaTeX, Zotero & Defense Craft",
      "fr": "Atelier PFE : rédaction LaTeX, Zotero & soutenance",
      "ar": "ورشة التحضير المنهجي لمذكرات التخرج PFE وبرمجية LaTeX"
    },
    "place": {
      "en": "Faculty Library",
      "fr": "Bibliothèque Faculté",
      "ar": "مكتبة كلية العلوم"
    },
    "image": "/activities/2026-04-pfe-thesis-preparation-workshop-latex-zo/01.webp"
  },
  {
    "id": "2026-04-academic-orientation-stand-discover-with",
    "date": "2026-04-18",
    "season": "2025-2026",
    "type": "community",
    "title": {
      "en": "Academic Orientation Stand (Discover with Teryaq) for Olympiad Youth",
      "fr": "Orientation académique au Lycée National de Mathématiques",
      "ar": "الجناح التوجيهي النخبوي في الثانوية الوطنية للرياضيات بالقبة"
    },
    "place": {
      "en": "National Math High School · Kouba",
      "fr": "Lycée National de Maths · Kouba",
      "ar": "الثانوية الوطنية للرياضيات · القبة"
    },
    "image": "/activities/2026-04-academic-orientation-stand-discover-with/01.webp",
    "gallery": [
      "/activities/2026-04-academic-orientation-stand-discover-with/01.webp",
      "/activities/2026-04-academic-orientation-stand-discover-with/02.webp",
      "/activities/2026-04-academic-orientation-stand-discover-with/03.webp",
      "/activities/2026-04-academic-orientation-stand-discover-with/04.webp",
      "/activities/2026-04-academic-orientation-stand-discover-with/05.webp"
    ]
  },
  {
    "id": "2026-04-national-science-day-interactive-exhibit",
    "date": "2026-04-16",
    "season": "2025-2026",
    "type": "conference",
    "title": {
      "en": "National Science Day Interactive Exhibition (4th Quanta Anniversary)",
      "fr": "Exposition Journée du Savoir & 4e anniversaire du club",
      "ar": "المعرض العلمي التفاعلي تخليداً ليوم العلم الوطني (16 أفريل)"
    },
    "place": {
      "en": "Faculty Courtyard",
      "fr": "Esplanade Faculté",
      "ar": "ساحة كلية العلوم"
    },
    "image": "/activities/2026-04-national-science-day-interactive-exhibit/01.webp"
  },
  {
    "id": "2026-04-relex-tour-at-usthb-quanta-talks-on-mars",
    "date": "2026-04-08",
    "season": "2025-2026",
    "type": "talks",
    "title": {
      "en": "Relex Tour at USTHB & Quanta Talks on Mars Probes & Space Tech",
      "fr": "Tournée Relex à l’USTHB & Quanta Talks Astrotech",
      "ar": "جولة Relex الترويجية بـ USTHB وحوارات تقنيات الفضاء والمريخ"
    },
    "place": {
      "en": "USTHB & Quanta HQ",
      "fr": "USTHB & Club",
      "ar": "جامعة USTHB ومقر النادي"
    },
    "image": "/activities/2026-04-relex-tour-at-usthb-quanta-talks-on-mars/01.webp",
    "series": "quanta-talks"
  },
  {
    "id": "2026-04-huawei-ict-academy-honorary-recognition-",
    "date": "2026-04-05",
    "season": "2025-2026",
    "type": "community",
    "title": {
      "en": "Huawei ICT Academy Honorary Recognition Shield (ICT Ambassadors)",
      "fr": "Trophée d’honneur Huawei ICT Ambassadors",
      "ar": "تكريم نادي كوانتا بدرع التميز كسفير متميز لشركة Huawei ICT"
    },
    "place": {
      "en": "Huawei Algeria HQ",
      "fr": "Siège Huawei Algérie",
      "ar": "مقر شركة Huawei الجزائر"
    },
    "image": "/activities/2026-04-huawei-ict-academy-honorary-recognition-/01.webp",
    "gallery": [
      "/activities/2026-04-huawei-ict-academy-honorary-recognition-/01.webp",
      "/activities/2026-04-huawei-ict-academy-honorary-recognition-/dossier-02.webp"
    ]
  },
  {
    "id": "2026-04-spring-rise-summit-day-2-agile-leadershi",
    "date": "2026-04-01",
    "season": "2025-2026",
    "type": "flagship",
    "title": {
      "en": "Spring Rise Summit Day 2: Agile Leadership & Conflict Resolution",
      "fr": "Spring Rise Jour 2 : Leadership Agile & gestion d’équipe",
      "ar": "ملتقى Spring Rise التكويني — اليوم 2: القيادة والعمل الجماعي"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم"
    },
    "image": "/activities/2026-04-spring-rise-summit-day-2-agile-leadershi/01.webp",
    "gallery": [
      "/activities/2026-04-spring-rise-summit-day-2-agile-leadershi/01.webp",
      "/activities/2026-04-spring-rise-summit-day-2-agile-leadershi/02.webp"
    ]
  },
  {
    "id": "2026-03-spring-rise-summit-day-1-design-intro-cy",
    "date": "2026-03-31",
    "season": "2025-2026",
    "type": "flagship",
    "title": {
      "en": "Spring Rise Summit Day 1: Design, Intro Cybersecurity & Web",
      "fr": "Spring Rise Jour 1 : Design, Cybersécurité & Web",
      "ar": "ملتقى Spring Rise التكويني — اليوم 1: المهارات التقنية (3 مسارات)"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم"
    },
    "image": "/activities/2026-03-spring-rise-summit-day-1-design-intro-cy/01.webp"
  },
  {
    "id": "2026-03-full-stack-web-development-workshop-html",
    "date": "2026-03-25",
    "season": "2025-2026",
    "type": "workshop",
    "title": {
      "en": "Full-Stack Web Development Workshop: HTML5, CSS3, JS & APIs",
      "fr": "Atelier Développement Web Full-Stack : bases & APIs",
      "ar": "ورشة أساسيات وتقنيات تطوير مواقع الويب الحديثة Full-Stack"
    },
    "place": {
      "en": "Online",
      "fr": "En ligne",
      "ar": "عن بُعد"
    },
    "image": "/activities/2026-03-full-stack-web-development-workshop-html/01.webp"
  },
  {
    "id": "iftar",
    "date": "2026-03-21",
    "season": "2025-2026",
    "type": "community",
    "title": {
      "en": "Faculty Community Iftar Banquet & Pre-Iftar Trivia",
      "fr": "Iftar communautaire de la Faculté des Sciences",
      "ar": "الإفطار الجماعي التضامني لمئات الطلبة والأساتذة والعمال"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم"
    },
    "summary": {
      "en": "Organized in coordination with the Deanship and sister scientific clubs, gathering hundreds of students, resident scholars, faculty professors, and staff around one Ramadan table preceded by intellectual trivia.",
      "fr": "Organisé avec le décanat et les clubs partenaires, réunissant des centaines d’étudiants, professeurs et personnels autour d’un dîner solidaire et de jeux scientifiques.",
      "ar": "مائدة إفطار جماعي كبرى بالتنسيق مع عمادة الكلية والأندية الشقيقة جمعت مئات الطلبة والأساتذة والعمال في أجواء أخوية تخللتها مسابقات علمية وثقافية."
    },
    "highlights": [
      {
        "en": "Joint Deanship & inter-club organization",
        "fr": "Co-organisé avec le décanat et les clubs",
        "ar": "تنظيم مشترك مع العمادة وأندية الكلية"
      },
      {
        "en": "Hundreds of students, resident learners & faculty",
        "fr": "Des centaines d’étudiants et enseignants réunis",
        "ar": "مئات الطلبة والأساتذة حول مائدة واحدة"
      }
    ],
    "image": "/images/iftar.jpeg",
    "time": "17:30",
    "legacyId": "iftar",
    "gallery": [
      "/images/iftar.jpeg",
      "/activities/iftar/01.webp"
    ],
    "series": "iftar"
  },
  {
    "id": "2026-03-international-pi-day-celebration-day-exp",
    "date": "2026-03-14",
    "season": "2025-2026",
    "type": "conference",
    "title": {
      "en": "International Pi Day Celebration (π Day Expo)",
      "fr": "Exposition Journée Internationale de π (3,14)",
      "ar": "المعرض التفاعلي لإحياء اليوم العالمي للعدد باي (π)"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم"
    },
    "image": "/activities/2026-03-international-pi-day-celebration-day-exp/01.webp",
    "gallery": [
      "/activities/2026-03-international-pi-day-celebration-day-exp/01.webp",
      "/activities/2026-03-international-pi-day-celebration-day-exp/02.webp"
    ]
  },
  {
    "id": "2026-02-mental-arithmetic-rapid-mathematical-cal",
    "date": "2026-02-28",
    "season": "2025-2026",
    "type": "workshop",
    "title": {
      "en": "Mental Arithmetic & Rapid Mathematical Calculation Workshop",
      "fr": "Atelier calcul mental et rapidité mathématique",
      "ar": "ورشة تقنيات الحساب الذهني وسرعة البديهة الرياضية"
    },
    "place": {
      "en": "Faculty Library",
      "fr": "Bibliothèque Faculté",
      "ar": "مكتبة كلية العلوم"
    },
    "image": "/activities/2026-02-mental-arithmetic-rapid-mathematical-cal/01.webp"
  },
  {
    "id": "2026-02-inter-club-swiss-system-chess-championsh",
    "date": "2026-02-17",
    "season": "2025-2026",
    "type": "competition",
    "title": {
      "en": "Inter-Club Swiss-System Chess Championship",
      "fr": "Championnat inter-clubs d’échecs (système suisse)",
      "ar": "بطولة الشطرنج الفكرية الطلابية وفق النظام السويسري"
    },
    "place": {
      "en": "Faculty Clubs Wing",
      "fr": "Espace des clubs",
      "ar": "مقر الأندية — كلية العلوم"
    },
    "image": "/activities/2026-02-inter-club-swiss-system-chess-championsh/01.webp"
  },
  {
    "id": "2026-02-quanta-ctf-promotional-pre-challenge-awa",
    "date": "2026-02-12",
    "season": "2025-2026",
    "type": "flagship",
    "title": {
      "en": "Quanta CTF Promotional & Pre-Challenge Awareness Booth",
      "fr": "Stand préparatoire Quanta CTF",
      "ar": "الجناح الترويجي والتحسيسي لمسابقة الأمن السيبراني CTF"
    },
    "place": {
      "en": "Letters Complex · Algiers 1",
      "fr": "Bloc des Lettres",
      "ar": "مجمع الحروف"
    },
    "image": "/activities/2026-02-quanta-ctf-promotional-pre-challenge-awa/01.webp",
    "series": "quanta-ctf"
  },
  {
    "id": "hackathon",
    "date": "2026-02-12",
    "season": "2025-2026",
    "type": "flagship",
    "title": {
      "en": "Quanta CTF Competition — 24-Hour Advanced Cybersecurity Marathon",
      "fr": "Quanta CTF — Compétition Cybersécurité 24 h non-stop",
      "ar": "المنافسة التقنية الكبرى للأمن السيبراني Quanta CTF (24 ساعة)"
    },
    "place": {
      "en": "Central Library (BUA)",
      "fr": "Bibliothèque Centrale",
      "ar": "المكتبة المركزية"
    },
    "summary": {
      "en": "Algiers 1’s largest student cybersecurity marathon: 24 continuous hours inside the Central Library spanning Web Exploitation, Reverse Engineering, Cryptography, Digital Forensics, and Binary Pwn on dedicated cloud infrastructure.",
      "fr": "Marathon de cybersécurité de 24 heures non-stop à la Bibliothèque Centrale couvrant Web Exploitation, Reverse Engineering, Cryptographie, Forensics et Binary Exploitation.",
      "ar": "أضخم منافسة أمن سيبراني بالجامعة على مدار 24 ساعة متواصلة بالمكتبة المركزية في تحديات أمن الويب، الهندسة العكسية، التشفير، التحليل الجنائي الرقمي واختبار الثغرات."
    },
    "highlights": [
      {
        "en": "24 hours continuous · 5 technical categories",
        "fr": "24 h continues · 5 catégories techniques",
        "ar": "24 ساعة برمجة متواصلة · 5 محاور تقنية"
      },
      {
        "en": "Cloud scoring infrastructure & mentorship",
        "fr": "Plateforme cloud dédiée & mentorat technique",
        "ar": "منصة تحكيم سحابية وتأطير تقني متواصل"
      }
    ],
    "image": "/images/ctf.jpeg",
    "time": "09:00 · 24h",
    "legacyId": "hackathon",
    "gallery": [
      "/images/ctf.jpeg",
      "/activities/hackathon/01.webp",
      "/activities/hackathon/dossier-03.webp"
    ],
    "series": "quanta-ctf"
  },
  {
    "id": "2026-02-semester-2-interactive-promotional-stand",
    "date": "2026-02-09",
    "season": "2025-2026",
    "type": "community",
    "title": {
      "en": "Semester 2 Interactive Promotional Stands",
      "fr": "Stands interactifs du second semestre",
      "ar": "الأجنحة التعريفية التفاعلية لاستقطاب طلبة السداسي الثاني"
    },
    "place": {
      "en": "Faculty Lobby · Algiers 1",
      "fr": "Hall Faculté · Alger 1",
      "ar": "بهو كلية العلوم"
    },
    "image": "/activities/2026-02-semester-2-interactive-promotional-stand/01.webp",
    "gallery": [
      "/activities/2026-02-semester-2-interactive-promotional-stand/01.webp",
      "/activities/2026-02-semester-2-interactive-promotional-stand/02.webp"
    ]
  },
  {
    "id": "2026-02-how-it-works-90-second-science-communica",
    "date": "2026-02-04",
    "season": "2025-2026",
    "type": "competition",
    "title": {
      "en": "How It Works: 90-Second Science Communication Challenge",
      "fr": "Concours How It Works : vulgarisation en 90 secondes",
      "ar": "تحدي تبسيط العلوم في 90 ثانية (How It Works)"
    },
    "place": {
      "en": "Amphi Ibn Baatouch",
      "fr": "Amphi Ibn Baatouch",
      "ar": "مدرج ابن بعطوش"
    },
    "image": "/activities/2026-02-how-it-works-90-second-science-communica/01.webp"
  },
  {
    "id": "2026-01-ruba-al-noufus-camp-semester-prep-rajab-",
    "date": "2026-01-10",
    "season": "2025-2026",
    "type": "community",
    "title": {
      "en": "Ruba Al-Noufus Camp: Semester Prep (Rajab, Sha’ban, Ramadan)",
      "fr": "Camp éducatif Ruba Al-Noufus (S2)",
      "ar": "مخيم رُبى النفوس التربوي لمرافقة الطلبة في السداسي الثاني"
    },
    "place": {
      "en": "Online",
      "fr": "En ligne",
      "ar": "عن بُعد"
    },
    "image": "/activities/2026-01-ruba-al-noufus-camp-semester-prep-rajab-/01.webp"
  },
  {
    "id": "2025-12-cybersecurity-workshop-how-to-stay-safe-",
    "date": "2025-12-16",
    "season": "2025-2026",
    "type": "workshop",
    "title": {
      "en": "Cybersecurity Workshop: How to Stay Safe Online & Anti-Phishing",
      "fr": "Atelier Cybersécurité : How to Stay Safe Online",
      "ar": "ورشة الأمن السيبراني وتقنيات الحماية الرقمية ومكافحة التصيد"
    },
    "place": {
      "en": "Faculty Library",
      "fr": "Bibliothèque Faculté",
      "ar": "مكتبة كلية العلوم"
    },
    "image": "/activities/2025-12-cybersecurity-workshop-how-to-stay-safe-/01.webp"
  },
  {
    "id": "2025-12-hospital-blood-donation-campaign-100-uni",
    "date": "2025-12-14",
    "season": "2025-2026",
    "type": "community",
    "title": {
      "en": "Hospital Blood Donation Campaign (>100 units) & Medical Checkups",
      "fr": "Don du sang (>100 poches) & dépistages gratuits",
      "ar": "حملة التبرع بالدم (>100 كيس دم) وركن التحاليل الطبية"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم · جامعة الجزائر 1"
    },
    "image": ""
  },
  {
    "id": "astro",
    "date": "2025-12-13",
    "season": "2025-2026",
    "type": "flagship",
    "title": {
      "en": "Astrotech Camp at ESI: Space Data & Computational Booth",
      "fr": "Astrotech Camp à l’ESI : stand & atelier données spatiales",
      "ar": "المشاركة في مخيم Astrotech — ورشة وجناح علوم الفضاء"
    },
    "place": {
      "en": "ESI · Oued Smar",
      "fr": "ESI · Oued Smar",
      "ar": "المدرسة العليا للإعلام الآلي ESI"
    },
    "summary": {
      "en": "At the invitation of Astrotech Club (ESI), Quanta presented an interactive space-science booth and technical workshop bridging orbital astrophysics with Python algorithms and telemetry.",
      "fr": "Sur invitation d’Astrotech (ESI), Quanta a animé un stand interactif et un atelier reliant sciences spatiales, algorithmes et traitement de données.",
      "ar": "تلبية لدعوة نادي Astrotech بالمدرسة العليا للإعلام الآلي، قدّم نادي كوانتا جناحاً تفاعلياً وورشة تطبيقية تربط علوم الفضاء بخوارزميات تحليل البيانات."
    },
    "highlights": [
      {
        "en": "Cross-campus Algiers 1 × ESI collaboration",
        "fr": "Coopération inter-établissements Alger 1 × ESI",
        "ar": "تعاون أكاديمي بين جامعة الجزائر 1 وESI"
      }
    ],
    "image": "",
    "time": "09:30",
    "legacyId": "astro"
  },
  {
    "id": "Wissam",
    "date": "2025-12-10",
    "season": "2025-2026",
    "type": "flagship",
    "title": {
      "en": "Wissam Al-Alim 16th Edition — Guest of Honour",
      "fr": "Wissam Al-Alim (16e éd.) — Invité d’honneur",
      "ar": "ضيوف شرف في الطبعة 16 من وسام العالم الجزائري"
    },
    "place": {
      "en": "Cultural Center · Algiers",
      "fr": "Centre Culturel · Alger",
      "ar": "المركز الثقافي · الجزائر"
    },
    "summary": {
      "en": "Quanta Scientific Club attended as official Guests of Honour at the 16th national Wissam Al-Alim ceremony honoring pioneering Algerian scholars and connecting youth science clubs with research laureates.",
      "fr": "Représentation officielle en qualité d’invités d’honneur lors de la 16e cérémonie nationale Wissam Al-Alim récompensant les chercheurs algériens.",
      "ar": "تلبية دعوة رسمية للمشاركة كضيوف شرف في الطبعة السادسة عشرة لفعالية وسام العالم الجزائري لتكريم القامات العلمية الوطنية وتعزيز التواصل مع جيل الشباب."
    },
    "highlights": [
      {
        "en": "16th Edition national scholarly tribute",
        "fr": "16e édition de distinction académique",
        "ar": "حضور رسمي متواصل منذ النسخة الأولى للنادي"
      }
    ],
    "image": "/activities/Wissam/04.webp",
    "time": "10:00",
    "legacyId": "Wissam",
    "gallery": [
      "/activities/Wissam/04.webp",
      "/activities/Wissam/01.webp",
      "/activities/Wissam/02.webp",
      "/activities/Wissam/03.webp"
    ]
  },
  {
    "id": "2025-12-educational-lecture-resilience-psycholog",
    "date": "2025-12-09",
    "season": "2025-2026",
    "type": "talks",
    "title": {
      "en": "Educational Lecture: Resilience & Psychological Balance",
      "fr": "Conférence d’accompagnement : résilience & équilibre",
      "ar": "محاضرة توجيهية: معينات على الثبات والتوازن النفسي"
    },
    "place": {
      "en": "Faculty Library · El-Ikhaa Hall",
      "fr": "Bibliothèque Faculté",
      "ar": "مكتبة كلية العلوم"
    },
    "image": "/activities/2025-12-educational-lecture-resilience-psycholog/01.webp"
  },
  {
    "id": "2025-12-seed2-2-0-student-forum-with-ast-sanad-f",
    "date": "2025-12-06",
    "season": "2025-2026",
    "type": "conference",
    "title": {
      "en": "SEED2 2.0 Student Forum (with AST) — SANAD & FC Map Exhibition",
      "fr": "Forum national SEED2 2.0 : exposition SANAD & FC Map",
      "ar": "ملتقى الأندية SEED2 2.0 وعرض مشاريع سند وخرائط الكلية"
    },
    "place": {
      "en": "Sidi Abdellah Tech Pole",
      "fr": "Pôle Technologique Sidi Abdellah",
      "ar": "القطب التكنولوجي سيدي عبد الله"
    },
    "image": ""
  },
  {
    "id": "2025-12-food-science-applied-haccp-quality-syste",
    "date": "2025-12-06",
    "season": "2025-2026",
    "type": "workshop",
    "title": {
      "en": "Food Science & Applied HACCP Quality Systems Workshop",
      "fr": "Atelier Sciences alimentaires & normes HACCP",
      "ar": "ورشة سلامة الغذاء ونظام الجودة التطبيقي HACCP"
    },
    "place": {
      "en": "Faculty Library",
      "fr": "Bibliothèque Faculté",
      "ar": "مكتبة كلية العلوم"
    },
    "image": "/activities/2025-12-food-science-applied-haccp-quality-syste/01.webp"
  },
  {
    "id": "2025-12-mecaday-participation-with-mecaholics-me",
    "date": "2025-12-03",
    "season": "2025-2026",
    "type": "community",
    "title": {
      "en": "MecaDay Participation with Mecaholics (Mechatronics & Arduino)",
      "fr": "MecaDay à l’ENSTA avec Mecaholics",
      "ar": "المشاركة في تظاهرة MecaDay مع نادي Mecaholics"
    },
    "place": {
      "en": "ENSTA · Dergana",
      "fr": "ENSTA · Dergana",
      "ar": "المدرسة الوطنية العليا للتكنولوجيا ENSTA"
    },
    "image": ""
  },
  {
    "id": "2025-11-archibenevole-collaboration-blue-novembe",
    "date": "2025-11-27",
    "season": "2025-2026",
    "type": "community",
    "title": {
      "en": "ArchiBenevole Collaboration: Blue November Men’s Health Stand",
      "fr": "Collaboration ArchiBenevole : Novembre Bleu",
      "ar": "شراكة مع نادي ArchiBenevole لحملة التوعية الصحية"
    },
    "place": {
      "en": "Architecture Department",
      "fr": "Département d’Architecture",
      "ar": "قسم الهندسة المعمارية"
    },
    "image": "/activities/2025-11-archibenevole-collaboration-blue-novembe/01.webp",
    "gallery": [
      "/activities/2025-11-archibenevole-collaboration-blue-novembe/01.webp",
      "/activities/2025-11-archibenevole-collaboration-blue-novembe/02.webp",
      "/activities/2025-11-archibenevole-collaboration-blue-novembe/03.webp"
    ]
  },
  {
    "id": "2025-11-huawei-ict-academy-conferences-cloud-5g-",
    "date": "2025-11-25",
    "season": "2025-2026",
    "type": "conference",
    "title": {
      "en": "Huawei ICT Academy Conferences: Cloud, 5G & AI Certifications",
      "fr": "Conférences Huawei ICT Academy : Cloud, 5G & IA",
      "ar": "مؤتمرات أكاديمية هواوي Huawei ICT Academy للشهادات الدولية"
    },
    "place": {
      "en": "Dar El-Dhaka (DAI)",
      "fr": "Maison de l’IA (DAI)",
      "ar": "دار الذكاء الاصطناعي — كلية العلوم"
    },
    "image": "/activities/2025-11-huawei-ict-academy-conferences-cloud-5g-/01.webp"
  },
  {
    "id": "2025-11-sponsoring-workshop-advanced-negotiation",
    "date": "2025-11-25",
    "season": "2025-2026",
    "type": "workshop",
    "title": {
      "en": "Sponsoring Workshop — Advanced Negotiation Simulation (Part 2)",
      "fr": "Atelier Sponsoring — Négociation avancée (Partie 2)",
      "ar": "ورشة الرعاية وبناء الشراكات — التفاوض المتقدم (الجزء الثاني)"
    },
    "place": {
      "en": "Faculty Library",
      "fr": "Bibliothèque Faculté",
      "ar": "مكتبة كلية العلوم"
    },
    "image": "/activities/2025-11-sponsoring-workshop-advanced-negotiation/01.webp"
  },
  {
    "id": "2025-11-pixelio-professional-graphic-design-cmyk",
    "date": "2025-11-22",
    "season": "2025-2026",
    "type": "workshop",
    "title": {
      "en": "Pixelio Professional Graphic Design & CMYK Prepress Program",
      "fr": "Formation Design graphique & prépresse chez Pixelio",
      "ar": "دورة تكوينية ميدانية في التصميم والطباعة بشراكة Pixelio"
    },
    "place": {
      "en": "Pixelio Headquarters",
      "fr": "Siège Pixelio Design & Print",
      "ar": "مقر شركة Pixelio"
    },
    "image": "/activities/2025-11-pixelio-professional-graphic-design-cmyk/01.webp"
  },
  {
    "id": "2025-11-pink-october-blue-november-health-campai",
    "date": "2025-11-18",
    "season": "2025-2026",
    "type": "community",
    "title": {
      "en": "Pink October & Blue November Health Campaign with Physicians",
      "fr": "Campagne Octobre Rose & Novembre Bleu",
      "ar": "اليوم التوعوي الصحي الشامل: أكتوبر الوردي ونوفمبر الأزرق"
    },
    "place": {
      "en": "Amphi Ibn Baatouch & Letters Block",
      "fr": "Amphi Ibn Baatouch & Bloc Lettres",
      "ar": "مدرج ابن بعطوش ومجمع الحروف"
    },
    "image": "/activities/2025-11-pink-october-blue-november-health-campai/01.webp",
    "gallery": [
      "/activities/2025-11-pink-october-blue-november-health-campai/01.webp",
      "/activities/2025-11-pink-october-blue-november-health-campai/02.webp",
      "/activities/2025-11-pink-october-blue-november-health-campai/03.webp",
      "/activities/2025-11-pink-october-blue-november-health-campai/dossier-04.webp",
      "/activities/2025-11-pink-october-blue-november-health-campai/dossier-05.webp",
      "/activities/2025-11-pink-october-blue-november-health-campai/dossier-06.webp"
    ]
  },
  {
    "id": "2025-11-radioactivity-dosimetry-nuclear-safety-w",
    "date": "2025-11-17",
    "season": "2025-2026",
    "type": "workshop",
    "title": {
      "en": "Radioactivity, Dosimetry & Nuclear Safety Workshop",
      "fr": "Atelier Radioactivité & sûreté nucléaire",
      "ar": "ورشة النشاط الإشعاعي والسالمة النووية وتطبيقاتها"
    },
    "place": {
      "en": "Central University Library",
      "fr": "Bibliothèque Universitaire",
      "ar": "مكتبة الجامعة"
    },
    "image": "/activities/2025-11-radioactivity-dosimetry-nuclear-safety-w/01.webp",
    "gallery": [
      "/activities/2025-11-radioactivity-dosimetry-nuclear-safety-w/01.webp",
      "/activities/2025-11-radioactivity-dosimetry-nuclear-safety-w/02.webp"
    ]
  },
  {
    "id": "2025-11-official-welcome-day-induction-team-inte",
    "date": "2025-11-15",
    "season": "2025-2026",
    "type": "community",
    "title": {
      "en": "Official Welcome Day: Induction & Team Integration",
      "fr": "Welcome Day officiel : accueil des nouveaux",
      "ar": "يوم الاستقبال الرسمي للأعضاء الجدد Welcome Day"
    },
    "place": {
      "en": "Amphi Ben Badis · Algiers 1",
      "fr": "Amphi Ben Badis · Alger 1",
      "ar": "مدرج بن باديس · كلية العلوم"
    },
    "image": "",
    "series": "welcome-day"
  },
  {
    "id": "2025-11-student-marketing-workshop-strategy-bran",
    "date": "2025-11-10",
    "season": "2025-2026",
    "type": "workshop",
    "title": {
      "en": "Student Marketing Workshop: Strategy & Brand Building",
      "fr": "Atelier Marketing & identité visuelle",
      "ar": "ورشة التسويق وصناعة الصورة الطلابية والهوية الرقمية"
    },
    "place": {
      "en": "Faculty Library",
      "fr": "Bibliothèque Faculté",
      "ar": "مكتبة كلية العلوم"
    },
    "image": "/activities/2025-11-student-marketing-workshop-strategy-bran/01.webp",
    "gallery": [
      "/activities/2025-11-student-marketing-workshop-strategy-bran/01.webp",
      "/activities/2025-11-student-marketing-workshop-strategy-bran/02.webp",
      "/activities/2025-11-student-marketing-workshop-strategy-bran/03.webp",
      "/activities/2025-11-student-marketing-workshop-strategy-bran/04.webp",
      "/activities/2025-11-student-marketing-workshop-strategy-bran/05.webp",
      "/activities/2025-11-student-marketing-workshop-strategy-bran/dossier-06.webp",
      "/activities/2025-11-student-marketing-workshop-strategy-bran/dossier-07.webp"
    ]
  },
  {
    "id": "2025-11-constitutive-general-assembly-roadmap-go",
    "date": "2025-11-05",
    "season": "2025-2026",
    "type": "community",
    "title": {
      "en": "Constitutive General Assembly: Roadmap & Governance Charter",
      "fr": "Assemblée Générale constitutive 2025–2026",
      "ar": "الجمعية العامة التأسيسية وعرض الهيكل التنظيمي"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم"
    },
    "image": ""
  },
  {
    "id": "2025-10-techwoman-event-with-meca-club-guest-of-",
    "date": "2025-10-30",
    "season": "2025-2026",
    "type": "community",
    "title": {
      "en": "TechWoman Event with MECA Club — Guest of Honour",
      "fr": "TechWoman (MECA Club) — Invité d’honneur",
      "ar": "المشاركة كضيوف شرف في فعالية TechWoman — نادي MECA"
    },
    "place": {
      "en": "USTHB · Bab Ezzouar",
      "fr": "USTHB · Bab Ezzouar",
      "ar": "جامعة باب الزوار USTHB"
    },
    "image": "/activities/2025-10-techwoman-event-with-meca-club-guest-of-/01.webp"
  },
  {
    "id": "2025-10-sponsoring-workshop-fundamentals-part-1",
    "date": "2025-10-28",
    "season": "2025-2026",
    "type": "workshop",
    "title": {
      "en": "Sponsoring Workshop — Fundamentals (Part 1)",
      "fr": "Atelier Sponsoring — Fondamentaux (Partie 1)",
      "ar": "ورشة الرعاية وبناء الشراكات (الجزء الأول)"
    },
    "place": {
      "en": "Faculty Library",
      "fr": "Bibliothèque Faculté",
      "ar": "مكتبة كلية العلوم"
    },
    "image": "/activities/2025-10-sponsoring-workshop-fundamentals-part-1/01.webp"
  },
  {
    "id": "2025-09-open-day-freshmen-guidance-stand",
    "date": "2025-09-27",
    "season": "2025-2026",
    "type": "community",
    "title": {
      "en": "Open Day Freshmen Guidance Stand",
      "fr": "Stand d’accueil des nouveaux étudiants",
      "ar": "الجناح التعريفي بالطلبة الجدد — الأبواب المفتوحة"
    },
    "place": {
      "en": "Faculty of Sciences · Algiers 1",
      "fr": "Faculté des Sciences · Alger 1",
      "ar": "كلية العلوم · جامعة الجزائر 1"
    },
    "image": "/activities/2025-09-open-day-freshmen-guidance-stand/01.webp",
    "gallery": [
      "/activities/2025-09-open-day-freshmen-guidance-stand/01.webp",
      "/activities/2025-09-open-day-freshmen-guidance-stand/02.webp"
    ],
    "series": "welcome-day"
  },
  {
    "id": "2025-09-fusion-2-0-real-algerians-3rd-place-best",
    "date": "2025-09-25",
    "season": "2025-2026",
    "type": "competition",
    "title": {
      "en": "Fusion 2.0 (Real Algerians) — 3rd Place Best Stand Award",
      "fr": "Fusion 2.0 (Real Algerians) — 3e prix Meilleur Stand",
      "ar": "المشاركة في فعالية Fusion 2.0 والتتويج بالمركز 3 كأفضل جناح"
    },
    "place": {
      "en": "Faculty of Medicine · Ziania",
      "fr": "Faculté de Médecine · Ziania",
      "ar": "كلية الطب · الزيانية"
    },
    "image": ""
  },
  {
    "id": "2025-09-quanta-talks-university-life-2",
    "date": "2025-09-19",
    "season": "2025-2026",
    "type": "talks",
    "title": {
      "en": "Quanta Talks: University Life 2",
      "fr": "Quanta Talks : Vie universitaire 2",
      "ar": "سلسلة حوارات كوانتا: الحياة الجامعية ومتطلباتها 2"
    },
    "place": {
      "en": "Online",
      "fr": "En ligne",
      "ar": "عن بُعد"
    },
    "image": "/activities/2025-09-quanta-talks-university-life-2/01.webp",
    "gallery": [
      "/activities/2025-09-quanta-talks-university-life-2/01.webp",
      "/activities/2025-09-quanta-talks-university-life-2/02.webp"
    ],
    "series": "quanta-talks"
  },
  {
    "id": "2025-09-on-the-threshold-of-university-ruba-al-n",
    "date": "2025-09-13",
    "season": "2025-2026",
    "type": "workshop",
    "title": {
      "en": "On the Threshold of University: Ruba Al-Noufus (7 days)",
      "fr": "Programme Ruba Al-Noufus (13–20 sept.)",
      "ar": "برنامج على عتبات الجامعة — رُبى النفوس التربوي"
    },
    "place": {
      "en": "Online (Telegram)",
      "fr": "En ligne (Telegram)",
      "ar": "عن بُعد (تلغرام)"
    },
    "image": "/activities/2025-09-on-the-threshold-of-university-ruba-al-n/01.webp"
  },
  {
    "id": "2025-09-quanta-talks-addiction-concepts-challeng",
    "date": "2025-09-04",
    "season": "2025-2026",
    "type": "talks",
    "title": {
      "en": "Quanta Talks: Addiction — Concepts, Challenges & Solutions",
      "fr": "Quanta Talks : Addiction — concepts, défis et solutions",
      "ar": "سلسلة حوارات كوانتا: الإدمان — المفهوم، التحديات والحلول"
    },
    "place": {
      "en": "Online",
      "fr": "En ligne",
      "ar": "عن بُعد"
    },
    "image": "/activities/2025-09-quanta-talks-addiction-concepts-challeng/01.webp",
    "series": "quanta-talks"
  },
  {
    "id": "2025-07-quanta-science-summer-camp-2025",
    "date": "2025-07-10",
    "season": "2024-2025",
    "type": "flagship",
    "series": "summer-camp",
    "title": {
      "en": "Quanta Science Summer Camp 2025 (QSSC 2nd Edition)",
      "fr": "Quanta Science Summer Camp 2025 (QSSC 2e édition)",
      "ar": "المخيم العلمي الصيفي كوانتا 2025 (الطبعة الثانية QSSC)"
    },
    "place": {
      "en": "University of Algiers 1 · Rectorate & Faculty of Sciences",
      "fr": "Université d’Alger 1 · Rectorat & Faculté des Sciences",
      "ar": "جامعة الجزائر 1 · رئاسة الجامعة وكلية العلوم"
    },
    "summary": {
      "en": "Second annual edition of Quanta Science Summer Camp uniting university students across hands-on STEM labs, interdisciplinary workshops, and collaborative team projects.",
      "fr": "Deuxième édition annuelle du Quanta Science Summer Camp réunissant des étudiants autour d’ateliers STEM pratiques et de projets d’équipe interdisciplinaires.",
      "ar": "الطبعة الثانية من المخيم العلمي الصيفي لكوانتا، جمعت الطلبة في ورشات تطبيقية ومشاريع علمية جماعية برئاسة الجامعة وكلية العلوم."
    },
    "image": "/activities/2025-07-quanta-science-summer-camp-2025/01.webp"
  },
  {
    "id": "2025-05-week-to-peak-1st-edition",
    "date": "2025-05-15",
    "season": "2024-2025",
    "type": "workshop",
    "series": "week-to-peak",
    "title": {
      "en": "Week to Peak (1st Edition) — Intensive Skills & Tech Training Week",
      "fr": "Week to Peak (1re édition) — Semaine intensive de formation pratique",
      "ar": "أسبوع القمة Week to Peak (الطبعة الأولى) — أسبوع تكويني مكثّف"
    },
    "place": {
      "en": "Faculty of Sciences · University of Algiers 1",
      "fr": "Faculté des Sciences · Université d’Alger 1",
      "ar": "كلية العلوم · جامعة الجزائر 1"
    },
    "summary": {
      "en": "Inaugural Week to Peak training sprint equipping students with practical coding, productivity, and applied technical skills through daily laptop workshops.",
      "fr": "Première édition de Week to Peak offrant aux étudiants une semaine d’ateliers pratiques sur ordinateur en programmation et compétences techniques.",
      "ar": "الطبعة الأولى من أسبوع التكوين المكثّف Week to Peak لتدريب الطلبة عملياً على المهارات التقنية والبرمجية عبر ورشات يومية."
    },
    "image": "/activities/2025-05-week-to-peak-1st-edition/01.webp"
  },
  {
    "id": "2025-05-oran-hackathon-delegation",
    "date": "2025-05-04",
    "season": "2024-2025",
    "type": "competition",
    "title": {
      "en": "Oran National Hackathon — Quanta Team Representation & Awards",
      "fr": "Hackathon national d’Oran — Représentation & distinction Quanta",
      "ar": "هاكاثون وهران الوطني — مشاركة وتتويج فريق نادي كوانتا"
    },
    "place": {
      "en": "Oran · National Student Competition",
      "fr": "Oran · Compétition nationale étudiante",
      "ar": "وهران · مسابقة طلابية وطنية"
    },
    "summary": {
      "en": "Quanta student engineering delegation competing at the Oran National Hackathon and standing on the awards podium.",
      "fr": "Participation et distinction d’une délégation d’étudiants de Quanta au Hackathon national d’Oran.",
      "ar": "مشاركة وفد من طلبة نادي كوانتا في هاكاثون وهران الوطني وتكريم الفريق في حفل النتائج."
    },
    "image": "/activities/2025-05-oran-hackathon-delegation/01.webp"
  },
  {
    "id": "2025-05-ctf-el-djazair-delegation",
    "date": "2025-05-01",
    "season": "2024-2025",
    "type": "competition",
    "series": "quanta-ctf",
    "title": {
      "en": "CTF El Djazair — Quanta Cybersecurity Team",
      "fr": "CTF El Djazair — Équipe cybersécurité Quanta",
      "ar": "مسابقة CTF الجزائر — مشاركة فريق الأمن السيبراني لكوانتا"
    },
    "place": {
      "en": "Algiers · National Cybersecurity Competition",
      "fr": "Alger · Compétition nationale de cybersécurité",
      "ar": "الجزائر · مسابقة وطنية في الأمن السيبراني"
    },
    "summary": {
      "en": "Quanta’s cybersecurity delegation competing in the national CTF El Djazair capture-the-flag tournament.",
      "fr": "Participation de la délégation cybersécurité de Quanta au tournoi national CTF El Djazair.",
      "ar": "تمثيل نادي كوانتا العلمي في المسابقة الوطنية للأمن السيبراني CTF الجزائر."
    },
    "image": "/activities/2025-05-ctf-el-djazair-delegation/01.webp"
  },
  {
    "id": "2025-04-workshop-how-to-choose-your-food",
    "date": "2025-04-21",
    "season": "2024-2025",
    "type": "workshop",
    "title": {
      "en": "Nutrition & Health Workshop: How to Choose Your Food",
      "fr": "Atelier Nutrition & Santé : comment bien choisir son alimentation",
      "ar": "ورشة التغذية والصحّة: كيف تختار غذاءك بوعي علمي"
    },
    "place": {
      "en": "Faculty of Sciences · University of Algiers 1",
      "fr": "Faculté des Sciences · Université d’Alger 1",
      "ar": "كلية العلوم · جامعة الجزائر 1"
    },
    "summary": {
      "en": "Interactive biology and nutrition workshop helping students decode food labels, macronutrients, and healthy campus dietary habits.",
      "fr": "Atelier interactif de biologie et nutrition pour décrypter les étiquettes alimentaires et adopter une alimentation saine sur le campus.",
      "ar": "ورشة تطبيقية في البيولوجيا والتغذية حول قراءة الملصقات الغذائية وفهم القيمة الغذائية لبناء عادات صحية للطلبة."
    },
    "image": "/activities/2025-04-workshop-how-to-choose-your-food/01.webp"
  },
  {
    "id": "2025-04-science-day-3rd-anniversary",
    "date": "2025-04-16",
    "season": "2024-2025",
    "type": "flagship",
    "title": {
      "en": "National Science Day (16 April) & 3rd Quanta Anniversary Ceremony",
      "fr": "Journée du Savoir (16 avril) & 3e anniversaire du club Quanta",
      "ar": "إحياء يوم العلم الوطني (16 أفريل) والذكرى الثالثة لتأسيس كوانتا"
    },
    "place": {
      "en": "Grand Amphitheatre · University of Algiers 1",
      "fr": "Grand Amphithéâtre · Université d’Alger 1",
      "ar": "المدرّج الكبير · جامعة الجزائر 1"
    },
    "summary": {
      "en": "Official Science Day celebration and certificates of appreciation ceremony marking three years since Quanta Scientific Club’s founding at University of Algiers 1.",
      "fr": "Cérémonie officielle de la Journée du Savoir et remise d’attestations célébrant les trois ans du Club Scientifique Quanta à l’Université d’Alger 1.",
      "ar": "احتفالية يوم العلم الوطني وتقديم شهادات الشكر والتقدير تخليداً للذكرى الثالثة لتأسيس نادي كوانتا العلمي بجامعة الجزائر 1."
    },
    "image": "/activities/2025-04-science-day-3rd-anniversary/01.webp"
  },
  {
    "id": "2025-04-open-junior-mental-calculation-algerian-",
    "date": "2025-04-04",
    "season": "2024-2025",
    "type": "competition",
    "title": {
      "en": "Open Junior Mental Calculation Algerian Championship (Hektoc)",
      "fr": "Championnat national junior de calcul mental (Hektoc)",
      "ar": "المساهمة في تنظيم البطولة الوطنية للحساب الذهني للأشبال"
    },
    "place": {
      "en": "University of Algiers 1",
      "fr": "Université d’Alger 1",
      "ar": "جامعة الجزائر 1"
    },
    "image": "/activities/2025-04-open-junior-mental-calculation-algerian-/01.webp",
    "gallery": [
      "/activities/2025-04-open-junior-mental-calculation-algerian-/01.webp",
      "/activities/2025-04-open-junior-mental-calculation-algerian-/02.webp"
    ]
  },
  {
    "id": "2025-03-quanta-talk-mental-health-stress-coping",
    "date": "2025-03-28",
    "season": "2024-2025",
    "type": "talks",
    "title": {
      "en": "Quanta Talk: Mental Health & Stress Coping",
      "fr": "Quanta Talk : Santé mentale étudiante",
      "ar": "حوارات كوانتا: الصحة النفسية والتعامل مع ضغط الدراسة"
    },
    "place": {
      "en": "Online",
      "fr": "En ligne",
      "ar": "عن بُعد"
    },
    "image": "/activities/2025-03-quanta-talk-mental-health-stress-coping/01.webp",
    "series": "quanta-talks"
  },
  {
    "id": "2025-03-cse-around-algeria-mastering-tableau-for",
    "date": "2025-03-23",
    "season": "2024-2025",
    "type": "workshop",
    "title": {
      "en": "CSE Around Algeria: Mastering Tableau for Data Analytics",
      "fr": "CSE Around Algeria : maîtrise de Tableau Data Analytics",
      "ar": "ورشة تحليل البيانات ببرنامج تابلوه مع النادي العلمي CSE"
    },
    "place": {
      "en": "Central Library",
      "fr": "Bibliothèque Centrale",
      "ar": "المكتبة المركزية"
    },
    "image": "/activities/2025-03-cse-around-algeria-mastering-tableau-for/01.webp"
  },
  {
    "id": "2025-03-community-iftar-1st-anniversary-sahra-sc",
    "date": "2025-03-20",
    "season": "2024-2025",
    "type": "talks",
    "title": {
      "en": "Community Iftar + 1st Anniversary Sahra Science & Hunter Quanter",
      "fr": "Iftar collectif + Sahra Science (1er anniversaire) & jeu Hunter Quanter",
      "ar": "إفطار جماعي وسهرة علوم الرمضانية وتحدي هانتر كوانتر"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم"
    },
    "image": "/activities/2025-03-community-iftar-1st-anniversary-sahra-sc/01.webp",
    "gallery": [
      "/activities/2025-03-community-iftar-1st-anniversary-sahra-sc/01.webp",
      "/activities/2025-03-community-iftar-1st-anniversary-sahra-sc/02.webp"
    ],
    "series": "sahra-science"
  },
  {
    "id": "2025-03-astro-sahra-ten-nights-of-inter-club-ast",
    "date": "2025-03-17",
    "season": "2024-2025",
    "type": "talks",
    "title": {
      "en": "Astro Sahra: Ten Nights of Inter-Club Astronomical Dialogues",
      "fr": "Astro Sahra : 10 nuits d’échanges astronomiques",
      "ar": "سلسلة سهرة أسترو الرمضانية الفلكية المشتركة"
    },
    "place": {
      "en": "Online (10 Ramadan Nights)",
      "fr": "En ligne (10 soirées)",
      "ar": "عن بُعد (17–27 مارس)"
    },
    "image": "/activities/2025-03-astro-sahra-ten-nights-of-inter-club-ast/01.webp",
    "series": "sahra-science"
  },
  {
    "id": "2025-03-pi-day-interdisciplinary-applications-sh",
    "date": "2025-03-13",
    "season": "2024-2025",
    "type": "conference",
    "title": {
      "en": "Pi Day (π) Interdisciplinary Applications Showcase",
      "fr": "Journée de π : applications en physique, IA et biologie",
      "ar": "يوم الثابت الرياضي باي (π) وتطبيقاته بين التخصصات"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم"
    },
    "image": "/activities/2025-03-pi-day-interdisciplinary-applications-sh/01.webp"
  },
  {
    "id": "2025-02-race-to-space-3-astrophysics-ai-planetar",
    "date": "2025-02-26",
    "season": "2024-2025",
    "type": "flagship",
    "title": {
      "en": "Race To Space 3: Astrophysics, AI, Planetarium & Junior Competition",
      "fr": "Race To Space 3 : astrophysique, planétarium et conférences",
      "ar": "الطبعة الثالثة لسباق نحو الفضاء 3: الفيزياء الفلكية والقبة السماوية"
    },
    "place": {
      "en": "Ibn Baatouch & DAI",
      "fr": "Ibn Baatouch & DAI",
      "ar": "مدرج ابن بعطوش ودار الذكاء"
    },
    "image": "/activities/2025-02-race-to-space-3-astrophysics-ai-planetar/01.webp",
    "gallery": [
      "/activities/2025-02-race-to-space-3-astrophysics-ai-planetar/01.webp",
      "/activities/2025-02-race-to-space-3-astrophysics-ai-planetar/02.webp",
      "/activities/2025-02-race-to-space-3-astrophysics-ai-planetar/03.webp",
      "/activities/2025-02-race-to-space-3-astrophysics-ai-planetar/04.webp",
      "/activities/2025-02-race-to-space-3-astrophysics-ai-planetar/05.webp",
      "/activities/2025-02-race-to-space-3-astrophysics-ai-planetar/06.webp"
    ],
    "series": "race-to-space"
  },
  {
    "id": "2025-02-galactic-rally-interactive-astronomy-cor",
    "date": "2025-02-24",
    "season": "2024-2025",
    "type": "community",
    "title": {
      "en": "Galactic Rally Interactive Astronomy Corner (CIAS Club Invitation)",
      "fr": "Galactic Rally à Blida 1 (Club CIAS)",
      "ar": "المشاركة بركن فلكي في تظاهرة التجمع المجري — نادي CIAS"
    },
    "place": {
      "en": "University of Blida 1",
      "fr": "Université Saad Dahlab · Blida 1",
      "ar": "جامعة سعد دحلب · البليدة 1"
    },
    "image": "/activities/2025-02-galactic-rally-interactive-astronomy-cor/01.webp"
  },
  {
    "id": "2025-02-quanta-talks-university-life-perspective",
    "date": "2025-02-19",
    "season": "2024-2025",
    "type": "talks",
    "title": {
      "en": "Quanta Talks: University Life Perspectives",
      "fr": "Quanta Talks : Regards sur la vie universitaire",
      "ar": "حوارات كوانتا: الحياة الجامعية في الجزائر"
    },
    "place": {
      "en": "American Cultural Center",
      "fr": "Centre Culturel Américain",
      "ar": "المركز الثقافي الأمريكي"
    },
    "image": "",
    "series": "quanta-talks"
  },
  {
    "id": "2025-02-money-talks-algiers-3-astrolab-day-3-ast",
    "date": "2025-02-19",
    "season": "2024-2025",
    "type": "community",
    "title": {
      "en": "Money Talks (Algiers 3) & Astrolab Day (3 Astronomy Booths)",
      "fr": "Money Talks (Alger 3) & Astrolab Day (3 stands astronomie)",
      "ar": "فعالية Money Talks والمشاركة بـ 3 أركان فلكية في المختبر الفلكي"
    },
    "place": {
      "en": "Algiers 3 & American Center Hydra",
      "fr": "Alger 3 & American Corner Hydra",
      "ar": "جامعة الجزائر 3 والبيت الأمريكي بحيدرة"
    },
    "image": "/activities/2025-02-money-talks-algiers-3-astrolab-day-3-ast/01.webp"
  },
  {
    "id": "2025-02-qnexus25-topological-quantum-computing-q",
    "date": "2025-02-16",
    "season": "2024-2025",
    "type": "flagship",
    "title": {
      "en": "QNEXUS25: Topological Quantum Computing, QKD & Variational Algorithms",
      "fr": "QNEXUS25 : Informatique quantique topologique, QKD & VQA",
      "ar": "فعالية QNEXUS25 حول الحوسبة الكمومية الطوبولوجية والتشفير الكمومي"
    },
    "place": {
      "en": "Dar El-Dhaka (DAI)",
      "fr": "Maison de l’IA (DAI)",
      "ar": "دار الذكاء الاصطناعي"
    },
    "image": "/activities/2025-02-qnexus25-topological-quantum-computing-q/01.webp"
  },
  {
    "id": "2025-02-2nd-majalis-symposium-reading-circles-in",
    "date": "2025-02-15",
    "season": "2024-2025",
    "type": "talks",
    "title": {
      "en": "2nd Majalis Symposium: Reading Circles in Algeria",
      "fr": "2e Colloque Majalis : les cercles de lecture en Algérie",
      "ar": "الملتقى الثاني لمبادرة مجالس: حلقات القراءة في الجزائر"
    },
    "place": {
      "en": "Dar El-Dhaka Auditorium",
      "fr": "Auditorium DAI",
      "ar": "مدرج دار الذكاء الاصطناعي"
    },
    "image": "/activities/2025-02-2nd-majalis-symposium-reading-circles-in/01.webp"
  },
  {
    "id": "2025-02-express-js-backend-engineering-2-day-boo",
    "date": "2025-02-02",
    "season": "2024-2025",
    "type": "workshop",
    "title": {
      "en": "Express.js Backend Engineering 2-Day Bootcamp",
      "fr": "Atelier Backend Express.js (Khawla Bakhtach & Nadir Djeridi)",
      "ar": "ورشة تطوير الخوادم بـ Express.js (تأطير خولة بختاش ونذير جريدي)"
    },
    "place": {
      "en": "Central Library Training Room",
      "fr": "Bibliothèque Centrale",
      "ar": "المكتبة المركزية"
    },
    "image": "/activities/2025-02-express-js-backend-engineering-2-day-boo/01.webp"
  },
  {
    "id": "2025-01-the-mini-spell-in-bouz-super-mario-editi",
    "date": "2025-01-30",
    "season": "2024-2025",
    "type": "competition",
    "title": {
      "en": "The Mini Spell in Bouz: Super Mario Edition (with Wati Club)",
      "fr": "Concours d’orthographe Mini Spell : Super Mario Edition",
      "ar": "مسابقة التهجئة بالتعاون مع نادي واتي: إصدار سوبر ماريو"
    },
    "place": {
      "en": "DAI & Algiers 3",
      "fr": "DAI & Alger 3",
      "ar": "دار الذكاء وجامعة الجزائر 3"
    },
    "image": "/activities/2025-01-the-mini-spell-in-bouz-super-mario-editi/01.webp",
    "gallery": [
      "/activities/2025-01-the-mini-spell-in-bouz-super-mario-editi/01.webp",
      "/activities/2025-01-the-mini-spell-in-bouz-super-mario-editi/02.webp"
    ]
  },
  {
    "id": "2025-01-innovision-inter-club-entrepreneurship-e",
    "date": "2025-01-30",
    "season": "2024-2025",
    "type": "community",
    "title": {
      "en": "Innovision Inter-Club Entrepreneurship Exchange",
      "fr": "Rencontre inter-clubs Innovision à Hydra",
      "ar": "المشاركة في ملتقى الابتكار وريادة الأعمال Innovision"
    },
    "place": {
      "en": "IN-Network Center · Hydra",
      "fr": "Centre IN-Network · Hydra",
      "ar": "مركز IN-Network · حيدرة"
    },
    "image": ""
  },
  {
    "id": "2025-01-board-leadership-governance-workshop-by-",
    "date": "2025-01-29",
    "season": "2024-2025",
    "type": "workshop",
    "title": {
      "en": "Board Leadership & Governance Workshop (by Ayoub Sarri)",
      "fr": "Atelier Leadership pour le bureau (Ayoub Sarri)",
      "ar": "ورشة القيادة وتسيير الفرق لمسؤولي المكتب بإشراف صاري أيوب"
    },
    "place": {
      "en": "Central Library",
      "fr": "Bibliothèque Centrale",
      "ar": "المكتبة المركزية"
    },
    "image": ""
  },
  {
    "id": "2025-01-quanta-talk-pop-science-public-scientifi",
    "date": "2025-01-22",
    "season": "2024-2025",
    "type": "talks",
    "title": {
      "en": "Quanta Talk: Pop Science & Public Scientific Storytelling",
      "fr": "Quanta Talk : Pop Science & vulgarisation",
      "ar": "حوارات كوانتا: العلوم المبسّطة (Pop Science)"
    },
    "place": {
      "en": "American Cultural Center",
      "fr": "Centre Culturel Américain",
      "ar": "المركز الثقافي الأمريكي"
    },
    "image": "",
    "series": "quanta-talks"
  },
  {
    "id": "2024-12-2024-2025-welcome-day-internal-charter-p",
    "date": "2024-12-21",
    "season": "2024-2025",
    "type": "community",
    "title": {
      "en": "2024–2025 Welcome Day & Internal Charter Presentation",
      "fr": "Welcome Day 2024–2025 & présentation du règlement intérieur",
      "ar": "يوم الاستقبال الرسمي لأعضاء 2024–2025 وعرض القانون الداخلي"
    },
    "place": {
      "en": "Dar El-Dhaka (DAI)",
      "fr": "Maison de l’IA (DAI)",
      "ar": "دار الذكاء الاصطناعي"
    },
    "image": "/activities/2024-12-2024-2025-welcome-day-internal-charter-p/01.webp",
    "series": "welcome-day"
  },
  {
    "id": "2024-12-khebbich-camp-5-day-exam-prep-movie-day-",
    "date": "2024-12-21",
    "season": "2024-2025",
    "type": "workshop",
    "title": {
      "en": "Khebbich Camp 5-Day Exam Prep + Movie Day (The Martian)",
      "fr": "Khebbich Camp (5 jours de révisions) & ciné-débat The Martian",
      "ar": "أسبوع المراجعة المكثف «خبيش كامب» وعرض فيلم The Martian"
    },
    "place": {
      "en": "Central Library & DAI",
      "fr": "Bibliothèque Centrale & DAI",
      "ar": "المكتبة المركزية ودار الذكاء"
    },
    "image": "/activities/2024-12-khebbich-camp-5-day-exam-prep-movie-day-/01.webp"
  },
  {
    "id": "2024-12-kherdja-science-ecological-field-trip-in",
    "date": "2024-12-20",
    "season": "2024-2025",
    "type": "community",
    "title": {
      "en": "Kherdja Science Ecological Field Trip (Inter-Club)",
      "fr": "Sortie scientifique Kherdja Science au Lac Dhaya",
      "ar": "الرحلة العلمية والاستكشافية «خرجة علوم» ببحيرة داية"
    },
    "place": {
      "en": "Lac Dhaya · Médéa",
      "fr": "Lac Dhaya · Médéa",
      "ar": "بحيرة داية · المدية"
    },
    "image": "/activities/2024-12-kherdja-science-ecological-field-trip-in/01.webp"
  },
  {
    "id": "2024-12-world-arabic-language-scientific-day-cel",
    "date": "2024-12-18",
    "season": "2024-2025",
    "type": "community",
    "title": {
      "en": "World Arabic Language Scientific Day Celebration",
      "fr": "Journée scientifique de la langue arabe",
      "ar": "إحياء اليوم العالمي للغة العربية في العلوم والمعرفة"
    },
    "place": {
      "en": "Faculty Square & Central Library",
      "fr": "Parvis de la Faculté & Bibliothèque",
      "ar": "ساحة كلية العلوم والمكتبة المركزية"
    },
    "image": "/activities/2024-12-world-arabic-language-scientific-day-cel/01.webp",
    "gallery": [
      "/activities/2024-12-world-arabic-language-scientific-day-cel/01.webp",
      "/activities/2024-12-world-arabic-language-scientific-day-cel/02.webp"
    ]
  },
  {
    "id": "2024-12-wissam-al-alim-organization-support-algi",
    "date": "2024-12-10",
    "season": "2024-2025",
    "type": "flagship",
    "title": {
      "en": "Wissam Al-Alim Organization Support (Algiers & Laghouat)",
      "fr": "Co-organisation de Wissam Al-Alim (Alger & Laghouat)",
      "ar": "المساهمة في تنظيم وسام العالم الجزائري بالعاصمة والأغواط"
    },
    "place": {
      "en": "Djamaâ El-Djazaïr & Laghouat Univ",
      "fr": "Djamaâ El-Djazaïr & Univ. Laghouat",
      "ar": "جامع الجزائر الكبير وجامعة الأغواط"
    },
    "image": "/activities/2024-12-wissam-al-alim-organization-support-algi/01.webp",
    "gallery": [
      "/activities/2024-12-wissam-al-alim-organization-support-algi/01.webp",
      "/activities/2024-12-wissam-al-alim-organization-support-algi/02.webp"
    ]
  },
  {
    "id": "2024-12-quanta-talks-impact-of-ai-in-our-daily-l",
    "date": "2024-12-04",
    "season": "2024-2025",
    "type": "talks",
    "title": {
      "en": "Quanta Talks: Impact of AI in Our Daily Lives",
      "fr": "Quanta Talks : L’impact de l’IA dans nos vies",
      "ar": "حوارات كوانتا: تأثير الذكاء الاصطناعي في حياتنا اليومية"
    },
    "place": {
      "en": "American Cultural Center",
      "fr": "Centre Culturel Américain",
      "ar": "المركز الثقافي الأمريكي"
    },
    "image": "",
    "series": "quanta-talks"
  },
  {
    "id": "2024-11-sahra-science-november-history-present-r",
    "date": "2024-11-28",
    "season": "2024-2025",
    "type": "talks",
    "title": {
      "en": "Sahra Science: November History & Present Reconstruction",
      "fr": "Sahra Science : Histoire de Novembre avec des historiens",
      "ar": "سهرة علوم مع أساتذة التاريخ: «نوفمبر تاريخ نحكيوه وحاضر نبنيوه»"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم"
    },
    "image": "/activities/2024-11-sahra-science-november-history-present-r/01.webp",
    "series": "sahra-science"
  },
  {
    "id": "2024-11-workshop-how-to-choose-what-to-read-by-a",
    "date": "2024-11-26",
    "season": "2024-2025",
    "type": "workshop",
    "title": {
      "en": "Workshop: How to Choose What to Read? (by Amina Dahoui)",
      "fr": "Atelier : Comment choisir ses lectures (Amina Dahoui)",
      "ar": "ورشة تكوينية: «كيف تختار ماذا تقرأ؟» من تقديم أمينة ضحوي"
    },
    "place": {
      "en": "Central University Library",
      "fr": "Bibliothèque Centrale",
      "ar": "المكتبة المركزية"
    },
    "image": "/activities/2024-11-workshop-how-to-choose-what-to-read-by-a/01.webp"
  },
  {
    "id": "2024-11-egm-week-university-tour-science-entrepr",
    "date": "2024-11-21",
    "season": "2024-2025",
    "type": "community",
    "title": {
      "en": "EGM Week University Tour — Science × Entrepreneurship Pavilions",
      "fr": "Journée EGM Week University Tour à la Faculté",
      "ar": "مشاركة علمية في جولة الأسبوع الجامعي لنادي EGM"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم"
    },
    "image": "/activities/2024-11-egm-week-university-tour-science-entrepr/01.webp"
  },
  {
    "id": "2024-11-young-leader-russian-school-student-lead",
    "date": "2024-11-19",
    "season": "2024-2025",
    "type": "community",
    "title": {
      "en": "Young Leader Russian School Student Leadership Exchange",
      "fr": "Accueil et co-organisation : École des Jeunes Leaders",
      "ar": "المساهمة في تنظيم المدرسة الروسية «القادة الشباب»"
    },
    "place": {
      "en": "Dar El-Dhaka (DAI)",
      "fr": "Maison de l’IA (DAI)",
      "ar": "دار الذكاء الاصطناعي"
    },
    "image": "/activities/2024-11-young-leader-russian-school-student-lead/01.webp",
    "gallery": [
      "/activities/2024-11-young-leader-russian-school-student-lead/01.webp",
      "/activities/2024-11-young-leader-russian-school-student-lead/02.webp"
    ]
  },
  {
    "id": "2024-11-algiers-expo-sciences-4th-edition-intera",
    "date": "2024-11-16",
    "season": "2024-2025",
    "type": "flagship",
    "title": {
      "en": "Algiers Expo Sciences (4th Edition) Interactive Science Pavilion",
      "fr": "Algiers Expo Sciences (4e éd.) — Pavillon Quanta",
      "ar": "المشاركة بجناح علمي في معرض الجزائر العلمي — الطبعة الرابعة"
    },
    "place": {
      "en": "Mokhtar Aribi Sports Hall",
      "fr": "Salle Mokhtar Aribi · Alger",
      "ar": "قاعة مختار عريبي · العاصمة"
    },
    "image": "/activities/2024-11-algiers-expo-sciences-4th-edition-intera/01.webp",
    "gallery": [
      "/activities/2024-11-algiers-expo-sciences-4th-edition-intera/01.webp",
      "/activities/2024-11-algiers-expo-sciences-4th-edition-intera/02.webp"
    ]
  },
  {
    "id": "2024-11-quanta-talk-prostate-cancer-early-screen",
    "date": "2024-11-15",
    "season": "2024-2025",
    "type": "talks",
    "title": {
      "en": "Quanta Talk: Prostate Cancer Early Screening",
      "fr": "Quanta Talk : Cancer de la prostate",
      "ar": "حوارات كوانتا: التوعية بسرطان البروستاتا والكشف المبكر"
    },
    "place": {
      "en": "Online",
      "fr": "En ligne",
      "ar": "عن بُعد"
    },
    "image": "/activities/2024-11-quanta-talk-prostate-cancer-early-screen/01.webp",
    "series": "quanta-talks"
  },
  {
    "id": "2024-11-inter-club-pink-october-blue-november-ca",
    "date": "2024-11-06",
    "season": "2024-2025",
    "type": "community",
    "title": {
      "en": "Inter-Club Pink October & Blue November Campus Stands",
      "fr": "Journée Octobre Rose & Novembre Bleu en inter-clubs",
      "ar": "أروقة التوعية المشتركة لأكتوبر الوردي ونوفمبر الأزرق"
    },
    "place": {
      "en": "University of Algiers 1",
      "fr": "Université d’Alger 1",
      "ar": "جامعة الجزائر 1"
    },
    "image": "/activities/2024-11-inter-club-pink-october-blue-november-ca/01.webp",
    "gallery": [
      "/activities/2024-11-inter-club-pink-october-blue-november-ca/01.webp",
      "/activities/2024-11-inter-club-pink-october-blue-november-ca/02.webp"
    ]
  },
  {
    "id": "2024-11-sahra-science-oncology-panel-with-specia",
    "date": "2024-11-06",
    "season": "2024-2025",
    "type": "talks",
    "title": {
      "en": "Sahra Science Oncology Panel with Specialist Physicians",
      "fr": "Veillée Sahra Science avec médecins spécialistes",
      "ar": "سهرة علوم التوعوية حول أمراض السرطان بمشاركة أطباء مختصين"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم"
    },
    "image": "/activities/2024-11-sahra-science-oncology-panel-with-specia/01.webp",
    "series": "sahra-science"
  },
  {
    "id": "2024-10-journee-d-art-et-de-solidarite-aiesec-al",
    "date": "2024-10-31",
    "season": "2024-2025",
    "type": "community",
    "title": {
      "en": "Journée d’Art et de Solidarité (AIESEC × Alumni HEC Media Partner)",
      "fr": "Journée d’Art et de Solidarité (Partenaire média)",
      "ar": "الشريك الإعلامي ليوم الفن والتضامن (آيزيك وألمني HEC)"
    },
    "place": {
      "en": "In-tuition · Saïd Hamdine",
      "fr": "In-tuition · Saïd Hamdine",
      "ar": "مقر إن-تيويشن · سعيد حمدين"
    },
    "image": ""
  },
  {
    "id": "2024-10-egm-pink-october-hope-heals-media-collab",
    "date": "2024-10-28",
    "season": "2024-2025",
    "type": "community",
    "title": {
      "en": "EGM Pink October \"Hope Heals\" Media Collaboration",
      "fr": "Collaboration média EGM : Octobre Rose à Alger 3",
      "ar": "تغطية إعلامية وتعاون مع نادي EGM: أكتوبر الوردي"
    },
    "place": {
      "en": "University of Algiers 3",
      "fr": "Université d’Alger 3",
      "ar": "جامعة الجزائر 3"
    },
    "image": ""
  },
  {
    "id": "2024-10-quanta-talks-breast-cancer-awareness-wit",
    "date": "2024-10-25",
    "season": "2024-2025",
    "type": "talks",
    "title": {
      "en": "Quanta Talks: Breast Cancer Awareness with Medical Students",
      "fr": "Quanta Talks : Sensibilisation cancer du sein",
      "ar": "حوارات كوانتا: التوعية العلمية بسرطان الثدي بمشاركة طلبة الطب"
    },
    "place": {
      "en": "Online",
      "fr": "En ligne",
      "ar": "عن بُعد"
    },
    "image": "/activities/2024-10-quanta-talks-breast-cancer-awareness-wit/01.webp",
    "series": "quanta-talks"
  },
  {
    "id": "2024-09-quanta-talks-uni-life-orientation",
    "date": "2024-09-20",
    "season": "2024-2025",
    "type": "talks",
    "title": {
      "en": "Quanta Talks: Uni-Life Orientation",
      "fr": "Quanta Talks : Uni-Life",
      "ar": "حوارات كوانتا: الحياة الجامعية UNI-LIFE"
    },
    "place": {
      "en": "Online",
      "fr": "En ligne",
      "ar": "عن بُعد"
    },
    "image": "",
    "series": "quanta-talks"
  },
  {
    "id": "2024-09-quanta-talks-bio-terrorism-biosafety",
    "date": "2024-09-08",
    "season": "2024-2025",
    "type": "talks",
    "title": {
      "en": "Quanta Talks: Bio-terrorism & Biosafety",
      "fr": "Quanta Talks : Bioterrorisme & biosûreté",
      "ar": "حوارات كوانتا: الإرهاب البيولوجي والأمن الحيوي"
    },
    "place": {
      "en": "Online",
      "fr": "En ligne",
      "ar": "عن بُعد"
    },
    "image": "/activities/2024-09-quanta-talks-bio-terrorism-biosafety/01.webp",
    "series": "quanta-talks"
  },
  {
    "id": "2024-09-tekkid-event-participation-united-algeri",
    "date": "2024-09-03",
    "season": "2024-2025",
    "type": "community",
    "title": {
      "en": "TEKKID Event Participation (United Algeria Foundation Invitation)",
      "fr": "Participation à TEKKID à Bordj El Kiffan",
      "ar": "المشاركة في حدث TEKKID ببرج الكيفان بدعوة مؤسسة الجزائر المتحدة"
    },
    "place": {
      "en": "Higher Institute of Science · Bordj El Kiffan",
      "fr": "ISS · Bordj El Kiffan",
      "ar": "المعهد العالي للعلوم · برج الكيفان"
    },
    "image": "/activities/2024-09-tekkid-event-participation-united-algeri/01.webp",
    "gallery": [
      "/activities/2024-09-tekkid-event-participation-united-algeri/01.webp",
      "/activities/2024-09-tekkid-event-participation-united-algeri/02.webp"
    ]
  },
  {
    "id": "2024-09-arab-astrophotographer-2nd-edition-colla",
    "date": "2024-09-01",
    "season": "2024-2025",
    "type": "competition",
    "title": {
      "en": "Arab Astrophotographer 2nd Edition Collaboration with Taleed",
      "fr": "Partenariat 2e concours astrophotographe arabe avec Taleed",
      "ar": "شراكة مع مؤسسة تليد في الطبعة الثانية لمسابقة المصوّر الفلكي العربي"
    },
    "place": {
      "en": "Arab Union of Astronomy",
      "fr": "Union Arabe d’Astronomie",
      "ar": "الاتحاد العربي لعلم الفلك ومؤسسة تليد"
    },
    "image": "/activities/2024-09-arab-astrophotographer-2nd-edition-colla/01.webp"
  },
  {
    "id": "2024-08-quanta-talks-mental-health",
    "date": "2024-08-23",
    "season": "2024-2025",
    "type": "talks",
    "title": {
      "en": "Quanta Talks: Mental Health",
      "fr": "Quanta Talks : Santé mentale",
      "ar": "حوارات كوانتا: الصحة النفسية"
    },
    "place": {
      "en": "Online",
      "fr": "En ligne",
      "ar": "عن بُعد"
    },
    "image": "",
    "series": "quanta-talks"
  },
  {
    "id": "2024-08-quanta-talks-why-does-time-fly",
    "date": "2024-08-13",
    "season": "2024-2025",
    "type": "talks",
    "title": {
      "en": "Quanta Talks: Why Does Time Fly?",
      "fr": "Quanta Talks : Pourquoi le temps semble-t-il passer vite ?",
      "ar": "حوارات كوانتا: لماذا يمر الوقت سريعاً؟"
    },
    "place": {
      "en": "Online",
      "fr": "En ligne",
      "ar": "عن بُعد"
    },
    "image": "/activities/2024-08-quanta-talks-why-does-time-fly/01.webp",
    "series": "quanta-talks"
  },
  {
    "id": "2024-08-quanta-talks-the-evolution-of-the-univer",
    "date": "2024-08-03",
    "season": "2024-2025",
    "type": "talks",
    "title": {
      "en": "Quanta Talks: The Evolution of the Universe",
      "fr": "Quanta Talks : L’évolution de l’Univers",
      "ar": "حوارات كوانتا: تطوّر الكون والنشأة"
    },
    "place": {
      "en": "Online",
      "fr": "En ligne",
      "ar": "عن بُعد"
    },
    "image": "/activities/2024-08-quanta-talks-the-evolution-of-the-univer/01.webp",
    "series": "quanta-talks"
  },
  {
    "id": "2024-06-inaugural-6-day-quanta-science-summer-ca",
    "date": "2024-06-22",
    "season": "2023-2024",
    "type": "flagship",
    "title": {
      "en": "Inaugural 6-Day Quanta Science Summer Camp (Photo, Photoshop, Web, Python, First Aid, Microbiology)",
      "fr": "Premier Summer Camp Quanta (6 jours : Design, Web, Python, Microbiologie)",
      "ar": "المخيم العلمي الصيفي الأول (6 أيام: التصوير، التصميم، الويب، بايثون والميكروبيولوجيا)"
    },
    "place": {
      "en": "Faculty of Sciences (6 days)",
      "fr": "Faculté des Sciences (22–29 juin)",
      "ar": "كلية العلوم (22–29 جوان)"
    },
    "image": "/activities/2024-06-inaugural-6-day-quanta-science-summer-ca/01.webp",
    "gallery": [
      "/activities/2024-06-inaugural-6-day-quanta-science-summer-ca/01.webp",
      "/activities/2024-06-inaugural-6-day-quanta-science-summer-ca/02.webp",
      "/activities/2024-06-inaugural-6-day-quanta-science-summer-ca/03.webp",
      "/activities/2024-06-inaugural-6-day-quanta-science-summer-ca/04.webp",
      "/activities/2024-06-inaugural-6-day-quanta-science-summer-ca/05.webp",
      "/activities/2024-06-inaugural-6-day-quanta-science-summer-ca/06.webp",
      "/activities/2024-06-inaugural-6-day-quanta-science-summer-ca/07.webp"
    ],
    "series": "summer-camp"
  },
  {
    "id": "2024-06-tipaza-equestrian-team-cohesion-outing",
    "date": "2024-06-21",
    "season": "2023-2024",
    "type": "community",
    "title": {
      "en": "Tipaza Equestrian & Team Cohesion Outing",
      "fr": "Sortie cohésion équitation à Tipaza",
      "ar": "خرجة ترفيهية لركوب الخيل بولاية تيبازة"
    },
    "place": {
      "en": "Tipaza",
      "fr": "Tipaza",
      "ar": "ولاية تيبازة"
    },
    "image": "/activities/2024-06-tipaza-equestrian-team-cohesion-outing/01.webp",
    "gallery": [
      "/activities/2024-06-tipaza-equestrian-team-cohesion-outing/01.webp",
      "/activities/2024-06-tipaza-equestrian-team-cohesion-outing/02.webp"
    ]
  },
  {
    "id": "2024-06-ouas-documentary-screening-commemorating",
    "date": "2024-06-07",
    "season": "2023-2024",
    "type": "community",
    "title": {
      "en": "OUAS Documentary Screening Commemorating Central Library Burning",
      "fr": "Documentaire Quanta Production : mémoire de la Bibliothèque Centrale",
      "ar": "وثائقي من إنتاج QUANTA لإحياء ذكرى حريق المكتبة المركزية"
    },
    "place": {
      "en": "Central Library",
      "fr": "Bibliothèque Centrale",
      "ar": "المكتبة المركزية"
    },
    "image": "/activities/2024-06-ouas-documentary-screening-commemorating/01.webp",
    "gallery": [
      "/activities/2024-06-ouas-documentary-screening-commemorating/01.webp",
      "/activities/2024-06-ouas-documentary-screening-commemorating/02.webp"
    ]
  },
  {
    "id": "2024-05-sahra-science-3rd-ed-attended-by-dean-m-",
    "date": "2024-05-30",
    "season": "2023-2024",
    "type": "talks",
    "title": {
      "en": "Sahra Science 3rd Ed. (Attended by Dean M. Mahdjoub & Minister Yacine Walid)",
      "fr": "Sahra Science 3e éd. (Présence du Doyen & Ministre Yacine Walid)",
      "ar": "سهرة علوم 3 بحضور عميد الكلية ووزير اقتصاد المعرفة ياسين وليد"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم"
    },
    "image": "/activities/2024-05-sahra-science-3rd-ed-attended-by-dean-m-/01.webp",
    "gallery": [
      "/activities/2024-05-sahra-science-3rd-ed-attended-by-dean-m-/01.webp",
      "/activities/2024-05-sahra-science-3rd-ed-attended-by-dean-m-/02.webp",
      "/activities/2024-05-sahra-science-3rd-ed-attended-by-dean-m-/03.webp",
      "/activities/2024-05-sahra-science-3rd-ed-attended-by-dean-m-/04.webp"
    ],
    "series": "sahra-science"
  },
  {
    "id": "2024-05-best-university-club-award-national-cere",
    "date": "2024-05-19",
    "season": "2023-2024",
    "type": "community",
    "title": {
      "en": "\"Best University Club\" Award + National Ceremony Delegate (Yasmine Bouketir)",
      "fr": "Prix « Meilleur Club d’Alger 1 » + délégation nationale",
      "ar": "التتويج بوسام «أفضل نادي في الجامعة» وتمثيل الجامعة بسيدي عبد الله"
    },
    "place": {
      "en": "Algiers 1 & Sidi Abdellah Tech Pole",
      "fr": "Alger 1 & Pôle Sidi Abdellah",
      "ar": "جامعة الجزائر 1 وسيدي عبد الله"
    },
    "image": "/activities/2024-05-best-university-club-award-national-cere/01.webp",
    "gallery": [
      "/activities/2024-05-best-university-club-award-national-cere/01.webp",
      "/activities/2024-05-best-university-club-award-national-cere/02.webp"
    ]
  },
  {
    "id": "2024-05-spacecraft-national-aerospace-event-asal",
    "date": "2024-05-05",
    "season": "2023-2024",
    "type": "flagship",
    "title": {
      "en": "SPACECRAFT National Aerospace Event (ASAL, CRAAG, Algerian Astronaut)",
      "fr": "Événement SPACECRAFT (ASAL, CRAAG, 11 clubs & associations)",
      "ar": "التظاهرة الفضائية SPACECRAFT بمشاركة الوكالة الفضائية ASAL وCRAAG"
    },
    "place": {
      "en": "Ziania Faculty of Medicine",
      "fr": "Faculté de Médecine Ziania",
      "ar": "كلية الطب الزيانية"
    },
    "image": "/activities/2024-05-spacecraft-national-aerospace-event-asal/01.webp",
    "gallery": [
      "/activities/2024-05-spacecraft-national-aerospace-event-asal/01.webp",
      "/activities/2024-05-spacecraft-national-aerospace-event-asal/02.webp",
      "/activities/2024-05-spacecraft-national-aerospace-event-asal/03.webp",
      "/activities/2024-05-spacecraft-national-aerospace-event-asal/04.webp"
    ]
  },
  {
    "id": "2024-04-the-mini-spell-in-bouz-marvel-edition-wi",
    "date": "2024-04-28",
    "season": "2023-2024",
    "type": "competition",
    "title": {
      "en": "The Mini Spell in Bouz: Marvel Edition (with Wati Club)",
      "fr": "Concours d’orthographe Mini Spell : Marvel Edition",
      "ar": "مسابقة التهجئة بالتعاون مع نادي واتي: نسخة مارفل"
    },
    "place": {
      "en": "Central Library",
      "fr": "Bibliothèque Centrale",
      "ar": "المكتبة المركزية"
    },
    "image": "/activities/2024-04-the-mini-spell-in-bouz-marvel-edition-wi/01.webp",
    "gallery": [
      "/activities/2024-04-the-mini-spell-in-bouz-marvel-edition-wi/01.webp",
      "/activities/2024-04-the-mini-spell-in-bouz-marvel-edition-wi/02.webp",
      "/activities/2024-04-the-mini-spell-in-bouz-marvel-edition-wi/03.webp"
    ]
  },
  {
    "id": "2024-04-sahra-science-the-mathematical-lens",
    "date": "2024-04-22",
    "season": "2023-2024",
    "type": "talks",
    "title": {
      "en": "Sahra Science: The Mathematical Lens",
      "fr": "Sahra Science : The Mathematical Lens",
      "ar": "سهرة علوم — العدسة الرياضية وتطبيقاتها في الحياة اليومية"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم"
    },
    "image": "/activities/2024-04-sahra-science-the-mathematical-lens/01.webp",
    "gallery": [
      "/activities/2024-04-sahra-science-the-mathematical-lens/01.webp",
      "/activities/2024-04-sahra-science-the-mathematical-lens/02.webp"
    ],
    "series": "sahra-science"
  },
  {
    "id": "2024-04-scientific-typesetting-with-latex-by-ime",
    "date": "2024-04-20",
    "season": "2023-2024",
    "type": "workshop",
    "title": {
      "en": "Scientific Typesetting with LaTeX (by Imene Bikouche)",
      "fr": "Atelier rédaction scientifique LaTeX (Imene Bikouche)",
      "ar": "ورشة كتابة النصوص والأوراق العلمية بنظام LaTeX (إيمان بيكوش)"
    },
    "place": {
      "en": "Central Library · Algiers 1 · 11:00",
      "fr": "Bibliothèque Centrale · Alger 1 · 11 h",
      "ar": "المكتبة المركزية · جامعة الجزائر 1 · 11:00"
    },
    "image": "/activities/2024-04-scientific-typesetting-with-latex-by-ime/01.webp",
    "time": "11:00"
  },
  {
    "id": "2024-04-youm-el-ilm-science-day-commemoration-an",
    "date": "2024-04-16",
    "season": "2023-2024",
    "type": "conference",
    "title": {
      "en": "Youm El Ilm (Science Day) Commemoration & Anniversary",
      "fr": "Célébration du 16 Avril — Youm El Ilm",
      "ar": "نشاط علمي بمناسبة يوم العلم (16 أفريل) وذكرى تأسيس النادي"
    },
    "place": {
      "en": "University of Algiers 1",
      "fr": "Université d’Alger 1",
      "ar": "جامعة الجزائر 1"
    },
    "image": "/activities/2024-04-youm-el-ilm-science-day-commemoration-an/01.webp",
    "gallery": [
      "/activities/2024-04-youm-el-ilm-science-day-commemoration-an/01.webp",
      "/activities/2024-04-youm-el-ilm-science-day-commemoration-an/02.webp"
    ]
  },
  {
    "id": "2024-03-1st-annual-inter-club-faculty-community-",
    "date": "2024-03-28",
    "season": "2023-2024",
    "type": "community",
    "title": {
      "en": "1st Annual Inter-Club & Faculty Community Iftar",
      "fr": "Iftar communautaire de la Faculté 2024",
      "ar": "الإفطار الجماعي التضامني بالتعاون مع كلية العلوم والنوادي"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم"
    },
    "image": "/activities/2024-03-1st-annual-inter-club-faculty-community-/01.webp",
    "gallery": [
      "/activities/2024-03-1st-annual-inter-club-faculty-community-/01.webp",
      "/activities/2024-03-1st-annual-inter-club-faculty-community-/02.webp",
      "/activities/2024-03-1st-annual-inter-club-faculty-community-/03.webp",
      "/activities/2024-03-1st-annual-inter-club-faculty-community-/04.webp"
    ],
    "series": "iftar"
  },
  {
    "id": "2024-03-programming-paradigms-conference-by-prof",
    "date": "2024-03-17",
    "season": "2023-2024",
    "type": "workshop",
    "title": {
      "en": "Programming Paradigms Conference (by Prof. Toumi Mohamed)",
      "fr": "Atelier langages de programmation (Prof. Toumi)",
      "ar": "ورشة لغات البرمجة وتطبيقاتها العلمية (البروفيسور تومي محمد)"
    },
    "place": {
      "en": "Central Library · Algiers 1",
      "fr": "Bibliothèque Centrale · Alger 1",
      "ar": "المكتبة المركزية"
    },
    "image": "/activities/2024-03-programming-paradigms-conference-by-prof/01.webp",
    "gallery": [
      "/activities/2024-03-programming-paradigms-conference-by-prof/01.webp",
      "/activities/2024-03-programming-paradigms-conference-by-prof/02.webp"
    ]
  },
  {
    "id": "2024-03-inaugural-pi-day-workshops-math-games",
    "date": "2024-03-14",
    "season": "2023-2024",
    "type": "conference",
    "title": {
      "en": "Inaugural Pi Day (π) Workshops & Math Games",
      "fr": "Journée de π : ateliers et défis mathématiques",
      "ar": "فعالية يوم باي (π) ومسابقات الرياضيات التفاعلية"
    },
    "place": {
      "en": "University of Algiers 1",
      "fr": "Université d’Alger 1",
      "ar": "جامعة الجزائر 1"
    },
    "image": "/activities/2024-03-inaugural-pi-day-workshops-math-games/01.webp",
    "gallery": [
      "/activities/2024-03-inaugural-pi-day-workshops-math-games/01.webp",
      "/activities/2024-03-inaugural-pi-day-workshops-math-games/02.webp"
    ]
  },
  {
    "id": "2024-03-scientific-storytelling-voiceover-studio",
    "date": "2024-03-10",
    "season": "2023-2024",
    "type": "workshop",
    "title": {
      "en": "Scientific Storytelling & Voiceover Studio Workshop (by Meriem Kelai)",
      "fr": "Atelier Voix off & prise de parole scientifique (Meriem Kelai)",
      "ar": "ورشة التعليق الصوتي وتقنيات الإلقاء العلمي (تقديم قلعي مريم)"
    },
    "place": {
      "en": "Workshops Hall, Central Library 1st Floor · 12:00",
      "fr": "Salle des ateliers, Bibliothèque Centrale 1er étage · 12 h",
      "ar": "قاعة الورشات · المكتبة المركزية (الطابق الأول) · 12:00"
    },
    "image": "/activities/2024-03-scientific-storytelling-voiceover-studio/01.webp",
    "time": "12:00"
  },
  {
    "id": "2024-03-a-la-bonne-heure-live-tv-interview-on-qu",
    "date": "2024-03-04",
    "season": "2023-2024",
    "type": "community",
    "title": {
      "en": "\"À la Bonne Heure\" Live TV Interview on Quanta Youth Impact",
      "fr": "Émission « À la Bonne Heure » sur Canal Algérie",
      "ar": "استضافة نادي كوانتا في برنامج À la Bonne Heure على قناة الجزائرية"
    },
    "place": {
      "en": "Canal Algérie TV",
      "fr": "Canal Algérie TV",
      "ar": "قناة الجزائرية"
    },
    "image": "/activities/2024-03-a-la-bonne-heure-live-tv-interview-on-qu/01.webp"
  },
  {
    "id": "2024-02-astro-ai-week-artificial-intelligence-ap",
    "date": "2024-02-29",
    "season": "2023-2024",
    "type": "conference",
    "title": {
      "en": "ASTRO AI Week: Artificial Intelligence Applications in Astronomy",
      "fr": "Semaine ASTRO AI : l’IA en astrophysique",
      "ar": "فعالية ASTRO AI حول تطبيقات الذكاء الاصطناعي في علوم الفضاء"
    },
    "place": {
      "en": "Dar El-Dhaka (29 Feb – 7 Mar)",
      "fr": "Maison de l’IA (29 fév – 7 mars)",
      "ar": "دار الذكاء الاصطناعي (29 فيفري – 7 مارس)"
    },
    "image": "/activities/2024-02-astro-ai-week-artificial-intelligence-ap/01.webp",
    "gallery": [
      "/activities/2024-02-astro-ai-week-artificial-intelligence-ap/01.webp",
      "/activities/2024-02-astro-ai-week-artificial-intelligence-ap/02.webp"
    ]
  },
  {
    "id": "2024-02-introduction-to-web-development-html-css",
    "date": "2024-02-24",
    "season": "2023-2024",
    "type": "workshop",
    "title": {
      "en": "Introduction to Web Development (HTML, CSS, JS by Nabil Lakrib)",
      "fr": "Atelier Développement Web (Nabil Lakrib)",
      "ar": "ورشة تطوير الويب HTML/CSS/JS من تقديم نبيل لقريب"
    },
    "place": {
      "en": "Central Library · Algiers 1 · 11:00",
      "fr": "Bibliothèque Centrale · Alger 1 · 11 h",
      "ar": "المكتبة المركزية · جامعة الجزائر 1 · 11:00"
    },
    "image": "/activities/2024-02-introduction-to-web-development-html-css/01.webp",
    "time": "11:00"
  },
  {
    "id": "2024-02-okrs-strategic-planning-key-results-meth",
    "date": "2024-02-13",
    "season": "2023-2024",
    "type": "workshop",
    "title": {
      "en": "OKRs Strategic Planning & Key Results Methodology Workshop",
      "fr": "Atelier planification stratégique OKRs",
      "ar": "ورشة منهجية التخطيط الاستراتيجي بالأهداف والنتائج الرئيسية (OKRs)"
    },
    "place": {
      "en": "Faculty of Sciences",
      "fr": "Faculté des Sciences",
      "ar": "كلية العلوم"
    },
    "image": "/activities/2024-02-okrs-strategic-planning-key-results-meth/01.webp"
  },
  {
    "id": "2024-02-team-building-field-outing-at-jardin-d-e",
    "date": "2024-02-02",
    "season": "2023-2024",
    "type": "community",
    "title": {
      "en": "Team Building & Field Outing at Jardin d’Essai",
      "fr": "Sortie de cohésion au Jardin d’Essai",
      "ar": "خرجة علمية وترفيهية بحديقة التجارب"
    },
    "place": {
      "en": "Jardin d’Essai du Hamma",
      "fr": "Jardin d’Essai du Hamma",
      "ar": "حديقة التجارب بالحامة"
    },
    "image": "/activities/2024-02-team-building-field-outing-at-jardin-d-e/01.webp"
  },
  {
    "id": "2024-01-growth-marketing-workshop-for-scientific",
    "date": "2024-01-27",
    "season": "2023-2024",
    "type": "workshop",
    "title": {
      "en": "Growth Marketing Workshop for Scientific Initiatives",
      "fr": "Atelier Growth Marketing digital",
      "ar": "ورشة التسويق الرقمي وتطوير المشاريع العلمية"
    },
    "place": {
      "en": "NeuronCowork · Algiers",
      "fr": "NeuronCowork · Alger",
      "ar": "فضاء NeuronCowork"
    },
    "image": "/activities/2024-01-growth-marketing-workshop-for-scientific/01.webp",
    "gallery": [
      "/activities/2024-01-growth-marketing-workshop-for-scientific/01.webp",
      "/activities/2024-01-growth-marketing-workshop-for-scientific/02.webp"
    ]
  },
  {
    "id": "2023-12-space-cinema-scientific-debate-movie-day",
    "date": "2023-12-28",
    "season": "2023-2024",
    "type": "talks",
    "title": {
      "en": "Space Cinema & Scientific Debate Movie Day (Interstellar)",
      "fr": "Ciné-débat Sciences & Espace (Interstellar)",
      "ar": "يوم الفيلم العلمي ومناقشة أفلام استكشاف الفضاء (Interstellar)"
    },
    "place": {
      "en": "House of Artificial Intelligence (DAI) · 10:30",
      "fr": "Maison de l’IA (DAI) · 10 h 30",
      "ar": "دار الذكاء الاصطناعي · 10:30"
    },
    "image": "/activities/2023-12-space-cinema-scientific-debate-movie-day/01.webp",
    "time": "10:30"
  },
  {
    "id": "2023-12-wissam-al-alim-organization-assistance",
    "date": "2023-12-25",
    "season": "2023-2024",
    "type": "flagship",
    "title": {
      "en": "Wissam Al-Alim Organization Assistance",
      "fr": "Appui à l’organisation de Wissam Al-Alim",
      "ar": "المشاركة في تنظيم حفل توزيع وسام العالم الجزائري"
    },
    "place": {
      "en": "Atlas Hall · Bab El Oued",
      "fr": "Salle Atlas · Bab El Oued",
      "ar": "قاعة الأطلس · باب الواد"
    },
    "image": "/activities/2023-12-wissam-al-alim-organization-assistance/01.webp"
  },
  {
    "id": "2023-12-race-to-space-2-bonjour-d-algerie-tv-bro",
    "date": "2023-12-14",
    "season": "2023-2024",
    "type": "flagship",
    "title": {
      "en": "Race To Space 2 + \"Bonjour d’Algérie\" TV Broadcast (15 Dec)",
      "fr": "Race To Space 2 + Passage TV Canal Algérie",
      "ar": "تظاهرة Race to Space 2 واستضافة قناة الجزائرية (Bonjour d’Algérie)"
    },
    "place": {
      "en": "Amphi Ben Baatouch + Canal Algérie",
      "fr": "Amphi Ben Baatouch + Canal Algérie",
      "ar": "قاعة بن بعطوش وقناة الجزائرية"
    },
    "image": "/activities/2023-12-race-to-space-2-bonjour-d-algerie-tv-bro/06.webp",
    "gallery": [
      "/activities/2023-12-race-to-space-2-bonjour-d-algerie-tv-bro/06.webp",
      "/activities/2023-12-race-to-space-2-bonjour-d-algerie-tv-bro/01.webp",
      "/activities/2023-12-race-to-space-2-bonjour-d-algerie-tv-bro/02.webp",
      "/activities/2023-12-race-to-space-2-bonjour-d-algerie-tv-bro/03.webp",
      "/activities/2023-12-race-to-space-2-bonjour-d-algerie-tv-bro/04.webp",
      "/activities/2023-12-race-to-space-2-bonjour-d-algerie-tv-bro/05.webp"
    ],
    "series": "race-to-space"
  },
  {
    "id": "2023-11-international-day-of-solidarity-with-the",
    "date": "2023-11-29",
    "season": "2023-2024",
    "type": "community",
    "title": {
      "en": "International Day of Solidarity with the Palestinian People",
      "fr": "Journée internationale de solidarité avec la Palestine",
      "ar": "اليوم العالمي للتضامن مع الشعب الفلسطيني بالتنسيق مع نيابة الجامعة"
    },
    "place": {
      "en": "Dar El-Dhaka (DAI)",
      "fr": "Maison de l’IA (DAI)",
      "ar": "دار الذكاء الاصطناعي"
    },
    "image": "/activities/2023-11-international-day-of-solidarity-with-the/01.webp",
    "gallery": [
      "/activities/2023-11-international-day-of-solidarity-with-the/01.webp",
      "/activities/2023-11-international-day-of-solidarity-with-the/02.webp"
    ]
  },
  {
    "id": "2023-11-introduction-to-python-programming-works",
    "date": "2023-11-25",
    "season": "2023-2024",
    "type": "workshop",
    "title": {
      "en": "Introduction to Python Programming Workshop (by Alaa Eddine Siouane)",
      "fr": "Atelier Python (Alaa Eddine Siouane)",
      "ar": "ورشة مقدمة إلى البرمجة بلغة Python (علاء الدين سيوان)"
    },
    "place": {
      "en": "Central Library · Algiers 1",
      "fr": "Bibliothèque Centrale · Alger 1",
      "ar": "المكتبة المركزية"
    },
    "image": "/activities/2023-11-introduction-to-python-programming-works/01.webp"
  },
  {
    "id": "2023-11-welcome-day-2023-open-campus-exchange",
    "date": "2023-11-18",
    "season": "2023-2024",
    "type": "community",
    "title": {
      "en": "Welcome Day 2023 Open Campus Exchange",
      "fr": "Welcome Day 2023 à la Maison de l’IA",
      "ar": "يوم الاستقبال الترحيبي بدار الذكاء الاصطناعي"
    },
    "place": {
      "en": "Dar El-Dhaka (DAI)",
      "fr": "Maison de l’IA (DAI)",
      "ar": "دار الذكاء الاصطناعي"
    },
    "image": "/activities/2023-11-welcome-day-2023-open-campus-exchange/01.webp",
    "gallery": [
      "/activities/2023-11-welcome-day-2023-open-campus-exchange/01.webp",
      "/activities/2023-11-welcome-day-2023-open-campus-exchange/02.webp"
    ],
    "series": "welcome-day"
  },
  {
    "id": "2023-10-space-astronomy-week-at-usthb-physica-cl",
    "date": "2023-10-25",
    "season": "2023-2024",
    "type": "community",
    "title": {
      "en": "Space & Astronomy Week at USTHB (Physica Club Invitation)",
      "fr": "Semaine Astronomique à l’USTHB (Physica Club)",
      "ar": "المشاركة في أسبوع الفضاء الفلكي بجامعة باب الزوار"
    },
    "place": {
      "en": "USTHB · Bab Ezzouar",
      "fr": "USTHB · Bab Ezzouar",
      "ar": "جامعة USTHB · باب الزوار"
    },
    "image": "/activities/2023-10-space-astronomy-week-at-usthb-physica-cl/01.webp",
    "gallery": [
      "/activities/2023-10-space-astronomy-week-at-usthb-physica-cl/01.webp",
      "/activities/2023-10-space-astronomy-week-at-usthb-physica-cl/02.webp"
    ]
  },
  {
    "id": "2023-10-academic-year-opening-presentations-stud",
    "date": "2023-10-20",
    "season": "2023-2024",
    "type": "community",
    "title": {
      "en": "Academic Year Opening Presentations & Student Reception",
      "fr": "Journée d’ouverture universitaire & stands",
      "ar": "عروض افتتاح السنة الجامعية واستقبال الطلبة الجدد"
    },
    "place": {
      "en": "University of Algiers 1",
      "fr": "Université d’Alger 1",
      "ar": "جامعة الجزائر 1"
    },
    "image": "/activities/2023-10-academic-year-opening-presentations-stud/01.webp",
    "gallery": [
      "/activities/2023-10-academic-year-opening-presentations-stud/01.webp",
      "/activities/2023-10-academic-year-opening-presentations-stud/02.webp"
    ]
  },
  {
    "id": "2023-10-pink-october-breast-cancer-awareness-cam",
    "date": "2023-10-16",
    "season": "2023-2024",
    "type": "community",
    "title": {
      "en": "Pink October Breast Cancer Awareness Campaign (3 days)",
      "fr": "Campagne Octobre Rose avec la Vice-Rectrice RELEX",
      "ar": "حملة أكتوبر الوردي للتوعية بالكشف المبكر (16–18 أكتوبر)"
    },
    "place": {
      "en": "University Medical Center · Algiers 1",
      "fr": "Centre médical universitaire",
      "ar": "جامعة الجزائر 1 والمركز الطبي"
    },
    "image": "/activities/2023-10-pink-october-breast-cancer-awareness-cam/01.webp",
    "gallery": [
      "/activities/2023-10-pink-october-breast-cancer-awareness-cam/01.webp",
      "/activities/2023-10-pink-october-breast-cancer-awareness-cam/02.webp"
    ]
  },
  {
    "id": "2023-08-22-future-of-creativity-kids-ai-open-day",
    "date": "2023-08-22",
    "season": "2022-2023",
    "type": "flagship",
    "time": "09:00",
    "title": {
      "en": "Open Day: Future of Creativity — Kids’ Journey in AI (مستقبل الإبداع)",
      "fr": "Open Day : Le futur de la créativité — L’IA pour les enfants",
      "ar": "اليوم المفتوح «مستقبل الإبداع»: رحلة الأطفال نحو الذكاء الاصطناعي"
    },
    "place": {
      "en": "National House of Artificial Intelligence (DAI) · Algiers 1 · 09:00",
      "fr": "Maison Nationale de l’IA (DAI) · Alger 1 · 09 h",
      "ar": "الدار الوطنية للذكاء الاصطناعي · جامعة الجزائر 1 · 09:00"
    },
    "summary": {
      "en": "Kids’ AI and robotics discovery Open Day hosted at AI House alongside the University of Algiers 1 Business Incubator, officially sponsored by Techno Stationery.",
      "fr": "Journée d’initiation des enfants à l’IA et à la robotique à la Maison de l’IA avec l’Incubateur d’Alger 1, sponsorisée par Techno Stationery.",
      "ar": "يوم مفتوح لاكتشاف الذكاء الاصطناعي والروبوتيك موجّه للأطفال بدار الذكاء الاصطناعي بالتعاون مع حاضنة أعمال جامعة الجزائر 1 وبرعاية رسمية من Techno Stationery."
    },
    "image": "/activities/2023-08-22-future-of-creativity-kids-ai-open-day/01.webp"
  },
  {
    "id": "2023-08-visiophysics-national-olympiad-algerian-",
    "date": "2023-08-13",
    "season": "2023-2024",
    "type": "competition",
    "title": {
      "en": "VisioPhysics National Olympiad (Algerian Young Physicists × Physica × Quanta)",
      "fr": "VisioPhysics : concours et ateliers de physique",
      "ar": "ورشة ومسابقة VisioPhysics بالشراكة مع نادي فيزيكا"
    },
    "place": {
      "en": "Online (6 days)",
      "fr": "En ligne (13–18 août)",
      "ar": "عن بُعد (13–18 أوت)"
    },
    "image": "/activities/2023-08-visiophysics-national-olympiad-algerian-/01.webp"
  },
  {
    "id": "2023-07-introduction-to-python-ramzy-kemmoun",
    "date": "2023-07-08",
    "season": "2022-2023",
    "type": "workshop",
    "title": {
      "en": "Introduction to Python Workshop (by Ramzy Kemmoun)",
      "fr": "Atelier Introduction à Python (par Ramzy Kemmoun)",
      "ar": "ورشة مدخل إلى لغة بايثون (بتأطير رمزي كمون)"
    },
    "place": {
      "en": "Online · Google Meet · 18:00",
      "fr": "En ligne · Google Meet · 18 h",
      "ar": "عن بُعد · Google Meet · 18:00"
    },
    "summary": {
      "en": "Summer beginner programming workshop led by Ramzy Kemmoun introducing Python syntax, variables, loops, and foundational problem-solving.",
      "fr": "Atelier d’initiation à la programmation Python animé en ligne par Ramzy Kemmoun pour les étudiants débutants.",
      "ar": "ورشة صيفية عبر الإنترنت قدّمها رمزي كمون لتعليم أساسيات البرمجة بلغة Python للطلبة المبتدئين."
    },
    "image": "/activities/2023-07-introduction-to-python-ramzy-kemmoun/01.webp",
    "time": "18:00"
  },
  {
    "id": "2023-06-qodwa-tv-show-appearance",
    "date": "2023-06-15",
    "season": "2022-2023",
    "type": "community",
    "title": {
      "en": "“Qodwa” (قدوة) TV Broadcast Feature — Channel 7 El Maarifa",
      "fr": "Passage TV « Qodwa » (قدوة) — Chaîne 7 El Maarifa (EPTV)",
      "ar": "ظهور تلفزيوني في برنامج «قدوة» — قناة المعرفة TV7"
    },
    "place": {
      "en": "Algerian Public TV · Channel 7 (قناة المعرفة)",
      "fr": "Télévision publique algérienne · Chaîne 7 El Maarifa",
      "ar": "التلفزيون الجزائري · قناة المعرفة السابعة (TV7)"
    },
    "summary": {
      "en": "Television appearance on the Algerian youth program Qodwa highlighting Quanta Scientific Club’s student-led science outreach and community culture.",
      "fr": "Passage télévisé dans l’émission « Qodwa » mettant en avant les initiatives scientifiques et culturelles des étudiants de Quanta.",
      "ar": "ظهور إعلامي لوفد من طلبة وطالبات نادي كوانتا العلمي في برنامج «قدوة» للتعريف برسالة النادي ونشاطاته العلمية."
    },
    "image": "/activities/2023-06-qodwa-tv-show-appearance/01.webp",
    "time": "21:00 (Thu)"
  },
  {
    "id": "2023-05-national-student-day-exhibition",
    "date": "2023-05-19",
    "season": "2022-2023",
    "type": "flagship",
    "title": {
      "en": "National Student Day Exhibition (67th Anniv. of May 19, 1956)",
      "fr": "Exposition Journée nationale de l’étudiant (67e anniv. du 19 mai 1956)",
      "ar": "معرض عيد الطالب الوطني 19 ماي (الذكرى 67)"
    },
    "place": {
      "en": "University of Algiers 1 Campus",
      "fr": "Campus · Université d’Alger 1",
      "ar": "حرم جامعة الجزائر 1"
    },
    "summary": {
      "en": "Scientific clubs exhibition where Quanta presented quantum computing, robotics, and biology showcases alongside CS, Chemistry, and Pharmacy clubs.",
      "fr": "Exposition des clubs scientifiques où Quanta a présenté des stands en informatique quantique, robotique et biologie.",
      "ar": "معرض النوادي العلمية الذي عرض فيه نادي كوانتا أجنحة الحوسبة الكمومية والروبوتيك والبيولوجيا رفقة نوادي الكلية والمكتبة المركزية."
    },
    "image": "/activities/2023-05-national-student-day-exhibition/01.webp"
  },
  {
    "id": "2023-04-15-pop-sci-darija-1st-ed-finale",
    "date": "2023-04-15",
    "season": "2022-2023",
    "type": "competition",
    "time": "09:30",
    "title": {
      "en": "Pop-Sci Darija (1st Edition) — Grand Finale Ceremony (Kaleem × Curie × Quanta)",
      "fr": "Pop-Sci Darija (1re édition) — Grande Finale (Kaleem × Curie × Quanta)",
      "ar": "الحفل الختامي لمسابقة Pop-Sci Darija (الطبعة الأولى · المعهد العالي للعلوم)"
    },
    "place": {
      "en": "Lecture Hall · Higher Institute of Sciences (HIS) · 09:30",
      "fr": "Amphithéâtre · Higher Institute of Sciences (HIS) · 09 h 30",
      "ar": "قاعة المحاضرات · المعهد العالي للعلوم (HIS) · 09:30"
    },
    "summary": {
      "en": "Grand finale ceremony of the Pop-Sci Darija 1st Edition at HIS with co-organizers Kaleem Club and Curie IT Club, supported by sponsors Techno Stationery, Mersa Trade, WinSmile, and Tugna.",
      "fr": "Cérémonie finale de Pop-Sci Darija au HIS avec Kaleem Club et Curie IT Club, soutenue par Techno Stationery, Mersa Trade, WinSmile et Tugna.",
      "ar": "الحفل الختامي وتكريم الفائزين بالطبعة الأولى من مسابقة التبسيط العلمي بالمعهد العالي للعلوم (HIS) رفقة نادي كليم وكوري ورعاية Techno Stationery وMersa Trade وWinSmile وTugna."
    },
    "image": "/activities/2023-04-15-pop-sci-darija-1st-ed-finale/01.webp"
  },
  {
    "id": "2023-05-open-study-day-economic",
    "date": "2023-04-10",
    "season": "2022-2023",
    "type": "conference",
    "title": {
      "en": "Open Study Day: The Economic Impact of AI (+ Startup & SME Workshops)",
      "fr": "Journée d’étude ouverte : Impact économique de l’IA (+ Ateliers Startups & PME)",
      "ar": "يوم دراسي مفتوح: الأثر الاقتصادي للذكاء الاصطناعي وورشات المؤسسات الناشئة"
    },
    "place": {
      "en": "Artificial Intelligence House (DAI) · Algiers 1 · 09:00",
      "fr": "Maison de l’IA (DAI) · Alger 1 · 09 h",
      "ar": "دار الذكاء الاصطناعي · جامعة الجزائر 1 · 09:00"
    },
    "summary": {
      "en": "Open study day and practical training workshops for startups and SMEs co-hosted with Dar Al-Dhakaa Al-Istinaai (AI House Algeria) and University of Algiers 1.",
      "fr": "Journée d’étude et ateliers pratiques dédiés aux startups et PME avec la Maison de l’IA et l’Université d’Alger 1.",
      "ar": "يوم دراسي مفتوح وورشات تكوينية عملية للشركات الناشئة والمؤسسات الصغرى بالتعاون مع دار الذكاء الاصطناعي وجامعة الجزائر 1."
    },
    "image": "/activities/2023-05-open-study-day-economic/01.webp",
    "time": "09:00"
  },
  {
    "id": "2023-04-wordpress-development-and-freelance",
    "date": "2023-04-07",
    "season": "2022-2023",
    "type": "workshop",
    "title": {
      "en": "WordPress Development & Freelance Workshop (by Boudis Hiba)",
      "fr": "Atelier Développement WordPress & Freelance (par Boudis Hiba)",
      "ar": "ورشة تطوير مواقع ووردبريس والعمل الحرّ (بتأطير بوديس هبة)"
    },
    "place": {
      "en": "Online · Google Meet · 22:00",
      "fr": "En ligne · Google Meet · 22 h",
      "ar": "عن بُعد · Google Meet · 22:00"
    },
    "summary": {
      "en": "Online evening workshop led by Boudis Hiba covering WordPress site building, client workflows, and launching a student freelance path.",
      "fr": "Atelier en ligne animé par Boudis Hiba sur la création de sites WordPress et les bases du freelancing étudiant.",
      "ar": "ورشة مسائية عبر Google Meet قدّمتها بوديس هبة حول بناء المواقع باستخدام WordPress وأساسيات العمل الحرّ للطلبة."
    },
    "image": "/activities/2023-04-wordpress-development-and-freelance/01.webp",
    "time": "22:00"
  },
  {
    "id": "2023-03-majalis-al-nour-ramadan-circles",
    "date": "2023-03-24",
    "season": "2022-2023",
    "type": "community",
    "title": {
      "en": "Majalis Al-Nour — Ramadan Study Circles (Girls Branch)",
      "fr": "Majalis Al-Nour — Cercles d’étude du Ramadan (pôle féminin)",
      "ar": "مجالس النور — حلقات تدارس سورة النور (فرع البنات)"
    },
    "place": {
      "en": "Online · Ramadan Study Program (2–13 Ramadan)",
      "fr": "En ligne · Programme du Ramadan (2–13 Ramadan)",
      "ar": "عن بُعد · برنامج رمضاني (2–13 رمضان)"
    },
    "summary": {
      "en": "Twelve-night Ramadan study circle organized by Quanta’s Girls Branch dedicated to Tafsir al-Sa’di, reflection, and memorization of Surah Al-Nur.",
      "fr": "Programme ramadanesque de douze soirées organisé par le pôle féminin autour de l’exégèse et de la méditation de la sourate An-Nur.",
      "ar": "برنامج رمضاني امتدّ من 2 إلى 13 رمضان بتنظيم فرع البنات لتدارس تفسير السعدي وتدبّر وحفظ سورة النور."
    },
    "image": "/activities/2023-03-majalis-al-nour-ramadan-circles/01.webp"
  },
  {
    "id": "2023-01-central-library-guided-visit",
    "date": "2023-03-23",
    "season": "2022-2023",
    "type": "community",
    "title": {
      "en": "Central Library Educational & Discovery Visit",
      "fr": "Visite éducative et découverte de la Bibliothèque centrale",
      "ar": "زيارة علمية واستكشافية إلى المكتبة المركزية بن يوسف بن خدة"
    },
    "place": {
      "en": "Central Library “Ben Youssef Ben Khedda” · Algiers 1",
      "fr": "Bibliothèque centrale « Benyoucef Benkhedda » · Alger 1",
      "ar": "المكتبة المركزية بن يوسف بن خدة · جامعة الجزائر 1"
    },
    "summary": {
      "en": "Guided discovery visit through the historic University of Algiers 1 Central Library (founded 1909, over 1 million volumes).",
      "fr": "Visite guidée de la Bibliothèque centrale historique d’Alger 1 (fondée en 1909, plus d’un million d’ouvrages).",
      "ar": "زيارة استكشافية لأروقة المكتبة المركزية التاريخية لجامعة الجزائر 1 (تأسست 1909 وتضمّ أكثر من مليون مجلّد)."
    },
    "image": "/activities/2023-01-central-library-guided-visit/01.webp"
  },
  {
    "id": "2023-03-introduction-to-web-development-frameworks",
    "date": "2023-03-04",
    "season": "2022-2023",
    "type": "workshop",
    "title": {
      "en": "Introduction to Web Development & Frameworks (by Ayache Kamel Eddine)",
      "fr": "Atelier Introduction au développement Web & Frameworks (Ayache K. Eddine)",
      "ar": "ورشة مدخل إلى تطوير الويب وأطر العمل (بتأطير عياش كمال الدين)"
    },
    "place": {
      "en": "House of Artificial Intelligence (DAI) · Algiers 1 · 10:00",
      "fr": "Maison de l’IA (DAI) · Alger 1 · 10 h",
      "ar": "دار الذكاء الاصطناعي · جامعة الجزائر 1 · 10:00"
    },
    "summary": {
      "en": "Hands-on web engineering workshop hosted at the House of Artificial Intelligence with Ayache Kamel Eddine introducing modern web stacks and frameworks.",
      "fr": "Atelier pratique à la Maison de l’IA animé par Ayache Kamel Eddine présentant les technologies et frameworks modernes du web.",
      "ar": "ورشة حضورية في دار الذكاء الاصطناعي قدّمها عياش كمال الدين للتعريف بأساسيات تطوير الويب وأطر العمل الحديثة."
    },
    "image": "/activities/2023-03-introduction-to-web-development-frameworks/01.webp",
    "time": "10:00"
  },
  {
    "id": "2023-02-27-pop-sci-darija-1st-ed-launch",
    "date": "2023-02-27",
    "season": "2022-2023",
    "type": "competition",
    "title": {
      "en": "Pop-Sci Darija (1st Edition) — Call & Competition Launch",
      "fr": "Pop-Sci Darija (1re édition) — Appel à candidatures & lancement",
      "ar": "مسابقة التبسيط العلمي بالدارجة Pop-Sci Darija (الطبعة الأولى · الإطلاق)"
    },
    "place": {
      "en": "University of Algiers 1 & Higher Institute of Sciences (HIS)",
      "fr": "Université d’Alger 1 & Higher Institute of Sciences (HIS)",
      "ar": "جامعة الجزائر 1 والمعهد العالي للعلوم (HIS)"
    },
    "summary": {
      "en": "Inter-university popular science competition in Algerian Darija co-organized with Kaleem Club (HIS) and Curie IT Club across physics, chemistry, math, CS, biology, medicine, and geology.",
      "fr": "Compétition de vulgarisation scientifique en darija co-organisée avec Kaleem Club (HIS) et Curie IT Club dans sept disciplines.",
      "ar": "مسابقة طلابية لتبسيط العلوم بالدارجة الجزائرية بالشراكة مع نادي كليم (HIS) ونادي كوري في الفيزياء والكيمياء والرياضيات والبيولوجيا والإعلام الآلي والطب والجيولوجيا."
    },
    "image": ""
  },
  {
    "id": "2023-02-quanta-talks-quantum-physics",
    "date": "2023-02-23",
    "season": "2022-2023",
    "type": "talks",
    "series": "quanta-talks",
    "title": {
      "en": "Quanta Talks: Quantum Physics",
      "fr": "Quanta Talks : Physique quantique",
      "ar": "حوارات كوانتا: فيزياء الكمّ"
    },
    "place": {
      "en": "Le Jardin (Enclosed Garden) · University of Algiers 1 · 13:00",
      "fr": "Le Jardin · Université d’Alger 1 · 13 h",
      "ar": "حديقة الكلية · جامعة الجزائر 1 · 13:00"
    },
    "summary": {
      "en": "Quanta Talks debate covering the history of quantum mechanics, the Heisenberg Uncertainty Principle, wave-particle duality, and quantum computing.",
      "fr": "Session Quanta Talks consacrée à l’histoire de la mécanique quantique, au principe d’incertitude de Heisenberg, à la dualité onde-corpuscule et à l’informatique quantique.",
      "ar": "جلسة حوارية من سلسلة Quanta Talks تناولت تاريخ ميكانيكا الكمّ، مبدأ هايزنبرغ للارتياب، ازدواجية الموجة والجسيم والحوسبة الكمومية."
    },
    "image": "/activities/2023-02-quanta-talks-quantum-physics/01.webp",
    "time": "13:00"
  },
  {
    "id": "2023-04-artificial-intelligence-conference",
    "date": "2023-02-16",
    "season": "2022-2023",
    "type": "conference",
    "title": {
      "en": "Artificial Intelligence Conference (Keynote: Dr. Riyadh Baghdadi — NYU AD / MIT)",
      "fr": "Conférence Intelligence Artificielle (Dr Riyadh Baghdadi — NYU AD / MIT)",
      "ar": "ندوة الذكاء الاصطناعي (بتأطير د. رياض بغدادي — NYU Abu Dhabi / MIT)"
    },
    "place": {
      "en": "Amphi Ben Baatouch · Faculty of Sciences · 13:00",
      "fr": "Amphi Ben Baatouch · Faculté des Sciences · 13 h",
      "ar": "مدرّج بن بعطوش · كلية العلوم · 13:00"
    },
    "summary": {
      "en": "Full-amphitheatre conference by Dr. Riyadh Baghdadi (Asst. Prof. of CS at NYU Abu Dhabi, Research Affiliate at MIT, Sorbonne & ESI alumnus) on compilers and applied machine learning.",
      "fr": "Conférence en amphi comble animée par le Dr Riyadh Baghdadi (NYU Abu Dhabi, affilié MIT, diplômé ESI & Sorbonne) sur les compilateurs et le Machine Learning.",
      "ar": "ندوة كبرى في مدرّج بن بعطوش قدّمها الدكتور رياض بغدادي (أستاذ مساعد بجامعة نيويورك أبوظبي وباحث منتسب بـ MIT وخريج ESI والسوربون) حول المصرّفات والذكاء الاصطناعي."
    },
    "image": "/activities/2023-04-artificial-intelligence-conference/01.webp",
    "time": "13:00"
  },
  {
    "id": "2023-02-09-quanta-talks-launch-weekly-debate",
    "date": "2023-02-09",
    "season": "2022-2023",
    "type": "talks",
    "series": "quanta-talks",
    "time": "13:30",
    "title": {
      "en": "Quanta Talks Launch — Inaugural Weekly Debate Session",
      "fr": "Lancement de Quanta Talks — Première session de débat hebdomadaire",
      "ar": "إطلاق سلسلة حوارات كوانتا (Quanta Talks) — الجلسة الافتتاحية"
    },
    "place": {
      "en": "Le Jardin · University of Algiers 1 · 13:30",
      "fr": "Le Jardin · Université d’Alger 1 · 13 h 30",
      "ar": "حديقة الكلية · جامعة الجزائر 1 · 13:30"
    },
    "summary": {
      "en": "Official launch of the flagship Quanta Talks weekly scientific debate series in the Faculty Garden covering physics, computer science, and trending research.",
      "fr": "Lancement officiel de la série Quanta Talks dans le jardin de la faculté autour de débats en physique, informatique et actualité scientifique.",
      "ar": "الافتتاح الرسمي لسلسلة اللقاءات الحوارية الأسبوعية Quanta Talks في حديقة الكلية لمناقشة قضايا الفيزياء والإعلام الآلي والعلوم المعاصرة."
    },
    "image": "/activities/2023-02-09-quanta-talks-launch-weekly-debate/01.webp",
    "gallery": [
      "/activities/2023-02-09-quanta-talks-launch-weekly-debate/01.webp",
      "/activities/2023-02-09-quanta-talks-launch-weekly-debate/02.webp"
    ]
  },
  {
    "id": "2023-05-race-to-space-1st-edition",
    "date": "2022-11-26",
    "season": "2022-2023",
    "type": "flagship",
    "series": "race-to-space",
    "title": {
      "en": "Race To Space (1st Edition): The Sun & Comets (with CRAAG)",
      "fr": "Race To Space (1re édition) : Le Soleil & les comètes (avec CRAAG)",
      "ar": "سباق نحو الفضاء (الطبعة الأولى): الشمس والمذنّبات بمشاركة CRAAG"
    },
    "place": {
      "en": "Faculty of Sciences Garden · University of Algiers 1",
      "fr": "Jardin de la Faculté des Sciences · Université d’Alger 1",
      "ar": "ساحة كلية العلوم · جامعة الجزائر 1"
    },
    "summary": {
      "en": "Opening event of the 2022–2023 academic year: astronomy conference on the Sun and comets led with researchers from CRAAG (Bouzaréah) plus telescope observation.",
      "fr": "Premier événement de l’année 2022–2023 : conférence sur le Soleil et les comètes avec les chercheurs du CRAAG et observation au télescope.",
      "ar": "أولى تظاهرات الموسم الجامعي 2022–2023: ندوة فلكية حول الشمس والمذنّبات بالتعاون مع باحثي مركز CRAAG مع رصد بالتلسكوبات."
    },
    "image": "/activities/2023-05-race-to-space-1st-edition/01.webp"
  },
  {
    "id": "2022-11-24-welcome-to-open-day-2022",
    "date": "2022-11-24",
    "season": "2022-2023",
    "type": "flagship",
    "series": "welcome-day",
    "title": {
      "en": "Welcome To: Open Day 2022",
      "fr": "Welcome To : Open Day 2022",
      "ar": "اليوم الترحيبي المفتوح Open Day 2022"
    },
    "place": {
      "en": "University of Algiers 1",
      "fr": "Université d’Alger 1",
      "ar": "جامعة الجزائر 1"
    },
    "summary": {
      "en": "University of Algiers 1 Open Day welcoming new cohorts of science students to Quanta’s first full academic season.",
      "fr": "Journée portes ouvertes à l’Université d’Alger 1 pour accueillir la nouvelle promotion d’étudiants.",
      "ar": "أوّل يوم ترحيبي مفتوح لاستقبال الطلبة الجدد وتعريفهم بنادي كوانتا وفرقه العلمية."
    },
    "image": "/activities/2022-11-24-welcome-to-open-day-2022/01.webp"
  },
  {
    "id": "2022-11-spell-in-bouz-competition",
    "date": "2022-05-26",
    "season": "2022-2023",
    "type": "competition",
    "title": {
      "en": "Spell in BOUZ (3rd Edition Finale, with WATI Club)",
      "fr": "Spell in BOUZ (3e édition · Finale, avec le club WATI)",
      "ar": "نهائي مسابقة Spell in BOUZ (الطبعة الثالثة بالشراكة مع نادي WATI)"
    },
    "place": {
      "en": "University of Algiers 2 · Bouzaréah",
      "fr": "Université d’Alger 2 · Bouzaréah",
      "ar": "جامعة الجزائر 2 · بوزريعة"
    },
    "summary": {
      "en": "Grand finale of the 3rd Spell in BOUZ inter-university competition co-organized with WATI Club and hosted with University of Algiers 2.",
      "fr": "Grande finale de la 3e édition de Spell in BOUZ co-organisée avec le club WATI à l’Université d’Alger 2 (Bouzaréah).",
      "ar": "النهائي الكبير للطبعة الثالثة من مسابقة Spell in BOUZ بالشراكة مع نادي WATI واستضافة جامعة الجزائر 2 ببوزريعة."
    },
    "image": "/activities/2022-11-spell-in-bouz-competition/01.webp"
  },
  {
    "id": "2022-05-14-spell-in-bouz-3rd-algiers1-stage",
    "date": "2022-05-14",
    "season": "2022-2023",
    "type": "competition",
    "time": "10:00",
    "title": {
      "en": "Spell in BOUZ (3rd Edition · Algiers 1 Stage, with WATI Club)",
      "fr": "Spell in BOUZ (3e édition · Étape Alger 1, avec le club WATI)",
      "ar": "مسابقة Spell in BOUZ (الطبعة الثالثة · مرحلة جامعة الجزائر 1)"
    },
    "place": {
      "en": "Faculty of Sciences · University of Algiers 1 · 10:00",
      "fr": "Faculté des Sciences · Université d’Alger 1 · 10 h",
      "ar": "كلية العلوم · جامعة الجزائر 1 · 10:00"
    },
    "summary": {
      "en": "University of Algiers 1 Faculty of Sciences qualifying stage of the 3rd Spell in BOUZ competition, co-organized with WATI Club.",
      "fr": "Étape qualificative à la Faculté des Sciences d’Alger 1 de la 3e édition de Spell in BOUZ en collaboration avec le club WATI.",
      "ar": "التصفيات الأولية بكلية العلوم بجامعة الجزائر 1 للطبعة الثالثة من مسابقة Spell in BOUZ بالشراكة مع نادي WATI."
    },
    "image": ""
  },
  {
    "id": "2022-04-16-quanta-founding-science-day",
    "date": "2022-04-16",
    "season": "2022-2023",
    "type": "flagship",
    "title": {
      "en": "Founding of Quanta Scientific Club — National Science Day (16 April 2022)",
      "fr": "Fondation du Club Scientifique Quanta — Journée du Savoir (16 avril 2022)",
      "ar": "تأسيس نادي كوانتا العلمي — يوم العلم الوطني (16 أفريل 2022)"
    },
    "place": {
      "en": "Faculty of Sciences · University of Algiers 1",
      "fr": "Faculté des Sciences · Université d’Alger 1",
      "ar": "كلية العلوم · جامعة الجزائر 1"
    },
    "summary": {
      "en": "The founding ceremony on National Science Day, 16 April 2022, when a group of Faculty of Sciences students launched Quanta Scientific Club at the University of Algiers 1.",
      "fr": "Cérémonie fondatrice du 16 avril 2022, Journée du Savoir, marquant la naissance du Club Scientifique Quanta à la Faculté des Sciences d’Alger 1.",
      "ar": "الاحتفالية التأسيسية يوم العلم 16 أفريل 2022 التي شهدت ميلاد نادي كوانتا العلمي بكلية العلوم بجامعة الجزائر 1."
    },
    "image": "/activities/2022-04-16-quanta-founding-science-day/01.webp"
  },
  {
    "id": "2022-04-14-youm-el-ilm-al-ulama-marifa",
    "date": "2022-04-14",
    "season": "2022-2023",
    "type": "conference",
    "time": "10:30 – 12:00",
    "title": {
      "en": "Youm El Ilm Scientific Seminar: “Al-Ulama Ma’rifa” (العلماء معرفة)",
      "fr": "Séminaire Journée du Savoir : « Al-Ulama Ma’rifa » (العلماء معرفة)",
      "ar": "ندوة يوم العلم الكبرى: «العلماء معرفة» (ابن باديس والحافظي الأزهري)"
    },
    "place": {
      "en": "Amphi Ben Baatouch · Faculty of Sciences · 10:30",
      "fr": "Amphi Ben Baatouch · Faculté des Sciences · 10 h 30",
      "ar": "مدرّج بن بعطوش · كلية العلوم · 10:30"
    },
    "summary": {
      "en": "Inaugural Science Day seminar honoring Ibn Badis and astronomer El-Mouloud El-Hafidhi El-Azhari, featuring Sheikh Yahia Sari and Dr. Ahmed Grigue Ahcene (CRAAG) with guest Prof. El-Arbi Ibn El-Mouloud El-Hafidhi.",
      "fr": "Séminaire inaugural autour d’Ibn Badis et de l’astronome El-Mouloud El-Hafidhi El-Azhari, avec Cheikh Yahia Sari et le Dr Ahmed Grigue Ahcene (CRAAG).",
      "ar": "ندوة يوم العلم الافتتاحية حول الإمام ابن باديس والفلكي المولود الحافظي الأزهري، بمشاركة الشيخ يحيى صاري والدكتور أحمد قريق أحسن (CRAAG) والأستاذ العربي الحافظي."
    },
    "image": "/activities/2022-04-14-youm-el-ilm-al-ulama-marifa/01.webp"
  },
  {
    "id": "2022-04-13-first-club-volunteer-cleaning-campaign",
    "date": "2022-04-13",
    "season": "2022-2023",
    "type": "community",
    "time": "11:00",
    "title": {
      "en": "First Club Activity — Faculty of Sciences Volunteer Cleaning Campaign",
      "fr": "Première activité du club — Campagne de volontariat et de nettoyage",
      "ar": "أوّل نشاط ميداني للنادي — حملة التنظيف التطوّعية بكلية العلوم"
    },
    "place": {
      "en": "Faculty of Sciences · Algiers 1 (Le Jardin) · 11:00",
      "fr": "Faculté des Sciences · Alger 1 (Le Jardin) · 11 h",
      "ar": "كلية العلوم · جامعة الجزائر 1 (الحديقة) · 11:00"
    },
    "summary": {
      "en": "Quanta’s very first campus activity: a bilingual (Arabic/French) volunteer cleaning initiative inside the Faculty of Sciences ahead of Science Day.",
      "fr": "Toute première activité du club : initiative étudiante de volontariat et de nettoyage à la Faculté des Sciences.",
      "ar": "أولى مبادرات نادي كوانتا الميدانية: حملة تطوّعية لتهيئة وتنظيف فضاء كلية العلوم قبيل احتفالية يوم العلم."
    },
    "image": "/activities/2022-04-13-first-club-volunteer-cleaning-campaign/01.webp"
  }
];
