/**
 * Lightweight Contact Sheet & archive count extract for Home hero rendering,
 * avoiding a synchronous import of the full activity dataset on initial load.
 */
export const ACTIVITIES_TOTAL = 159;

export const FEATURED_SERIES_COUNTS = {
  'quanta-talks': { count: 17, image: '/images/events/quanta-talks.webp' },
  'race-to-space': { count: 4, image: '/images/events/race-to-space.webp' },
  'summer-camp': { count: 4, image: '/images/qssc3.jpg' },
  'quanta-ctf': { count: 3, image: '/images/ctf.jpeg' },
  iftar: { count: 2, image: '/images/iftar.jpeg' },
  'sahra-science': { count: 6, image: '/images/events/sahra-science.webp' },
};

export const HERO_CONTACT_SHEET = [
  {
    "id": "2022-04-16-quanta-founding-science-day",
    "date": "2022-04-16",
    "image": "/activities/2022-04-16-quanta-founding-science-day/01.webp",
    "title": {
      "en": "Founding of Quanta Scientific Club — National Science Day (16 April 2022)",
      "fr": "Fondation du Club Scientifique Quanta — Journée du Savoir (16 avril 2022)",
      "ar": "تأسيس نادي كوانتا العلمي — يوم العلم الوطني (16 أفريل 2022)"
    }
  },
  {
    "id": "2023-04-artificial-intelligence-conference",
    "date": "2023-02-16",
    "image": "/activities/2023-04-artificial-intelligence-conference/01.webp",
    "title": {
      "en": "Artificial Intelligence Conference (Keynote: Dr. Riyadh Baghdadi — NYU AD / MIT)",
      "fr": "Conférence Intelligence Artificielle (Dr Riyadh Baghdadi — NYU AD / MIT)",
      "ar": "ندوة الذكاء الاصطناعي (بتأطير د. رياض بغدادي — NYU Abu Dhabi / MIT)"
    }
  },
  {
    "id": "2023-04-15-pop-sci-darija-1st-ed-finale",
    "date": "2023-04-15",
    "image": "/activities/2023-04-15-pop-sci-darija-1st-ed-finale/01.webp",
    "title": {
      "en": "Pop-Sci Darija (1st Edition) — Grand Finale Ceremony (Kaleem × Curie × Quanta)",
      "fr": "Pop-Sci Darija (1re édition) — Grande Finale (Kaleem × Curie × Quanta)",
      "ar": "الحفل الختامي لمسابقة Pop-Sci Darija (الطبعة الأولى · المعهد العالي للعلوم)"
    }
  },
  {
    "id": "2024-06-inaugural-6-day-quanta-science-summer-ca",
    "date": "2024-06-22",
    "image": "/activities/2024-06-inaugural-6-day-quanta-science-summer-ca/01.webp",
    "title": {
      "en": "Inaugural 6-Day Quanta Science Summer Camp (Photo, Photoshop, Web, Python, First Aid, Microbiology)",
      "fr": "Premier Summer Camp Quanta (6 jours : Design, Web, Python, Microbiologie)",
      "ar": "المخيم العلمي الصيفي الأول (6 أيام: التصوير، التصميم، الويب، بايثون والميكروبيولوجيا)"
    }
  },
  {
    "id": "2025-04-science-day-3rd-anniversary",
    "date": "2025-04-16",
    "image": "/activities/2025-04-science-day-3rd-anniversary/01.webp",
    "title": {
      "en": "National Science Day (16 April) & 3rd Quanta Anniversary Ceremony",
      "fr": "Journée du Savoir (16 avril) & 3e anniversaire du club Quanta",
      "ar": "إحياء يوم العلم الوطني (16 أفريل) والذكرى الثالثة لتأسيس كوانتا"
    }
  },
  {
    "id": "2025-07-quanta-science-summer-camp-2025",
    "date": "2025-07-10",
    "image": "/activities/2025-07-quanta-science-summer-camp-2025/01.webp",
    "title": {
      "en": "Quanta Science Summer Camp 2025 (QSSC 2nd Edition)",
      "fr": "Quanta Science Summer Camp 2025 (QSSC 2e édition)",
      "ar": "المخيم العلمي الصيفي كوانتا 2025 (الطبعة الثانية QSSC)"
    }
  },
  {
    "id": "2025-11-pink-october-blue-november-health-campai",
    "date": "2025-11-18",
    "image": "/activities/2025-11-pink-october-blue-november-health-campai/01.webp",
    "title": {
      "en": "Pink October & Blue November Health Campaign with Physicians",
      "fr": "Campagne Octobre Rose & Novembre Bleu",
      "ar": "اليوم التوعوي الصحي الشامل: أكتوبر الوردي ونوفمبر الأزرق"
    }
  },
  {
    "id": "2025-11-huawei-ict-academy-conferences-cloud-5g-",
    "date": "2025-11-25",
    "image": "/activities/2025-11-huawei-ict-academy-conferences-cloud-5g-/01.webp",
    "title": {
      "en": "Huawei ICT Academy Conferences: Cloud, 5G & AI Certifications",
      "fr": "Conférences Huawei ICT Academy : Cloud, 5G & IA",
      "ar": "مؤتمرات أكاديمية هواوي Huawei ICT Academy للشهادات الدولية"
    }
  },
  {
    "id": "hackathon",
    "date": "2026-02-12",
    "image": "/images/ctf.jpeg",
    "title": {
      "en": "Quanta CTF Competition — 24-Hour Advanced Cybersecurity Marathon",
      "fr": "Quanta CTF — Compétition Cybersécurité 24 h non-stop",
      "ar": "المنافسة التقنية الكبرى للأمن السيبراني Quanta CTF (24 ساعة)"
    }
  },
  {
    "id": "RTS",
    "date": "2026-04-20",
    "image": "/images/RTS4.jpeg",
    "title": {
      "en": "Race To Space 4 (Days 1–2): 150+ Participants, CRAAG & ARA Telescopes",
      "fr": "Race To Space 4 : 2 jours d’astrophysique (150+ participants)",
      "ar": "تظاهرة سباق نحو الفضاء 4 — الحدث الفلكي الأبرز بشراكة CRAAG وARA"
    }
  },
  {
    "id": "QSSC3",
    "date": "2026-07-06",
    "image": "/images/qssc3.jpg",
    "title": {
      "en": "Quanta Summer Camp 3 — Robotics, Environmental IoT & 3D Fabrication Labs",
      "fr": "Summer Camp 3 — Robotique embarquée, IoT & impression 3D",
      "ar": "المخيم الصيفي 3 — مسارات الروبوتيك المضمنة وIoT والتصنيع ثلاثي الأبعاد"
    }
  },
  {
    "id": "CRAAG",
    "date": "2026-08-12",
    "image": "/images/sidifredj.jpg",
    "title": {
      "en": "Partial Solar Eclipse Public Observation with CRAAG Observatory",
      "fr": "Observation publique de l’éclipse solaire avec le CRAAG",
      "ar": "رصد الكسوف الشمسي الجزئي بسيدي فرج بالشراكة مع CRAAG"
    }
  }
];
