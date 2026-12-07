/**
 * QSCIENCE — the club's student science magazine.
 * Source: the printed Issue 01 (December 2026, 88 pp.). To add an issue, put it FIRST in the list,
 * its images in public/magazine/issue-XX/ and its PDF preview in public/downloads/.
 */
/**
 * Master visibility switch for Qscience magazine.
 * Keep `false` to keep the full magazine sealed and display the Coming Soon cover mockup.
 * Flip to `true` when ready to open the full 88-page showcase, spreads, and PDF to visitors.
 */
export const MAGAZINE_PUBLISHED = true;
export const QSCIENCE_ISSUE02_FORM_URL = 'https://forms.gle/9RnSqy5CPWJxraQ77';

export const MAGAZINE_ISSUES = [
  {
    id: 'issue-01',
    number: '01',
    date: { en: 'December 2026', fr: 'Décembre 2026', ar: 'ديسمبر 2026' },
    theme: { en: 'The Sky Above Us', fr: 'Le ciel au-dessus de nous', ar: 'السماء فوقنا' },
    headline: { en: 'Light cannot escape: how is a black hole born from a dying star?', fr: 'La lumière ne peut s’échapper : comment naît un trou noir de la mort d’une étoile ?', ar: 'الضوء لا يستطيع الهروب: كيف يولد ثقب أسود من موت نجم؟' },
    about: {
      en: 'Qscience is a student science magazine published by the Quanta Scientific Club at the Faculty of Sciences, University of Algiers 1 Benyoucef Benkhedda. It is written by students from different fields, reviewed by a scientific and a linguistic team, and features interviews with Algerian researchers. Its aim: make science accessible in clear Arabic, with reliable information, and give every student a first place to publish.',
      fr: 'Qscience est un magazine scientifique étudiant publié par le Club scientifique Quanta à la Faculté des Sciences, Université d’Alger 1. Il est écrit par des étudiants de différentes filières, relu par une équipe scientifique et linguistique, et donne la parole à des chercheurs algériens. Son but : rendre la science accessible dans un arabe clair, avec une information fiable, et offrir à chaque étudiant un premier lieu de publication.',
      ar: 'Qscience (العلمية كوانتا) مجلة علمية طلابية يصدرها نادي كوانتا العلمي بكلية العلوم، جامعة الجزائر 1. يكتبها طلبة من تخصصات مختلفة، وتراجعها لجنة علمية ولغوية، وتستضيف باحثين جزائريين. هدفها تبسيط العلم بلغة عربية واضحة ومعلومة موثوقة، ومنح كلّ طالب أوّل مكان للنشر.',
    },
    editorial: {
      en: 'On 16 April 2022, Science Day, a handful of students from the Faculty of Sciences of the University of Algiers 1 gathered around a simple idea: students deserve a place to learn beyond the lecture hall, to try, to fail and to build. This magazine is one of the fruits of that ambition. The road was not easy: long interruptions, changing teams, postponed deadlines. But the idea never died. Today we present Issue One in 88 pages: a four-part dossier on the sky above us, student articles across physics, mathematics, chemistry, biology, computer science and architecture, two interviews with Algerian researchers, and four projects born inside the club. Its doors are open, and the next issue will be written by those who dare to contribute.',
      fr: 'Le 16 avril 2022, Journée de la science, une poignée d’étudiants de la Faculté des Sciences de l’Université d’Alger 1 s’est réunie autour d’une idée simple : les étudiants méritent un lieu pour apprendre au-delà de l’amphi, essayer, échouer et construire. Ce magazine est l’un des fruits de cette ambition. La route n’a pas été facile : longues interruptions, équipes qui changent, délais repoussés. Mais l’idée n’est jamais morte. Voici le numéro 01 en 88 pages : un dossier sur le ciel au-dessus de nous, des articles d’étudiants en physique, mathématiques, chimie, biologie, informatique et architecture, deux entretiens avec des chercheurs algériens et quatre projets nés au club. Ses portes sont ouvertes, et le prochain numéro sera écrit par ceux qui oseront contribuer.',
      ar: 'في السادس عشر من أفريل 2022، يوم العلم، اجتمعت ثلّة من طلبة كلية العلوم بجامعة الجزائر 1 حول فكرة بسيطة: أن يكون للطالب فضاء يتعلّم فيه خارج المدرّج، يجرّب ويخطئ ويصنع. هذه المجلة إحدى ثمار ذلك الطموح. لم يكن الطريق سهلاً: انقطاعات طويلة وفرق تتغيّر ومواعيد تتأجّل، لكنّ الفكرة لم تمت. نقدّم اليوم العدد الأول في 88 صفحة: ملفاً عن السماء فوقنا، ومقالات كتبها طلبة في الفيزياء والرياضيات والكيمياء والبيولوجيا والإعلام الآلي والعمارة، وحوارين مع باحثين جزائريين، وأربعة مشاريع وُلدت في النادي. أبوابها مفتوحة، والعدد القادم سيكتبه من يجرؤ على المساهمة.',
    },
    editorialBy: 'Ayoub Sarri',
    coverImage: '/magazine/issue-01/cover-v2.webp',
    backCoverImage: '/magazine/issue-01/back-cover-v2.webp',
    pdfUrl: '/downloads/Qscience_01_Preview.pdf',
    metrics: [
      { val: '88', key: 'pages' },
      { val: '7', key: 'disciplines' },
      { val: '2', key: 'interviews' },
      { val: '17', key: 'writers' },
    ],
    previewSpreads: [
      ['02-03', 'Editorial: A Seed of Good & Contents', 'Éditorial : Une graine de bien & Sommaire', 'كلمة العدد: بذرة خير وفهرس العدد'],
      ['04-05', 'The Club: who we are, in numbers', 'Le club : qui nous sommes, en chiffres', 'النادي: من نحن، كوانتا في أرقام'],
      ['08-09', 'Dossier: The Sky Above Us, Quanta Lens', 'Dossier : Le ciel au-dessus de nous, Quanta Lens', 'ملف العدد: السماء فوقنا، عدسة كوانتا'],
      ['10-11', 'Light Cannot Escape: stellar black holes', 'La lumière ne peut s’échapper : les trous noirs stellaires', 'الضوء لا يستطيع الهروب: الثقوب السوداء النجمية'],
      ['14-15', 'Interview with Dr. Yacine Rahmani (CRAAG)', 'Entretien avec le Dr Yacine Rahmani (CRAAG)', 'حوار مع د. ياسين رحماني (CRAAG)'],
      ['32-33', 'When Particles Dance to Physics', 'Quand les particules dansent sur la physique', 'عندما ترقص الجسيمات على أنغام الفيزياء'],
      ['44-45', 'Architecture: Where Science Meets Art', 'Architecture : là où la science rencontre l’art', 'العمارة: عندما يلتقي العلم بالفن'],
      ['52-53', 'Knot Theory Saves DNA', 'La théorie des nœuds sauve l’ADN', 'نظرية العقد تنقذ الحمض النووي'],
      ['70-71', 'Interview with Dr. Sara Medani', 'Entretien avec la Dr Sara Medani', 'حوار مع د. سارة مداني'],
      ['74-75', 'Quanta Lab: NABTA, FC Map & QUANTERS', 'Quanta Lab : NABTA, FC Map & QUANTERS', 'مختبر كوانتا: نبتة وFC Map وكوانترز'],
      ['76-77', 'Girls Branch: Rouba en-Noufous', 'Pôle féminin : Rouba en-Noufous', 'رُبى النفوس: حيث يلتقي العلم بالذوق والإيمان'],
      ['80-81', 'The Curious Corner: Did you know?', 'Le coin des curieux : Le saviez-vous ?', 'ركن الفضوليين: هل تعلم؟'],
    ].map(([pp, en, fr, ar]) => ({
      src: `/magazine/issue-01/v2-p${pp}.webp`,
      label: { en: `pp. ${pp.replace('-', '–')}, ${en}`, fr: `pp. ${pp.replace('-', '–')}, ${fr}`, ar: `ص ${pp.replace('-', '–')}، ${ar}` },
    })),
    sections: [
      { id: 'edito', label: { en: 'Editorial', fr: 'Éditorial', ar: 'كلمة العدد' } },
      { id: 'club', label: { en: 'The Club', fr: 'Le club', ar: 'النادي' } },
      { id: 'dossier', label: { en: 'Dossier: The Sky Above Us', fr: 'Dossier : Le ciel au-dessus de nous', ar: 'ملف العدد: السماء فوقنا' } },
      { id: 'cs', label: { en: 'Computer Science', fr: 'Informatique', ar: 'الإعلام الآلي' } },
      { id: 'phys', label: { en: 'Physics', fr: 'Physique', ar: 'الفيزياء' } },
      { id: 'applied', label: { en: 'Applied Sciences', fr: 'Sciences appliquées', ar: 'العلوم التطبيقية' } },
      { id: 'math', label: { en: 'Mathematics', fr: 'Mathématiques', ar: 'الرياضيات' } },
      { id: 'bio', label: { en: 'Biology & Health', fr: 'Biologie & santé', ar: 'البيولوجيا والصحة' } },
      { id: 'iv', label: { en: 'Interview', fr: 'Entretien', ar: 'حوار' } },
      { id: 'lab', label: { en: 'Quanta Lab', fr: 'Quanta Lab', ar: 'مختبر كوانتا' } },
      { id: 'ruba', label: { en: 'Rouba en-Noufous', fr: 'Rouba en-Noufous', ar: 'رُبى النفوس' } },
      { id: 'corner', label: { en: 'The Curious Corner', fr: 'Le coin des curieux', ar: 'ركن الفضوليين' } },
      { id: 'turn', label: { en: 'Your Turn', fr: 'À vous', ar: 'دورك' } },
    ],
    articles: [
      ['03', 'edito', 'Ayoub Sarri', 'A Seed of Good', 'Une graine de bien', 'بذرة خير'],
      ['04', 'club', 'Quanta', 'Who we are; milestones and goals', 'Qui nous sommes ; étapes et objectifs', 'من نحن؛ محطاتنا وأهدافنا'],
      ['08', 'dossier', 'Quanta Lens', 'Quanta Lens: the partial solar eclipse of 12 August 2026', 'Quanta Lens : l’éclipse partielle du 12 août 2026', 'عدسة كوانتا: الكسوف الجزئي في 12 أوت 2026'],
      ['10', 'dossier', 'Adel Manseur', 'Light Cannot Escape: stellar black holes', 'La lumière ne peut s’échapper : les trous noirs stellaires', 'الضوء لا يستطيع الهروب: الثقوب السوداء النجمية'],
      ['14', 'dossier', 'Ahmed Farah Abrar', 'Eclipses: interview with Dr. Yacine Rahmani (CRAAG)', 'Les éclipses : entretien avec le Dr Yacine Rahmani (CRAAG)', 'الكسوف: حوار مع د. ياسين رحماني (CRAAG)'],
      ['18', 'dossier', 'Fadwa Benchabane', 'Space Botany: foundations and applications', 'Botanique spatiale : bases et applications', 'علم النبات الفضائي: الأسس والتطبيقات'],
      ['22', 'dossier', 'Safa Benouaret', 'Poetry and the Inspiring Sky: Arab stars and astrophysics', 'La poésie et le ciel inspirant : étoiles arabes et astrophysique', 'الشعر والسماء الملهمة: النجوم العربية والفيزياء الفلكية'],
      ['26', 'cs', 'Wassim Chergui', 'A Beginner’s Journey, from computer science to AI', 'Le parcours d’un débutant, de l’informatique à l’IA', 'رحلة المبتدئين إلى الذكاء الاصطناعي'],
      ['28', 'cs', 'Ahmed Farah Abrar', 'How Does a Car See the Road? Object detection', 'Comment une voiture voit-elle la route ? La détection d’objets', 'كيف ترى السيارة الطريق؟ كشف الأجسام'],
      ['30', 'cs', 'Abderrahmane Ilyes Madani', 'Hacking Minds Before Computers', 'Pirater les esprits avant les ordinateurs', 'اختراق العقول قبل الحواسيب'],
      ['32', 'phys', 'Lalla Gargouz', 'When Particles Dance to Physics: quantum mechanics', 'Quand les particules dansent : la mécanique quantique', 'عندما ترقص الجسيمات: ميكانيكا الكم'],
      ['36', 'phys', 'Ayoub Sarri', 'The Smart Nano-Lab: AI and nanomaterials', 'Le nano-labo intelligent : IA et nanomatériaux', 'المختبر النانوي الذكي: الذكاء الاصطناعي والمواد النانوية'],
      ['39', 'phys', 'Quanta', 'From History: Ibn al-Haytham, who explained light', 'Histoire : Ibn al-Haytham, qui expliqua la lumière', 'من التاريخ: ابن الهيثم، الرجل الذي فسّر الضوء'],
      ['40', 'applied', 'Mohamed Bouamama', 'The Ion Race Inside Your Phone: lithium-ion chemistry', 'La course des ions dans votre téléphone : la chimie lithium-ion', 'سباق الأيونات داخل هاتفك: كيمياء الليثيوم أيون'],
      ['43', 'applied', 'Quanta', 'From History: Alessandro Volta and the birth of the battery (1800)', 'Histoire : Alessandro Volta et la naissance de la pile (1800)', 'من التاريخ: أليساندرو فولتا وميلاد البطارية (1800)'],
      ['44', 'applied', 'Sabrina Sayad', 'Architecture: Where Science Meets Art', 'Architecture : là où la science rencontre l’art', 'العمارة: عندما يلتقي العلم بالفن'],
      ['48', 'applied', 'Lina Cheikh Belhadj', 'When the Building Breathes: climate and Mzab architecture', 'Quand le bâtiment respire : climat et architecture du Mzab', 'حين يتنفّس المبنى: المناخ وعمارة وادي مزاب'],
      ['52', 'math', 'Amel Mecellem', 'Knot Theory Saves DNA: topology and topoisomerases', 'La théorie des nœuds sauve l’ADN : topologie et topoisomérases', 'نظرية العقد تنقذ الحمض النووي: الطوبولوجيا والإنزيمات'],
      ['56', 'bio', 'Mohamed Djaidi', 'Fuel from Algae: living energy', 'Carburant d’algues : l’énergie vivante', 'وقود من الطحالب: طاقة حيّة'],
      ['58', 'bio', 'Chaima Nadil, Nesrine Maachouk', 'Zombie Cells', 'Les cellules zombies', 'خلايا الزومبي'],
      ['62', 'bio', 'Khalil Hamidani', 'On Two Wheels Toward Better Health', 'Sur deux roues vers une meilleure santé', 'على عجلتين نحو صحة أفضل'],
      ['66', 'bio', 'Ayoub Sarri', 'Nanomedicine: targeted drug delivery', 'Nanomédecine : la délivrance ciblée des médicaments', 'النانو في الطب: توصيل الدواء بدقة'],
      ['69', 'bio', 'Quanta', 'Interlude: when scientists dream (Mendeleev, Kekulé, Loewi)', 'Interlude : quand les savants rêvent (Mendeleïev, Kekulé, Loewi)', 'استراحة: حين يحلم العلماء (مندلييف، كيكولي، لوي)'],
      ['70', 'iv', 'Hana Samira Kara Dendjar, Anfal Mokhtari', 'Hidden chemicals that disrupt our hormones (Dr. Sara Medani)', 'Ces substances cachées qui perturbent nos hormones (Dr Sara Medani)', 'موادّ خفيّة تُربك هرموناتنا (د. سارة مداني)'],
      ['73', 'lab', 'Quanta', 'Four student projects born inside the club: SANAD, NABTA, FC Map, QUANTERS', 'Quatre projets nés au club : SANAD, NABTA, FC Map, QUANTERS', 'أربعة مشاريع وُلدت في النادي: سند، نبتة، FC Map، كوانترز'],
      ['76', 'ruba', 'Bessma Sarri', 'Rouba en-Noufous: where science meets taste and faith', 'Rouba en-Noufous : science, goût et foi', 'رُبى النفوس: حيث يلتقي العلم بالذوق والإيمان'],
      ['79', 'corner', 'Quanta', 'On the Quanta shelf: science books and films', 'Sur l’étagère Quanta : livres et films', 'على رفّ كوانتا: كتب وأفلام علمية'],
      ['80', 'corner', 'Quanta', 'Did you know?; Play with Quanto', 'Le saviez-vous ? ; Joue avec Quanto', 'هل تعلم؟؛ العب مع كوانتو'],
      ['84', 'turn', 'Quanta', 'Write for Issue 02; credits & solutions; editorial team', 'Écrire pour le numéro 02 ; crédits & solutions ; équipe éditoriale', 'اكتب في العدد 02؛ اعتمادات وحلول؛ فريق المجلّة'],
    ].map(([page, section, author, en, fr, ar]) => ({ page, section, author, title: { en, fr, ar } })),
    interviews: [
      {
        id: 'rahmani',
        page: '14',
        guest: 'Dr. Yacine Rahmani',
        affiliation: { en: 'Researcher, Research Centre in Astronomy, Astrophysics and Geophysics (CRAAG)', fr: 'Chercheur, Centre de recherche en astronomie, astrophysique et géophysique (CRAAG)', ar: 'باحث، مركز البحث في علم الفلك والفيزياء الفلكية والجيوفيزياء (CRAAG)' },
        topic: { en: 'Everything you want to know about eclipses, from the fear of the ancients to the physicists’ lab.', fr: 'Tout ce que vous voulez savoir sur les éclipses, de la peur des anciens au labo des physiciens.', ar: 'من خوف القدماء إلى مختبر الفيزيائيين: كلّ ما تريد معرفته عن الكسوف.' },
        interviewer: 'Ahmed Farah Abrar',
      },
      {
        id: 'medani',
        page: '70',
        guest: 'Dr. Sara Medani',
        affiliation: { en: 'Assistant professor, University of Algiers 1', fr: 'Maîtresse assistante, Université d’Alger 1', ar: 'أستاذة مساعدة، جامعة الجزائر 1' },
        topic: { en: 'Hidden substances in our daily lives that confuse our hormones.', fr: 'Des substances cachées de notre quotidien qui dérèglent nos hormones.', ar: 'موادّ خفيّة في حياتنا اليومية تُربك هرموناتنا.' },
        interviewer: 'Hana Samira Kara Dendjar, Anfal Mokhtari',
      },
    ],
    editorialBoard: [
      { role: { en: 'Editors in chief', fr: 'Rédacteurs en chef', ar: 'رئيسا التحرير' }, name: 'Abderrahmane Ilyes Madani, Ahmed Farah Abrar' },
      { role: { en: 'General supervision and publication director', fr: 'Supervision et directeur de publication', ar: 'الإشراف العام ومدير النشر' }, name: 'Ayoub Sarri' },
      { role: { en: 'Design and graphics', fr: 'Design et graphisme', ar: 'التصميم والأعمال الفنية' }, name: 'Abderrahmane Ilyes Madani, Mohamed Bouamama' },
      { role: { en: 'Scientific review', fr: 'Relecture scientifique', ar: 'المراجعة العلمية' }, name: 'Kaouther Benkacir' },
      { role: { en: 'Proofreading', fr: 'Correction', ar: 'التدقيق اللغوي' }, name: 'Wissal Kermout' },
      { role: { en: 'Linguistic review', fr: 'Relecture linguistique', ar: 'المراجعة اللغوية' }, name: 'Bessma Sarri' },
      { role: { en: 'Interviews', fr: 'Entretiens', ar: 'الحوارات' }, name: 'Ahmed Farah Abrar, Hana Samira Kara Dendjar, Anfal Mokhtari' },
      { role: { en: 'Writers', fr: 'Rédaction', ar: 'التحرير' }, name: 'Wassim Chergui, Ahmed Farah Abrar, Abderrahmane Ilyes Madani, Adel Manseur, Ayoub Sarri, Mohamed Djaidi, Chaima Nadil, Nesrine Maachouk, Fadwa Benchabane, Lalla Gargouz, Safa Benouaret, Khalil Hamidani, Amel Mecellem, Mohamed Bouamama, Sabrina Sayad, Lina Cheikh Belhadj, Bessma Sarri' },
    ],
    thanks: {
      en: 'Special thanks to Ahmed Grigahcene (CRAAG), whose idea started this magazine, Dr. Yacine Rahmani (CRAAG) and Dr. Sara Medani (University of Algiers 1) for their time and trust.',
      fr: 'Merci à Ahmed Grigahcene (CRAAG), dont l’idée a lancé ce magazine, au Dr Yacine Rahmani (CRAAG) et à la Dr Sara Medani (Université d’Alger 1) pour leur temps et leur confiance.',
      ar: 'شكر خاص لأحمد قريق أحسن (CRAAG) صاحب فكرة المجلّة، ود. ياسين رحماني (CRAAG) ود. سارة مداني (جامعة الجزائر 1) على وقتهم وثقتهم.',
    },
  },
];
