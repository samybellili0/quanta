/**
 * QUANTA LAB — projects built by club members.
 * Sources: Qscience 01 (pp. 08–10), the SANAD / NABTA / QUANTERS magazine dossiers,
 * and the FC Map repository (README + bundled data).
 *
 * To add a project: copy one object, give it a unique slug, put images in public/projects/<slug>/.
 * Every text field takes { en, fr, ar }.
 */
export const PROJECTS = [
  {
    slug: 'sanad',
    name: 'SANAD',
    nameAr: 'سند',
    year: '2026',
    accent: '#F2994A',
    logo: '/projects/sanad/logo.webp',
    cover: '/projects/sanad/cover-banner.webp',
    liveUrl: 'https://sanad-dz.live',
    liveLabel: 'sanad-dz.live',
    kicker: { en: 'Wildfire relief map', fr: 'Carte d’aide face aux incendies', ar: 'خريطة إغاثة أثناء الحرائق' },
    status: { en: 'Live, used during the August 2026 fires', fr: 'En ligne, utilisée pendant les incendies d’août 2026', ar: 'منصة حيّة استُعملت خلال حرائق أوت 2026' },
    tagline: {
      en: 'When information becomes relief: one map for shelters, donation points and needs, checked by volunteers and linked to NASA satellite fire data.',
      fr: 'Quand l’information devient secours : une seule carte des abris, points de collecte et besoins, vérifiée par des bénévoles et reliée aux données satellite de la NASA.',
      ar: 'حين تتحوّل المعلومة إلى إغاثة: خريطة واحدة لمراكز الإيواء ونقاط جمع التبرعات والاحتياجات، يحدّثها متطوعون موثوقون ومربوطة ببيانات الأقمار الصناعية لنظام NASA FIRMS.',
    },
    goal: {
      en: 'In August 2026, forest fires broke out in Jijel and spread to Bejaia, Skikda and Mila. Algerians mobilised and convoys poured in from every wilaya, but one problem nobody expected appeared: aid piled up in cities that were easy to reach while isolated villages waited without coordination. SANAD was built to fix that: put every verified shelter, collection point, need and access route on one map, so help goes where it is actually needed.',
      fr: 'En août 2026, des incendies de forêt se sont déclarés à Jijel puis étendus à Béjaïa, Skikda et Mila. Les Algériens se sont mobilisés et les convois ont afflué de toutes les wilayas, mais un problème inattendu est apparu : l’aide s’accumulait dans les villes faciles d’accès pendant que des villages isolés attendaient sans coordination. SANAD a été construit pour corriger cela : réunir sur une seule carte les abris, points de collecte, besoins et accès vérifiés, pour que l’aide aille là où elle est vraiment nécessaire.',
      ar: 'في أوت 2026 اشتعلت غابات جيجل، ثم امتدّت النيران إلى بجاية وسكيكدة وميلة. هبّ الجزائريون كعادتهم وتدفّقت القوافل من كلّ الولايات، لكنّ الهبّة كشفت مشكلة لم يتوقّعها أحد: المساعدات تتكدّس في المدن التي يسهل الوصول إليها، بينما تنتظر القرى المعزولة ما يكفيها، والأدوية تُرسل دون تنسيق. وُلدت «سند» لحلّ هذه المشكلة: خريطة واحدة تجمع مراكز الإيواء والجمعيات والاحتياجات ومحاور الوصول الموثّقة، حتى تصل المساعدة إلى من يحتاجها فعلاً.',
    },
    quote: {
      en: '“The problem is not a lack of help, but the absence of correct information and a clear direction.”',
      fr: '« Le problème n’est pas le manque d’aide, mais l’absence d’information juste et d’une direction claire. »',
      ar: '«المشكلة ليست في قلّة المساعدات، بل في غياب المعلومة الصحيحة والوجهة الواضحة.»',
    },
    quoteBy: { en: 'Ayoub Sarri, lead developer', fr: 'Ayoub Sarri, développeur principal', ar: 'أيوب صاري، المطوّر الرئيسي' },
    numbers: [
      { value: '151', label: { en: 'points on the map', fr: 'points sur la carte', ar: 'نقطة على الخريطة' } },
      { value: '4', label: { en: 'wilayas: Jijel, Bejaia, Skikda, Mila', fr: 'wilayas : Jijel, Béjaïa, Skikda, Mila', ar: 'ولايات: جيجل، بجاية، سكيكدة، ميلة' } },
      { value: '32', label: { en: 'verified shelters', fr: 'abris vérifiés', ar: 'مركز إيواء معتمد' } },
      { value: '35', label: { en: 'donation and collection points', fr: 'points de collecte', ar: 'نقطة جمع تبرعات' } },
    ],
    features: [
      {
        title: { en: 'Satellite fire detection', fr: 'Détection satellite des feux', ar: 'الرصد الحراري الفضائي' },
        text: {
          en: 'Hotspots from NASA FIRMS (VIIRS at 375 m and MODIS at 1 km) are drawn on the map with wind direction, to see where smoke and fire are moving.',
          fr: 'Les foyers détectés par NASA FIRMS (VIIRS à 375 m, MODIS à 1 km) s’affichent sur la carte avec la direction du vent, pour voir où avancent fumée et feu.',
          ar: 'تُعرض البؤر الحرارية المرصودة من NASA FIRMS (مستشعر VIIRS بدقة 375 متراً وMODIS بدقة 1 كلم) على الخريطة مع اتجاه الرياح لتقدير مسار الدخان والنيران.',
        },
      },
      {
        title: { en: 'Sentinel-2 views', fr: 'Vues Sentinel-2', ar: 'صور Sentinel-2' },
        text: {
          en: 'Four Copernicus Sentinel-2 modes: SWIR to see through smoke, burn ratio (NBR) to estimate damage, vegetation index (NDVI) and true colour.',
          fr: 'Quatre modes Copernicus Sentinel-2 : SWIR pour voir à travers la fumée, ratio de brûlure (NBR) pour estimer les dégâts, indice de végétation (NDVI) et couleurs réelles.',
          ar: 'أربعة أوضاع من Copernicus Sentinel-2: الأشعة تحت الحمراء القصيرة لاختراق الدخان، مؤشر الحرق NBR لتقدير الضرر، مؤشر الغطاء النباتي NDVI، والألوان الطبيعية.',
        },
      },
      {
        title: { en: 'Human-verified directory', fr: 'Annuaire vérifié par des humains', ar: 'دليل يتحقق منه البشر' },
        text: {
          en: 'Volunteers called and visited each centre before publishing its number: youth houses (ODEJ), training centres and schools, with phone and GPS.',
          fr: 'Des bénévoles ont appelé et visité chaque centre avant de publier son numéro : maisons de jeunes (ODEJ), centres de formation et écoles, avec téléphone et GPS.',
          ar: 'تحقّق المتطوعون هاتفياً وميدانياً من كلّ مركز قبل نشر رقمه: دور الشباب ومراكز التكوين المهني والمدارس، مع رقم الهاتف وإحداثيات GPS.',
        },
      },
      {
        title: { en: 'Works without network', fr: 'Fonctionne hors réseau', ar: 'يعمل دون شبكة' },
        text: {
          en: 'An offline-first web app: the centre directory and emergency numbers (14, 1021, 1055, 1070) open even in mountain areas with no coverage.',
          fr: 'Une application web pensée hors connexion : l’annuaire et les numéros d’urgence (14, 1021, 1055, 1070) s’ouvrent même en montagne sans couverture.',
          ar: 'تطبيق ويب يعمل دون اتصال: يفتح دليل المراكز وأرقام النجدة (14، 1021، 1055، 1070) حتى في المناطق الجبلية دون تغطية.',
        },
      },
      {
        title: { en: 'SANAD Education', fr: 'SANAD Éducation', ar: 'سند للتعليم' },
        text: {
          en: 'After the fires, the platform turned to recovery: volunteer teachers matched with middle-school pupils in affected areas, 10 learning materials and 8 free revision courses for BEM 2026.',
          fr: 'Après les incendies, la plateforme s’est tournée vers la reprise : des enseignants bénévoles mis en relation avec des collégiens des zones touchées, 10 supports et 8 cours de révision gratuits pour le BEM 2026.',
          ar: 'بعد انطفاء النيران تحوّلت المنصة إلى التعافي: ربط أساتذة متطوعين بتلاميذ المتوسط في المناطق المتضررة، مع 10 مواد تعليمية و8 مساقات مراجعة مجانية لمترشحي BEM 2026.',
        },
      },
      {
        title: { en: 'In the press', fr: 'Dans la presse', ar: 'في الإعلام' },
        text: {
          en: 'Covered by national newspapers and radio during and after the crisis; the SANAD team was invited on air to present the platform.',
          fr: 'Relayé par la presse et la radio nationales pendant et après la crise ; l’équipe SANAD a été invitée à l’antenne pour présenter la plateforme.',
          ar: 'تناولتها عناوين صحفية وإذاعية وطنية خلال الأزمة وبعدها، واستُضيف فريق سند على الإذاعة للتعريف بالمنصة.',
        },
      },
    ],
    team: [
      { name: 'Ayoub Sarri', role: { en: 'Lead developer, platform design', fr: 'Développeur principal, conception', ar: 'المطوّر الرئيسي وتصميم المنصة' } },
      { name: 'Bessma Sarri', role: { en: 'Software engineer, first version', fr: 'Ingénieure logiciel, première version', ar: 'مهندسة برمجيات، النسخة الأولى' } },
      { name: 'Ahmed Farah Abrar', role: { en: 'Field coordination and communication', fr: 'Coordination terrain et communication', ar: 'التنسيق الميداني والتواصل' } },
      { name: 'Fadwa Benchabane', role: { en: 'Coordination and communication', fr: 'Coordination et communication', ar: 'التنسيق والتواصل' } },
      { name: 'Quanta volunteers', role: { en: 'Field verification network', fr: 'Réseau de vérification terrain', ar: 'شبكة التحقق الميداني' } },
    ],
    stack: ['Progressive Web App', 'Service Worker (offline)', 'NASA FIRMS', 'Copernicus Sentinel-2', 'GeoJSON', 'Leaflet'],
    gallery: [
      { src: '/projects/sanad/satellite-jijel.webp', kind: 'wide', alt: { en: 'Satellite map of Jijel with NASA FIRMS hotspots and shelters', fr: 'Carte satellite de Jijel avec foyers NASA FIRMS et abris', ar: 'خريطة جيجل الفضائية مع البؤر الحرارية ومراكز الإيواء' } },
      { src: '/projects/sanad/home-desktop.webp', kind: 'wide', alt: { en: 'SANAD home page on desktop', fr: 'Accueil SANAD sur ordinateur', ar: 'الصفحة الرئيسية لسند على الحاسوب' } },
      { src: '/projects/sanad/home-mobile.webp', kind: 'phone', alt: { en: 'SANAD on a phone', fr: 'SANAD sur téléphone', ar: 'سند على الهاتف' } },
      { src: '/projects/sanad/shelters.webp', kind: 'wide', alt: { en: 'Verified shelters directory', fr: 'Annuaire des abris vérifiés', ar: 'دليل مراكز الإيواء المعتمدة' } },
      { src: '/projects/sanad/education.webp', kind: 'wide', alt: { en: 'SANAD Education portal for BEM 2026', fr: 'Portail SANAD Éducation pour le BEM 2026', ar: 'بوابة سند للتعليم لمترشحي BEM 2026' } },
    ],
  },

  {
    slug: 'nabta',
    name: 'NABTA',
    nameAr: 'نبتة',
    year: '2026',
    accent: '#2DB055',
    logo: '/projects/nabta/logo.webp',
    cover: '/projects/nabta/cover-banner.webp',
    liveUrl: 'https://nabta-979b2.web.app',
    liveLabel: 'nabta-979b2.web.app',
    kicker: { en: 'Keeping young trees alive', fr: 'Garder les jeunes arbres en vie', ar: 'إبقاء الأشجار الفتية حيّة' },
    status: { en: 'Beta, field trial in preparation', fr: 'Bêta, essai terrain en préparation', ar: 'نسخة تجريبية، والتجربة الميدانية قيد التحضير' },
    tagline: {
      en: 'A tree does not need a photo, it needs a bucket of water. NABTA turns every tree into a family: a citizen adopts it, waters it on the way, and the app follows it for three years.',
      fr: 'Un arbre n’a pas besoin d’une photo, il a besoin d’un seau d’eau. NABTA fait de chaque arbre une famille : un citoyen l’adopte, l’arrose sur son trajet, et l’application le suit pendant trois ans.',
      ar: 'الشجرة لا تحتاج صورة، تحتاج دلو ماء. «نبتة» تجعل لكلّ شجرة عائلة: يتبنّاها مواطن على طريقه اليومي ويسقيها، ويتابعها التطبيق ثلاث سنوات.',
    },
    goal: {
      en: 'Everyone knows the scene: a big planting campaign, thousands of seedlings, cameras and green promises. Then the event ends and summer arrives, and the seedlings dry out one after another, not because planting was wrong but because nobody looked after them. In our semi-arid climate, planting is the easy part; the real test is the first three years. NABTA exists to get young trees through those three summers.',
      fr: 'Tout le monde connaît la scène : une grande campagne de plantation, des milliers de plants, des caméras et des promesses vertes. Puis l’événement se termine, l’été arrive et les plants sèchent un à un, non parce que la plantation était ratée, mais parce que personne ne s’en est occupé. Sous notre climat semi-aride, planter est la partie facile ; le vrai test, ce sont les trois premières années. NABTA existe pour faire passer ces trois étés aux jeunes arbres.',
      ar: 'نعرف المشهد جيداً: حملة تشجير ضخمة، آلاف الشتلات، كاميرات ووعود خضراء. ثم ينتهي اليوم ويُطوى الحدث، ولا يعود أحد. يأتي أوّل صيف فتذبل الشتلات واحدة تلو الأخرى، لا لأنّ الغرس كان خطأ، بل لأنّ أحداً لم يتكفّل بها بعده. في مناخنا المتوسطي شبه الجاف، الغرس هو الجزء السهل؛ الامتحان الحقيقي هو السنوات الثلاث الأولى. من هنا وُلدت «نبتة».',
    },
    quote: {
      en: 'A study following Aleppo pine for twenty years found only 57.5% of seedlings still alive, even in the best conditions.',
      fr: 'Une étude qui a suivi le pin d’Alep pendant vingt ans n’a trouvé que 57,5 % des plants encore vivants, même dans les meilleures conditions.',
      ar: 'حتى في أفضل الظروف، تُظهر دراسة تابعت الصنوبر الحلبي عشرين عاماً أنّ نحو 57.5% فقط من الشتلات بقيت حيّة.',
    },
    quoteBy: { en: 'Qscience 01, p. 09', fr: 'Qscience 01, p. 09', ar: 'Qscience 01، ص 09' },
    numbers: [
      { value: '1,095', label: { en: 'days of follow-up per tree', fr: 'jours de suivi par arbre', ar: 'يوماً مدة مرافقة كل شجرة' } },
      { value: '72 h', label: { en: 'sirocco heat alert', fr: 'alerte sirocco', ar: 'مهلة السقي عند موجات الحرّ' } },
      { value: '48', label: { en: 'plant species in the encyclopedia', fr: 'espèces dans l’encyclopédie', ar: 'نوعاً نباتياً في موسوعة التطبيق' } },
      { value: '1,541', label: { en: 'communes in an offline database', fr: 'communes en base hors ligne', ar: 'بلدية في قاعدة تعمل دون اتصال' } },
    ],
    features: [
      {
        title: { en: 'Adopt a tree for a year', fr: 'Adopter un arbre pour un an', ar: 'تبنَّ شجرة لسنة' },
        text: {
          en: 'A citizen adopts a mapped tree on their daily route, or registers one they planted, and signs a renewable 12-month care charter within a 36-month horizon.',
          fr: 'Un citoyen adopte un arbre cartographié sur son trajet quotidien, ou enregistre celui qu’il a planté, et signe une charte de soin de 12 mois renouvelable, sur un horizon de 36 mois.',
          ar: 'يتبنّى المواطن شجرة على طريقه اليومي أو يسجّل شجرة غرسها، ويوقّع ميثاق رعاية لمدة 12 شهراً قابلة للتجديد ضمن أفق 36 شهراً.',
        },
      },
      {
        title: { en: 'Never alone: the Duo', fr: 'Jamais seul : le Duo', ar: 'لست وحدك: نظام الثنائي' },
        text: {
          en: 'Each tree has a partner who takes over when its guardian travels. Competition happens between communes, never between individuals.',
          fr: 'Chaque arbre a un binôme qui prend le relais quand son gardien voyage. La compétition se joue entre communes, jamais entre individus.',
          ar: 'لكلّ شجرة شريك يتسلّم السقي إذا سافر صاحبها، والمنافسة تكون بين البلديات لا بين الأفراد.',
        },
      },
      {
        title: { en: 'Watering that follows the seasons', fr: 'Un arrosage qui suit les saisons', ar: 'سقي يتبع الفصول' },
        text: {
          en: 'Reminders follow the tree’s age and the season: every 4 days in the first summer, less in winter, and a 72-hour alert when the sirocco hits.',
          fr: 'Les rappels suivent l’âge de l’arbre et la saison : tous les 4 jours le premier été, moins en hiver, et une alerte de 72 h quand souffle le sirocco.',
          ar: 'تتبع التذكيرات عمر الشجرة والفصل: كلّ 4 أيام في الصيف الأول، أقلّ في الشتاء، وتنبيه خلال 72 ساعة عند هبوب الشهيلي.',
        },
      },
      {
        title: { en: 'Proof, not promises', fr: 'Des preuves, pas des promesses', ar: 'إثبات لا وعود' },
        text: {
          en: 'A before/after photo pair within 15 minutes, a 15 m GPS check and a photo fingerprint (64-bit dHash) confirm the water reached the soil. Unclear cases go to a human coordinator.',
          fr: 'Deux photos avant/après en 15 minutes, une vérification GPS à 15 m et une empreinte d’image (dHash 64 bits) confirment que l’eau a atteint le sol. Les cas douteux passent à un coordinateur humain.',
          ar: 'صورتان «قبل» و«بعد» خلال 15 دقيقة، وتحقّق GPS في نطاق 15 متراً، وبصمة صورة (dHash) للتأكد من أنّ الماء وصل فعلاً. والحالات المبهمة تُحال إلى منسّق بشري.',
        },
      },
      {
        title: { en: 'A mascot that never scolds', fr: 'Une mascotte qui ne gronde jamais', ar: 'تميمة لا توبّخ أبداً' },
        text: {
          en: 'The NABTA seedling has 12 states tied to the tree’s real condition. It never blames: “Your tree is thirsty, passing by today?” Points never decay.',
          fr: 'La pousse NABTA a 12 états liés à l’état réel de l’arbre. Elle ne culpabilise jamais : « Ton arbre a soif, tu passes aujourd’hui ? » Les points ne diminuent jamais.',
          ar: 'للتميمة 12 حالة مرتبطة بحالة الشجرة الحقيقية، ولا تلوم أبداً: «شجرتك عطشى، هل تمرّ بها اليوم؟» والنقاط لا تنقص.',
        },
      },
      {
        title: { en: 'Honest by design', fr: 'Honnête par principe', ar: 'الصدق مبدأ' },
        text: {
          en: 'No invented survival rates or carbon figures. The app only records what can be checked: visits, declared water volume and coordinator-confirmed tree status. A field trial with youth centres comes next.',
          fr: 'Aucun taux de survie ni chiffre carbone inventé. L’application n’enregistre que ce qui est vérifiable : visites, volume d’eau déclaré et état confirmé par un coordinateur. Un essai terrain avec les maisons de jeunes est la prochaine étape.',
          ar: 'لا نسب بقاء ولا أرقام كربون مختلقة. يسجّل التطبيق ما يمكن التحقق منه فقط: الزيارات، وكمية الماء المصرّح بها، وحالة الشجرة التي يؤكدها المنسّق. والخطوة التالية تجربة ميدانية مع دور الشباب.',
        },
      },
    ],
    team: [
      { name: 'Ayoub Sarri', role: { en: 'Project holder', fr: 'Porteur du projet', ar: 'حامل المشروع' } },
      { name: 'Ahmed Farah Abrar', role: { en: 'Team member', fr: 'Membre de l’équipe', ar: 'عضوة الفريق' } },
      { name: 'Bessma Sarri', role: { en: 'Team member', fr: 'Membre de l’équipe', ar: 'عضوة الفريق' } },
      { name: 'Zakaria', role: { en: 'Team member', fr: 'Membre de l’équipe', ar: 'عضو الفريق' } },
    ],
    stack: ['React', 'TypeScript', 'Capacitor (Android)', 'Leaflet', 'IndexedDB (offline)', 'Arabic / English'],
    gallery: [
      { src: '/projects/nabta/map-algiers.webp', kind: 'wide', alt: { en: 'Tree map of Algiers neighbourhoods', fr: 'Carte des arbres des quartiers d’Alger', ar: 'خريطة أشجار أحياء العاصمة' } },
      { src: '/projects/nabta/care-stream.webp', kind: 'phone', alt: { en: 'Guided care path on mobile', fr: 'Parcours de soin guidé sur mobile', ar: 'مسار الرعاية الموجّه على الهاتف' } },
      { src: '/projects/nabta/digital-twin.webp', kind: 'phone', alt: { en: 'Living tree passport', fr: 'Passeport de l’arbre vivant', ar: 'جواز الشجرة الحيّة' } },
      { src: '/projects/nabta/botanical-plate.webp', kind: 'wide', alt: { en: 'Cork oak botanical plate', fr: 'Planche botanique du chêne-liège', ar: 'بطاقة نباتية لشجرة البلوط الفليني' } },
      { src: '/projects/nabta/encyclopedia.webp', kind: 'wide', alt: { en: 'Encyclopedia of 48 species', fr: 'Encyclopédie de 48 espèces', ar: 'موسوعة 48 نوعاً نباتياً' } },
    ],
  },

  {
    slug: 'fc-map',
    name: 'FC Map',
    nameAr: 'FC Map',
    year: '2025–2026',
    accent: '#3B82F6',
    logo: '/projects/fc-map/icon.webp',
    cover: '/projects/fc-map/banner.webp',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.fc.map',
    liveLabel: 'Google Play',
    qr: '/projects/fc-map/qr.webp',
    kicker: { en: 'Campus navigation app', fr: 'Application de navigation du campus', ar: 'تطبيق التنقل داخل الكلية' },
    status: { en: 'Published on Google Play', fr: 'Publiée sur Google Play', ar: 'منشور على Google Play' },
    tagline: {
      en: 'Don’t get lost in Fac Centrale anymore. An Android app that finds any classroom, lab or lecture hall of the Faculty of Sciences, even offline.',
      fr: 'Ne vous perdez plus à la Fac Centrale. Une application Android qui trouve n’importe quelle salle, labo ou amphi de la Faculté des Sciences, même hors connexion.',
      ar: 'لا تتوه في الكلية المركزية بعد اليوم. تطبيق أندرويد يجد أي قاعة أو مخبر أو مدرّج في كلية العلوم، حتى دون اتصال.',
    },
    goal: {
      en: 'Every new student has lived this moment: a lecture in five minutes, and no idea where the room is among the buildings, stairs and corridors. FC Map was born from that moment: a 3D map of Fac Centrale with smart search for rooms and amphitheatres. It helps students, professors, staff and visitors, and the search, room details and building list always work offline because the data is inside the app.',
      fr: 'Chaque nouvel étudiant a vécu ce moment : un cours dans cinq minutes, et aucune idée d’où se trouve la salle parmi les bâtiments, escaliers et couloirs. FC Map est né de ce moment : une carte 3D de la Fac Centrale avec une recherche intelligente des salles et amphis. Elle aide étudiants, enseignants, personnel et visiteurs, et la recherche, les détails des salles et la liste des bâtiments fonctionnent toujours hors ligne car les données sont dans l’application.',
      ar: 'كلّ طالب جديد في الكلية المركزية عاش اللحظة نفسها: محاضرة بعد خمس دقائق، وقاعة لا يعرف مكانها بين البنايات والمدرّجات والممرّات. من هذه اللحظة وُلد FC Map: خريطة ثلاثية الأبعاد للكلية المركزية فيها بحث ذكي عن القاعات والمدرّجات. يخدم الطلبة والأساتذة والموظفين والزوار، ويعمل البحث وتفاصيل القاعات وقائمة البنايات دائماً دون اتصال لأنّ البيانات مدمجة في التطبيق.',
    },
    quote: {
      en: 'Your FC, your map, your way.',
      fr: 'Ta FC, ta carte, ton chemin.',
      ar: 'كليتك، خريطتك، طريقك.',
    },
    quoteBy: { en: 'FC Map', fr: 'FC Map', ar: 'FC Map' },
    numbers: [
      { value: '25', label: { en: 'buildings mapped', fr: 'bâtiments cartographiés', ar: 'بناية على الخريطة' } },
      { value: '75', label: { en: 'rooms, labs and amphitheatres indexed', fr: 'salles, labos et amphis indexés', ar: 'قاعة ومخبراً ومدرّجاً مفهرساً' } },
      { value: '100%', label: { en: 'search works offline', fr: 'recherche hors ligne', ar: 'بحث يعمل دون اتصال' } },
      { value: '7.0+', label: { en: 'Android version supported', fr: 'version Android minimale', ar: 'إصدار أندرويد المدعوم' } },
    ],
    features: [
      {
        title: { en: 'Live GPS position', fr: 'Position GPS en direct', ar: 'موقعك المباشر' },
        text: {
          en: 'Your location is a blue dot that moves with you; the destination is a yellow pin. Walk until the dot reaches the pin. Best outdoors, between buildings.',
          fr: 'Votre position est un point bleu qui vous suit ; la destination est une épingle jaune. Marchez jusqu’à ce que le point rejoigne l’épingle. Idéal en extérieur, entre les bâtiments.',
          ar: 'موقعك نقطة زرقاء تتحرك معك، ووجهتك دبوس أصفر. امشِ حتى تصل النقطة إلى الدبوس. يعمل أفضل في الخارج بين البنايات.',
        },
      },
      {
        title: { en: 'Smart search', fr: 'Recherche intelligente', ar: 'بحث ذكي' },
        text: {
          en: 'Suggestions appear as you type and ignore case, spaces, dots and dashes (“amphi a”, “Amphi-A”). The building lights up in 3D with its floor and side.',
          fr: 'Les suggestions apparaissent pendant la saisie et ignorent majuscules, espaces, points et tirets (« amphi a », « Amphi-A »). Le bâtiment s’éclaire en 3D avec son étage et son côté.',
          ar: 'تظهر الاقتراحات أثناء الكتابة وتتجاهل الأحرف الكبيرة والمسافات والنقاط والشرطات، ثم تُبرز البناية بالأبعاد الثلاثة مع الطابق والجهة.',
        },
      },
      {
        title: { en: 'Map and list', fr: 'Carte et liste', ar: 'خريطة وقائمة' },
        text: {
          en: 'A custom 3D map of the faculty plus a list of every building and its rooms. Tap a room in the list and the map flies to it.',
          fr: 'Une carte 3D sur mesure de la faculté et la liste de tous les bâtiments et leurs salles. Touchez une salle dans la liste et la carte s’y rend.',
          ar: 'خريطة ثلاثية الأبعاد مصممة للكلية، وقائمة بكل البنايات وقاعاتها. اضغط على قاعة في القائمة فتنتقل الخريطة إليها.',
        },
      },
      {
        title: { en: 'Offline', fr: 'Hors ligne', ar: 'دون اتصال' },
        text: {
          en: 'The map needs the internet once. After that, areas already loaded stay available, and search, room details and the building list always work offline.',
          fr: 'La carte a besoin d’internet une seule fois. Ensuite, les zones déjà chargées restent disponibles, et la recherche, les détails et la liste fonctionnent toujours hors ligne.',
          ar: 'تحتاج الخريطة إلى الإنترنت مرة واحدة فقط، ثم تبقى المناطق المحمّلة متاحة، ويعمل البحث والتفاصيل والقائمة دائماً دون اتصال.',
        },
      },
      {
        title: { en: 'Next version: step by step', fr: 'Prochaine version : pas à pas', ar: 'النسخة القادمة: خطوة بخطوة' },
        text: {
          en: 'A walking-path network rebuilt from the faculty’s topographic plan, with step-by-step guidance and details such as gardens, stairs and trees.',
          fr: 'Un réseau de chemins piétons reconstruit à partir du plan topographique de la faculté, avec un guidage pas à pas et des détails comme jardins, escaliers et arbres.',
          ar: 'شبكة مسارات مشي أُعيد بناؤها انطلاقاً من المخطط الطوبوغرافي للكلية، مع إرشاد خطوة بخطوة وتفاصيل دقيقة كالحدائق والسلالم والأشجار.',
        },
      },
    ],
    team: [
      { name: 'Labtani Daouia Sara', role: { en: 'Idea, development and maintenance', fr: 'Idée, développement et maintenance', ar: 'الفكرة والتطوير والصيانة' } },
      { name: 'Quanta Club', role: { en: 'Partner, campus data and new version', fr: 'Partenaire, données du campus et nouvelle version', ar: 'شريك، بيانات الكلية والنسخة الجديدة' } },
    ],
    stack: ['Kotlin', 'Mapbox Maps SDK v11', 'Google Play Services Location', 'Material Components', 'Gson', 'Android 7.0 – 16'],
    gallery: [
      { src: '/projects/fc-map/banner.webp', kind: 'wide', alt: { en: 'FC Map: find your way in Fac Centrale', fr: 'FC Map : trouvez votre chemin à la Fac Centrale', ar: 'FC Map: اعثر على طريقك في الكلية المركزية' } },
      { src: '/projects/fc-map/phone-map.webp', kind: 'phone', alt: { en: '3D campus map', fr: 'Carte 3D du campus', ar: 'خريطة الكلية ثلاثية الأبعاد' } },
      { src: '/projects/fc-map/phone-search.webp', kind: 'phone', alt: { en: 'Searching a room', fr: 'Recherche d’une salle', ar: 'البحث عن قاعة' } },
      { src: '/projects/fc-map/phone-nav.webp', kind: 'phone', alt: { en: 'Walking to the destination', fr: 'Marche vers la destination', ar: 'المشي نحو الوجهة' } },
      { src: '/projects/fc-map/phone-buildings.webp', kind: 'phone', alt: { en: 'List of buildings', fr: 'Liste des bâtiments', ar: 'قائمة البنايات' } },
      { src: '/projects/fc-map/campus-3d.webp', kind: 'wide', alt: { en: '3D model of Fac Centrale for the next version', fr: 'Modèle 3D de la Fac Centrale pour la prochaine version', ar: 'نموذج ثلاثي الأبعاد للكلية للنسخة القادمة' } },
    ],
  },

  {
    slug: 'quanters',
    name: 'QUANTERS',
    nameAr: 'كوانترز',
    year: '2026–2027',
    accent: '#22B8CF',
    logo: '/projects/quanters/logo.svg',
    cover: '/projects/quanters/cover-banner.webp',
    liveUrl: 'https://quanters.web.app',
    liveLabel: 'quanters.web.app',
    kicker: { en: 'The members’ platform', fr: 'La plateforme des membres', ar: 'منصة الأعضاء' },
    status: { en: 'In daily use by the club', fr: 'Utilisée chaque jour par le club', ar: 'قيد الاستعمال اليومي في النادي' },
    tagline: {
      en: 'More than a club, a scientific journey. Every member gets a digital card, a daily science challenge, one-tap workshop sign-up with QR check-in, skill badges and ten ranks to climb.',
      fr: 'Plus qu’un club, un voyage scientifique. Chaque membre reçoit une carte numérique, un défi scientifique quotidien, l’inscription aux ateliers en un geste avec contrôle QR, des badges de compétences et dix rangs à gravir.',
      ar: 'أكثر من نادٍ، رحلة علمية. لكلّ عضو بطاقة رقمية، وتحدٍّ علمي يومي، وتسجيل في الورشات بضغطة زرّ مع إثبات الحضور برمز QR، وشارات مهارات، وعشر رتب يرتقي فيها.',
    },
    goal: {
      en: 'Most student clubs live between scattered chat groups and paper forms that get lost. Quanta chose another way: a digital platform built by its own members. QUANTERS connects every member to their department and science team, makes every contribution visible and fair, and gives the board a clear view of who is available and what is happening.',
      fr: 'La plupart des clubs étudiants vivent entre des groupes de discussion éparpillés et des formulaires papier qui se perdent. Quanta a choisi une autre voie : une plateforme numérique construite par ses propres membres. QUANTERS relie chaque membre à son département et à son équipe scientifique, rend chaque contribution visible et équitable, et donne au bureau une vision claire des disponibilités et de l’activité.',
      ar: 'تعيش أغلب النوادي الطلابية بين مجموعات دردشة متفرّقة واستمارات ورقية تضيع مع الوقت. اختار كوانتا طريقاً آخر: منصّة رقمية بناها أعضاؤه لأعضائه. تربط «كوانترز» كلّ عضو بقسمه وفريقه العلمي، وتجعل كلّ مساهمة مرئية ومنصفة، وتمنح المكتب رؤية واضحة للتوفّر والنشاط.',
    },
    quote: {
      en: 'Discover, learn, prove, belong.',
      fr: 'Découvrir, apprendre, prouver, appartenir.',
      ar: 'اكتشف، تعلّم، أثبت، انتمِ.',
    },
    quoteBy: { en: 'The four pillars of QUANTERS', fr: 'Les quatre piliers de QUANTERS', ar: 'الركائز الأربع لكوانترز' },
    numbers: [
      { value: '201+', label: { en: 'members', fr: 'membres', ar: 'عضو' } },
      { value: '10', label: { en: 'ranks, Wooden Quanter to Quantum Master', fr: 'rangs, de Wooden Quanter à Quantum Master', ar: 'رتب من Wooden Quanter إلى Quantum Master' } },
      { value: '21,000+', label: { en: 'XP earned this season', fr: 'points d’expérience cette saison', ar: 'نقطة خبرة هذا الموسم' } },
      { value: '6', label: { en: 'science teams', fr: 'équipes scientifiques', ar: 'فرق علمية' } },
    ],
    features: [
      {
        title: { en: 'Digital Quanter ID', fr: 'Carte Quanter numérique', ar: 'بطاقة كوانتر الرقمية' },
        text: {
          en: 'Every admitted member gets a digital card tied to their department, science team and weekly campus availability.',
          fr: 'Chaque membre admis reçoit une carte numérique liée à son département, son équipe scientifique et ses disponibilités de la semaine.',
          ar: 'يحصل كلّ عضو مقبول على بطاقة رقمية مرتبطة بقسمه وفريقه العلمي وأوقات حضوره الأسبوعية.',
        },
      },
      {
        title: { en: 'The Dispatch and daily challenge', fr: 'The Dispatch et défi du jour', ar: 'استكشف والتحدي اليومي' },
        text: {
          en: 'Curated science news (AI for science, quantum, open source) and a bilingual daily science question worth +2 XP.',
          fr: 'Une sélection d’actualités scientifiques (IA pour la science, quantique, open source) et une question scientifique bilingue quotidienne qui rapporte +2 XP.',
          ar: 'مقالات علمية مختارة (الذكاء الاصطناعي للعلوم، الكم، المصادر المفتوحة) وسؤال علمي يومي ثنائي اللغة يمنح 2 نقطة خبرة.',
        },
      },
      {
        title: { en: 'Workshops with QR check-in', fr: 'Ateliers avec contrôle QR', ar: 'ورشات مع حضور برمز QR' },
        text: {
          en: 'Register in one tap, then confirm attendance on campus with a rotating live QR code or a 6-digit code.',
          fr: 'Inscription en un geste, puis confirmation de présence sur place avec un QR code tournant ou un code à 6 chiffres.',
          ar: 'سجّل بضغطة واحدة، ثم أثبت حضورك في الكلية برمز QR متجدّد أو رمز من 6 أرقام.',
        },
      },
      {
        title: { en: 'Badges, exams and ranks', fr: 'Badges, examens et rangs', ar: 'شارات واختبارات ورتب' },
        text: {
          en: 'Skill badges, online technical exams and project submissions feed a transparent points ledger and ten ranks.',
          fr: 'Badges de compétences, examens techniques en ligne et rendus de projets alimentent un registre de points transparent et dix rangs.',
          ar: 'شارات المهارات والاختبارات التقنية وتسليم المشاريع تغذّي سجلّ نقاط شفافاً وعشر رتب.',
        },
      },
      {
        title: { en: 'Proposals', fr: 'Propositions', ar: 'المقترحات' },
        text: {
          en: 'Members pitch new workshops, events and initiatives directly to the board.',
          fr: 'Les membres proposent directement au bureau de nouveaux ateliers, événements et initiatives.',
          ar: 'يقترح الأعضاء ورشات وفعاليات ومبادرات جديدة مباشرة على المكتب.',
        },
      },
      {
        title: { en: 'Executive console', fr: 'Console du bureau', ar: 'لوحة المكتب التنفيذي' },
        text: {
          en: 'For the board and HR: a 7-day availability heatmap, activity across departments and teams, and the onboarding queue.',
          fr: 'Pour le bureau et les RH : une carte de disponibilités sur 7 jours, l’activité des départements et équipes, et la file d’intégration.',
          ar: 'للمكتب والموارد البشرية: خريطة توفّر على 7 أيام، ونشاط الأقسام والفرق، وقائمة إدماج الأعضاء الجدد.',
        },
      },
    ],
    team: [
      { name: 'Quanta IT team', role: { en: 'Design and development', fr: 'Conception et développement', ar: 'التصميم والتطوير' } },
      { name: 'Ayoub Sarri', role: { en: 'Product and architecture', fr: 'Produit et architecture', ar: 'المنتج والبنية' } },
      { name: 'Bellili Samy', role: { en: 'IT manager', fr: 'Responsable IT', ar: 'مسؤول تكنولوجيا المعلومات' } },
    ],
    stack: ['Progressive Web App', 'Arabic RTL / English', 'QR check-in', 'Points ledger', 'Phone and desktop'],
    gallery: [
      { src: '/projects/quanters/members-cover.webp', kind: 'wide', alt: { en: 'The QUANTERS members app on phone', fr: 'L’application membres QUANTERS sur téléphone', ar: 'تطبيق أعضاء كوانترز على الهاتف' } },
      { src: '/projects/quanters/mobile-welcome.webp', kind: 'phone', alt: { en: 'Welcome screen with Quanto', fr: 'Écran d’accueil avec Quanto', ar: 'شاشة الترحيب مع كوانتو' } },
      { src: '/projects/quanters/mobile-quiz.webp', kind: 'phone', alt: { en: 'Daily science challenge', fr: 'Défi scientifique du jour', ar: 'التحدي العلمي اليومي' } },
      { src: '/projects/quanters/mobile-badges.webp', kind: 'phone', alt: { en: 'Skill badges', fr: 'Badges de compétences', ar: 'شارات المهارات' } },
    ],
  },

  {
    slug: 'quanta-arcade',
    name: 'Quanta Arcade',
    nameAr: 'كوانتا آركيد',
    year: '2026',
    accent: '#F5BD33',
    logo: '/projects/arcade/icon.svg',
    cover: '/projects/arcade/cover-banner.webp',
    liveUrl: '',
    liveLabel: '',
    /* Windows download. To serve it from GitHub Releases (recommended for heavy traffic), replace url with
       https://github.com/<user>/<repo>/releases/download/v1.5.0/QuantaArcade-1.5.0-portable.exe */
    download: {
      url: '/downloads/QuantaArcade-1.5.0-portable.exe',
      file: 'QuantaArcade-1.5.0-portable.exe',
      version: '1.5.0',
      size: '87.4 MB',
      platform: 'Windows 10 / 11 (64-bit)',
      sha256: '33EB908AD1A946B4BF81BC0D8428EAEB388D86C115BBCD26B0A254A5183E83C3',
    },
    /* Browser version (needs HTTPS for the camera). Leave '' to hide the button. */
    playUrl: '/arcade/',
    kicker: { en: 'Motion arcade for any webcam', fr: 'Arcade de mouvement pour n’importe quelle webcam', ar: 'أركيد حركي بأيّ كاميرا' },
    status: { en: 'Version 1.5.0, free for Windows and the browser', fr: 'Version 1.5.0, gratuite pour Windows et le navigateur', ar: 'الإصدار 1.5.0، مجاني لويندوز والمتصفّح' },
    tagline: {
      en: '25 hand-tracking games and science labs in one offline arcade. No controller, no Kinect, no VR headset: a webcam and your hands.',
      fr: '25 jeux et labos scientifiques en suivi de la main, dans une arcade hors ligne. Pas de manette, pas de Kinect, pas de casque VR : une webcam et vos mains.',
      ar: '25 لعبة ومختبراً علمياً بتتبّع اليد في أركيد واحد يعمل دون إنترنت. لا يد تحكّم ولا Kinect ولا نظارة واقع افتراضي: كاميرا ويداك فقط.',
    },
    goal: {
      en: 'Quanta Arcade started as a booth for Welcome Day at the Faculty of Sciences: a projector, a camera, and students competing with nothing but their hands and bodies. Instead of one or two demos, it grew into 25 complete modes: duels for two players, solo arcade games and real science labs where you bend light through a prism, build a water molecule or see your own skeleton live. Everything runs on the computer itself, so it works in a classroom, a club room or an event hall without internet.',
      fr: 'Quanta Arcade est né comme stand du Welcome Day à la Faculté des Sciences : un projecteur, une caméra, et des étudiants qui s’affrontent avec leurs seules mains et leur corps. Au lieu d’une ou deux démos, il est devenu 25 modes complets : des duels à deux, des jeux d’arcade en solo et de vrais labos scientifiques où l’on dévie la lumière dans un prisme, construit une molécule d’eau ou voit son propre squelette en direct. Tout tourne sur l’ordinateur lui-même : ça marche en classe, au club ou dans une salle d’événement, sans internet.',
      ar: 'بدأ «كوانتا آركيد» جناحاً في يوم الترحيب بكلية العلوم: جهاز عرض وكاميرا وطلبة يتنافسون بأيديهم وأجسامهم فقط. وبدل عرض أو عرضين، صار 25 نمطاً كاملاً: مبارزات بين لاعبَين، وألعاب فردية، ومختبرات علمية حقيقية تكسر فيها الضوء عبر موشور، وتبني جزيء الماء، وترى هيكلك العظمي مباشرة. كلّ شيء يعمل على الحاسوب نفسه، فيصلح للقسم ولقاعة النادي ولقاعات التظاهرات دون إنترنت.',
    },
    quote: {
      en: 'No extra hardware. Just step back and play.',
      fr: 'Aucun matériel en plus. Reculez d’un pas et jouez.',
      ar: 'لا عتاد إضافي. تراجع خطوة والعب.',
    },
    quoteBy: { en: 'Quanta Arcade', fr: 'Quanta Arcade', ar: 'كوانتا آركيد' },
    numbers: [
      { value: '25', label: { en: 'games and labs', fr: 'jeux et labos', ar: 'لعبة ومختبراً' } },
      { value: '8', label: { en: 'two-player duels', fr: 'duels à deux', ar: 'مبارزات لاعبَين' } },
      { value: '60 FPS', label: { en: 'even on modest laptops', fr: 'même sur des PC modestes', ar: 'حتى على الحواسيب المتواضعة' } },
      { value: '0 KB', label: { en: 'of internet needed', fr: 'd’internet nécessaire', ar: 'من الإنترنت مطلوبة' } },
    ],
    features: [
      { title: { en: 'Two-player duels', fr: 'Duels à deux', ar: 'مبارزات بين لاعبَين' }, text: { en: 'Quick-Draw Duel, Rock-Paper-Scissors judged by AI, Air Pong, Electron Tug, Territory Paint, Mirror Pose, Rep Race and a Science Buzzer quiz show.', fr: 'Quick-Draw Duel, pierre-feuille-ciseaux jugé par l’IA, Air Pong, Electron Tug, Territory Paint, Mirror Pose, Rep Race et un quiz Science Buzzer.', ar: 'مبارزة السرعة، حجر-ورقة-مقص يحكم فيه الذكاء الاصطناعي، Air Pong، شدّ الإلكترون، حرب الألوان، تقليد الوضعية، سباق التمارين ومسابقة الجرس العلمي.' } },
      { title: { en: 'Solo arcade', fr: 'Arcade en solo', ar: 'ألعاب فردية' }, text: { en: 'Slice floating particles with a fingertip in Quantum Slice, solve equations with your fingers in Finger Math, pop elements, follow the beat and measure your punch.', fr: 'Tranchez des particules du bout du doigt dans Quantum Slice, résolvez des équations avec vos doigts dans Finger Math, éclatez des éléments, suivez le rythme et mesurez votre frappe.', ar: 'اقطع الجسيمات بطرف إصبعك في Quantum Slice، وحلّ المعادلات بأصابعك في Finger Math، وفجّر العناصر، واتبع الإيقاع، وقِس قوة لكمتك.' } },
      { title: { en: 'Science and anatomy labs', fr: 'Labos de science et d’anatomie', ar: 'مختبرات العلوم والتشريح' }, text: { en: 'Bend a laser through a prism (Snell’s law), build a 3D water molecule, play with double-slit interference, scan the 27 bones of the hand or a 206-bone skeleton live.', fr: 'Déviez un laser dans un prisme (loi de Snell), construisez une molécule d’eau en 3D, jouez avec les interférences des fentes de Young, scannez les 27 os de la main ou un squelette de 206 os en direct.', ar: 'اكسر شعاع الليزر عبر موشور (قانون سنيل)، وابنِ جزيء الماء ثلاثي الأبعاد، والعب بتداخل الشقّين، وافحص عظام اليد السبعة والعشرين أو هيكلاً من 206 عظام مباشرة.' } },
      { title: { en: 'Fully hands-free', fr: 'Sans manette', ar: 'بلا لمس إطلاقاً' }, text: { en: 'Point to hover, hold or pinch to select, swipe an open palm to change pages. Even the menus and the podium work from two metres away.', fr: 'Pointez pour survoler, maintenez ou pincez pour choisir, balayez la paume ouverte pour changer de page. Même les menus et le podium se pilotent à deux mètres.', ar: 'أشر للتحديد، اثبت أو اقرص للاختيار، ومرّر كفّك المفتوحة لتغيير الصفحة. حتى القوائم ومنصّة الترتيب تعمل من على بعد مترين.' } },
      { title: { en: 'Private by design', fr: 'Privé par conception', ar: 'خصوصية تامة' }, text: { en: 'The video is processed in memory on your computer and never uploaded. No account, no tracking, no server.', fr: 'La vidéo est traitée en mémoire sur votre ordinateur et n’est jamais envoyée. Pas de compte, pas de suivi, pas de serveur.', ar: 'تُعالَج الصورة في ذاكرة حاسوبك ولا تُرفع أبداً. لا حساب ولا تتبّع ولا خادم.' } },
      { title: { en: 'Any camera works', fr: 'N’importe quelle caméra', ar: 'أيّ كاميرا تكفي' }, text: { en: 'A laptop webcam, a cheap USB camera or your phone as a webcam (DroidCam, Iriun, Phone Link). The app picks the best resolution your camera can hold.', fr: 'Webcam de portable, caméra USB bon marché ou téléphone en webcam (DroidCam, Iriun, Phone Link). L’app choisit la meilleure résolution que votre caméra peut tenir.', ar: 'كاميرا الحاسوب المحمول، أو كاميرا USB بسيطة، أو هاتفك ككاميرا (DroidCam، Iriun، Phone Link). يختار التطبيق أفضل دقّة تتحمّلها كاميرتك.' } },
    ],
    team: [
      { name: 'Ayoub Sarri', role: { en: 'Design and development', fr: 'Conception et développement', ar: 'التصميم والتطوير' } },
      { name: 'Quanta IT team', role: { en: 'Testing at club events', fr: 'Tests lors des événements du club', ar: 'التجريب في تظاهرات النادي' } },
    ],
    stack: ['Electron 33', 'TypeScript', 'Vite', 'MediaPipe (hands, pose)', 'WASM-SIMD Web Worker', 'Canvas 2D', 'Web Audio'],
    gallery: [
      { src: '/projects/arcade/hub-main.webp', kind: 'wide', alt: { en: 'The main hub, controlled by hand', fr: 'Le hub principal, piloté à la main', ar: 'الواجهة الرئيسية، تُدار باليد' } },
      { src: '/projects/arcade/game-quantum-slice.webp', kind: 'wide', alt: { en: 'Quantum Slice', fr: 'Quantum Slice', ar: 'Quantum Slice' } },
      { src: '/projects/arcade/game-air-pong.webp', kind: 'wide', alt: { en: 'Air Pong, two players', fr: 'Air Pong, à deux', ar: 'Air Pong للاعبَين' } },
      { src: '/projects/arcade/game-optics-prism.webp', kind: 'wide', alt: { en: 'Optics Prism laser lab', fr: 'Labo laser Optics Prism', ar: 'مختبر الموشور والليزر' } },
      { src: '/projects/arcade/game-molecule-forge.webp', kind: 'wide', alt: { en: 'Molecule Forge', fr: 'Molecule Forge', ar: 'ورشة الجزيئات' } },
      { src: '/projects/arcade/game-stellar-wave.webp', kind: 'wide', alt: { en: 'Stellar Wave, wave interference', fr: 'Stellar Wave, interférences', ar: 'Stellar Wave، تداخل الأمواج' } },
      { src: '/projects/arcade/game-hand-xray.webp', kind: 'wide', alt: { en: 'Hand X-Ray', fr: 'Hand X-Ray', ar: 'أشعة اليد' } },
      { src: '/projects/arcade/hub-labs.webp', kind: 'wide', alt: { en: 'Science and AI labs', fr: 'Labos science et IA', ar: 'مختبرات العلوم والذكاء الاصطناعي' } },
      { src: '/projects/arcade/podium-leaderboard.webp', kind: 'wide', alt: { en: 'The podium', fr: 'Le podium', ar: 'منصّة الترتيب' } },
    ],
  },
];
