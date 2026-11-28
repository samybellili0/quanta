import {
  CLUB_INFO,
  CLUB_STATS,
  COMMITMENTS,
  DEPARTMENTS,
  EXECUTIVE_BOARD,
  PARTNERS,
  SCIENTIFIC_TEAMS,
  SEASONS,
} from './club.js';
import { PROJECTS } from './projects.js';
import { ACTIVITIES } from './activities.js';
import { MAGAZINE_ISSUES, MAGAZINE_PUBLISHED } from './magazine.js';

export const SITE_URL = 'https://quantaclubdz.com';
export const OG_IMAGE = `${SITE_URL}/og.jpg`;
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const OG_LOCALES = {
  en: 'en_US',
  fr: 'fr_FR',
  ar: 'ar_DZ',
};

const pickVal = (v, lang = 'en') => {
  if (!v) return '';
  if (typeof v === 'string') return v;
  return v[lang] || v.en || v.fr || v.ar || '';
};

const clipDesc = (text, max = 160) => {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trimEnd()}…`;
};

const normPath = (pathname = '/') => {
  if (!pathname || pathname === '/') return '/';
  const cleaned = `/${pathname}`.replace(/\/+/g, '/').replace(/\/+$/, '');
  return cleaned || '/';
};

const OG_ALT = {
  en: 'Quanta Scientific Club — Season 05, Faculty of Sciences, University of Algiers 1',
  fr: 'Club Scientifique Quanta — Saison 05, Faculté des Sciences, Université d’Alger 1',
  ar: 'نادي كوانتا العلمي — الموسم الخامس، كلية العلوم، جامعة الجزائر 1',
};

const ROOT_META = {
  en: {
    title: 'Quanta Scientific Club | Faculty of Sciences · University of Algiers 1',
    desc: 'Quanta is the student science club at the Faculty of Sciences, University of Algiers 1 (founded 16 April 2022). Explore 150+ activities, five student-built tools in Quanta Lab, and Qscience magazine.',
  },
  fr: {
    title: 'Club Scientifique Quanta | Faculté des Sciences · Université d’Alger 1',
    desc: 'Club scientifique étudiant de la Faculté des Sciences, Université d’Alger 1 (fondé le 16 avril 2022) : plus de 150 activités, 5 logiciels dans Quanta Lab et le magazine Qscience.',
  },
  ar: {
    title: 'نادي كوانتا العلمي | كلية العلوم · جامعة الجزائر 1',
    desc: 'نادي كوانتا العلمي بكلية العلوم، جامعة الجزائر 1 (تأسس في 16 أفريل 2022): أكثر من 150 نشاطاً علمياً، 5 برمجيات طلابية في مختبر كوانتا، ومجلة Qscience.',
  },
};

export function buildOrganizationNode() {
  return {
    '@type': ['EducationalOrganization', 'Organization'],
    '@id': ORG_ID,
    name: 'Quanta Scientific Club',
    alternateName: ['Quanta', 'Club Scientifique Quanta', 'نادي كوانتا العلمي'],
    url: `${SITE_URL}/`,
    foundingDate: CLUB_INFO.foundedIso,
    email: CLUB_INFO.email,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/android-chrome-512x512.png`,
      width: 512,
      height: 512,
    },
    image: OG_IMAGE,
    sameAs: CLUB_INFO.socials.map((s) => s.url),
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2 Rue Didouche Mourad, Faculty of Sciences',
      addressLocality: 'Algiers',
      addressCountry: 'DZ',
    },
    parentOrganization: {
      '@type': 'CollegeOrUniversity',
      name: 'University of Algiers 1 Benyoucef Benkhedda — Faculty of Sciences',
    },
  };
}

export function buildWebsiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: 'Quanta Scientific Club',
    alternateName: 'نادي كوانتا العلمي',
    inLanguage: ['en', 'fr', 'ar'],
    publisher: { '@id': ORG_ID },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/activities?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

function breadcrumbs(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}

export function getRouteMeta(rawPathname = '/', lang = 'en') {
  const pathname = normPath(rawPathname);
  const canonical = `${SITE_URL}${pathname === '/' ? '/' : pathname}`;
  const ogAlt = OG_ALT[lang] || OG_ALT.en;
  const orgNode = buildOrganizationNode();
  const siteNode = buildWebsiteNode();

  const homeLabel = lang === 'ar' ? 'الرئيسية' : lang === 'fr' ? 'Accueil' : 'Home';
  const baseGraph = [orgNode, siteNode];

  // 1. Home
  if (pathname === '/') {
    const r = ROOT_META[lang] || ROOT_META.en;
    const labList = {
      '@type': 'ItemList',
      name: 'Quanta Lab Software Projects',
      itemListElement: PROJECTS.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.name,
        url: `${SITE_URL}/lab/${p.slug}`,
      })),
    };
    return {
      title: r.title,
      description: clipDesc(r.desc),
      canonical,
      ogType: 'website',
      ogImage: OG_IMAGE,
      ogImageAlt: ogAlt,
      scholarMeta: [],
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          ...baseGraph,
          {
            '@type': 'WebPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: r.title,
            description: clipDesc(r.desc),
            inLanguage: lang,
            isPartOf: { '@id': WEBSITE_ID },
            about: { '@id': ORG_ID },
            primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE },
          },
          breadcrumbs([[homeLabel, '/']]),
          labList,
        ],
      },
    };
  }

  // 2. Activities Index
  if (pathname === '/activities') {
    const title = lang === 'ar'
      ? 'الأنشطة والأرشيف | نادي كوانتا العلمي'
      : lang === 'fr'
        ? 'Activités et archives (2023–2026) | Quanta'
        : 'Activities & Archive (2023–2026) | Quanta';
    const desc = clipDesc(
      lang === 'ar'
        ? `أرشيف ${ACTIVITIES.length} نشاطاً علمياً وتكوينياً منذ 2023 في كلية العلوم، جامعة الجزائر 1: المؤتمرات، الورشات، المخيّمات، ومسابقات الفضاء.`
        : lang === 'fr'
          ? `Catalogue complet de ${ACTIVITIES.length} activités scientifiques depuis 2023 à la Faculté des Sciences d'Alger 1 : conférences, ateliers, camps et compétitions.`
          : `Complete searchable archive of ${ACTIVITIES.length} scientific activities since 2023 at Algiers 1: talks, workshops, STEM summer camps, Race To Space, and CTF summits.`,
    );
    const label = lang === 'ar' ? 'الأنشطة' : lang === 'fr' ? 'Activités' : 'Activities';
    return {
      title,
      description: desc,
      canonical,
      ogType: 'website',
      ogImage: OG_IMAGE,
      ogImageAlt: ogAlt,
      scholarMeta: [],
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          ...baseGraph,
          {
            '@type': 'CollectionPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description: desc,
            inLanguage: lang,
            isPartOf: { '@id': WEBSITE_ID },
          },
          breadcrumbs([[homeLabel, '/'], [label, '/activities']]),
        ],
      },
    };
  }

  // 3. Single Activity
  if (pathname.startsWith('/activities/')) {
    const id = pathname.slice('/activities/'.length);
    const act = ACTIVITIES.find((a) => a.id === id);
    if (act) {
      const actTitle = pickVal(act.title, lang);
      const actSummary = pickVal(act.summary, lang) || `${pickVal(act.place, lang)} · ${act.date}`;
      const title = `${actTitle} | Quanta`;
      const desc = clipDesc(actSummary);
      const label = lang === 'ar' ? 'الأنشطة' : lang === 'fr' ? 'Activités' : 'Activities';
      return {
        title,
        description: desc,
        canonical,
        ogType: 'article',
        ogImage: OG_IMAGE,
        ogImageAlt: actTitle,
        scholarMeta: [],
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            ...baseGraph,
            {
              '@type': 'WebPage',
              '@id': `${canonical}#webpage`,
              url: canonical,
              name: title,
              description: desc,
              inLanguage: lang,
              isPartOf: { '@id': WEBSITE_ID },
            },
            {
              '@type': 'Event',
              name: actTitle,
              startDate: act.date,
              description: desc,
              location: {
                '@type': 'Place',
                name: pickVal(act.place, lang) || 'Faculty of Sciences, University of Algiers 1',
              },
              organizer: { '@id': ORG_ID },
              image: act.image ? `${SITE_URL}${act.image}` : OG_IMAGE,
            },
            breadcrumbs([[homeLabel, '/'], [label, '/activities'], [actTitle, pathname]]),
          ],
        },
      };
    }
  }

  // 4. Lab Index
  if (pathname === '/lab') {
    const title = lang === 'ar'
      ? 'مختبر كوانتا | مشاريع برمجية ومجتمعية طلابية'
      : lang === 'fr'
        ? 'Quanta Lab | Outils et logiciels conçus par les étudiants'
        : 'Quanta Lab | Student-Built Software & Civic Tools';
    const desc = clipDesc(
      lang === 'ar'
        ? 'خمسة مشاريع رقمية بُنيت داخل نادي كوانتا: سند للإغاثة (SANAD)، نبتة للبيئة (NABTA)، خريطة كلية العلوم FC Map، كوانترز QUANTERS، وأركيد كوانتا.'
        : lang === 'fr'
          ? 'Cinq logiciels conçus au sein du club Quanta : SANAD, NABTA, FC Map, QUANTERS et Quanta Arcade.'
          : 'Five open tools built inside Quanta Scientific Club: SANAD wildfire relief map, NABTA green atlas, FC Map campus navigator, QUANTERS member platform, and Quanta Arcade.',
    );
    const label = lang === 'ar' ? 'المختبر' : 'Quanta Lab';
    return {
      title,
      description: desc,
      canonical,
      ogType: 'website',
      ogImage: OG_IMAGE,
      ogImageAlt: ogAlt,
      scholarMeta: [],
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          ...baseGraph,
          {
            '@type': 'CollectionPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description: desc,
            inLanguage: lang,
            isPartOf: { '@id': WEBSITE_ID },
          },
          breadcrumbs([[homeLabel, '/'], [label, '/lab']]),
        ],
      },
    };
  }

  // 5. Single Lab Project
  if (pathname.startsWith('/lab/')) {
    const slug = pathname.slice('/lab/'.length);
    const proj = PROJECTS.find((p) => p.slug === slug);
    if (proj) {
      const tagline = pickVal(proj.tagline, lang);
      const goal = pickVal(proj.goal, lang);
      const title = `${proj.name} — ${pickVal(proj.kicker, lang)} | Quanta Lab`;
      const desc = clipDesc(`${tagline} ${goal}`);
      const label = lang === 'ar' ? 'المختبر' : 'Quanta Lab';
      return {
        title,
        description: desc,
        canonical,
        ogType: 'website',
        ogImage: OG_IMAGE,
        ogImageAlt: `${proj.name} — Quanta Lab`,
        scholarMeta: [],
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            ...baseGraph,
            {
              '@type': 'WebPage',
              '@id': `${canonical}#webpage`,
              url: canonical,
              name: title,
              description: desc,
              inLanguage: lang,
              isPartOf: { '@id': WEBSITE_ID },
            },
            {
              '@type': 'SoftwareApplication',
              name: proj.name,
              description: desc,
              applicationCategory: proj.slug === 'quanta-arcade' ? 'GameApplication' : 'WebApplication',
              operatingSystem: proj.download ? proj.download.platform : 'Web Browser, Android, iOS',
              url: proj.liveUrl || canonical,
              keywords: (proj.stack || []).join(', '),
              creator: { '@id': ORG_ID },
              isAccessibleForFree: true,
              image: proj.cover ? `${SITE_URL}${proj.cover}` : OG_IMAGE,
            },
            breadcrumbs([[homeLabel, '/'], [label, '/lab'], [proj.name, pathname]]),
          ],
        },
      };
    }
  }

  // 6. Qscience Magazine
  if (pathname === '/qscience') {
    const issue = MAGAZINE_ISSUES[0];
    if (!MAGAZINE_PUBLISHED) {
      const title = lang === 'ar'
        ? 'مجلة Qscience — قريباً | نادي كوانتا العلمي'
        : lang === 'fr'
          ? 'Magazine Qscience — Bientôt disponible | Quanta'
          : 'Qscience Magazine — Coming Soon | Quanta Scientific Club';
      const desc = clipDesc(
        lang === 'ar'
          ? 'مجلة Qscience الطلابية العلمية لنادي كوانتا بكلية العلوم، جامعة الجزائر 1 — قريباً بمقالات طلابية وحوارات مع باحثين جزائريين.'
          : lang === 'fr'
            ? 'Qscience, le magazine scientifique étudiant du club Quanta (Université d’Alger 1) — bientôt disponible.'
            : 'Qscience is Quanta Scientific Club’s peer-reviewed student science magazine at the Faculty of Sciences, University of Algiers 1 — launching soon.',
      );
      return {
        title,
        description: desc,
        canonical,
        ogType: 'website',
        ogImage: OG_IMAGE,
        ogImageAlt: ogAlt,
        scholarMeta: [],
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            ...baseGraph,
            {
              '@type': 'WebPage',
              '@id': `${canonical}#webpage`,
              url: canonical,
              name: title,
              description: desc,
              inLanguage: lang,
              isPartOf: { '@id': WEBSITE_ID },
            },
            {
              '@type': 'Periodical',
              '@id': `${SITE_URL}/qscience#periodical`,
              name: 'Qscience',
              alternateName: 'العلمية كوانتا',
              description: desc,
              inLanguage: ['ar', 'en', 'fr'],
              publisher: { '@id': ORG_ID },
            },
            breadcrumbs([[homeLabel, '/'], ['Qscience', '/qscience']]),
          ],
        },
      };
    }

    const issueTitle = `Qscience ${issue.number} — ${pickVal(issue.theme, lang)} | Quanta`;
    const desc = clipDesc(`${pickVal(issue.headline, lang)} ${pickVal(issue.about, lang)}`);
    const pdfAbs = `${SITE_URL}${issue.pdfUrl}`;
    return {
      title: issueTitle,
      description: desc,
      canonical,
      ogType: 'article',
      ogImage: OG_IMAGE,
      ogImageAlt: issueTitle,
      scholarMeta: [
        { name: 'citation_title', content: `Qscience Issue ${issue.number}: ${pickVal(issue.theme, 'en')}` },
        { name: 'citation_publisher', content: 'Quanta Scientific Club, University of Algiers 1' },
        { name: 'citation_publication_date', content: '2026/12' },
        { name: 'citation_language', content: 'ar' },
        { name: 'citation_pdf_url', content: pdfAbs },
        { name: 'citation_fulltext_html_url', content: canonical },
        ...issue.articles.slice(0, 12).map((a) => ({
          name: 'citation_author',
          content: a.author,
        })),
      ],
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          ...baseGraph,
          {
            '@type': 'WebPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: issueTitle,
            description: desc,
            inLanguage: lang,
            isPartOf: { '@id': WEBSITE_ID },
          },
          {
            '@type': 'PublicationIssue',
            '@id': `${SITE_URL}/qscience#${issue.id}`,
            issueNumber: issue.number,
            name: `Qscience Issue ${issue.number} — ${pickVal(issue.theme, 'en')}`,
            description: pickVal(issue.about, lang),
            datePublished: '2026-12-01',
            inLanguage: ['ar', 'en', 'fr'],
            isAccessibleForFree: true,
            url: canonical,
            sameAs: `${SITE_URL}/qscience/${issue.id}.md`,
            publisher: { '@id': ORG_ID },
            associatedMedia: {
              '@type': 'DigitalDocument',
              name: `Qscience Issue ${issue.number} PDF`,
              encodingFormat: 'application/pdf',
              contentUrl: pdfAbs,
              url: pdfAbs,
              isAccessibleForFree: true,
            },
            hasPart: issue.articles.map((a) => ({
              '@type': 'ScholarlyArticle',
              headline: pickVal(a.title, lang),
              author: { '@type': 'Person', name: a.author },
              pagination: a.page,
              isAccessibleForFree: true,
            })),
          },
          breadcrumbs([[homeLabel, '/'], ['Qscience', '/qscience']]),
        ],
      },
    };
  }

  // 7. Team Index
  if (pathname === '/team') {
    const title = lang === 'ar'
      ? 'الفريق والمكتب التنفيذي | نادي كوانتا العلمي'
      : lang === 'fr'
        ? 'Équipe et bureau exécutif | Quanta'
        : 'Executive Board & Departments | Quanta';
    const desc = clipDesc(
      lang === 'ar'
        ? `المكتب التنفيذي (${EXECUTIVE_BOARD.length} أعضاء)، ستة أقسام تشغيلية وست فرق علمية متخصصة في كلية العلوم، جامعة الجزائر 1.`
        : lang === 'fr'
          ? `Bureau exécutif (${EXECUTIVE_BOARD.length} membres), 6 départements et 6 équipes scientifiques de Quanta à l'Université d'Alger 1.`
          : `Meet the ${EXECUTIVE_BOARD.length}-member executive board, ${DEPARTMENTS.length} operating departments, and ${SCIENTIFIC_TEAMS.length} scientific divisions driving Quanta at Algiers 1.`,
    );
    const label = lang === 'ar' ? 'الفريق' : lang === 'fr' ? 'Équipe' : 'Team';
    return {
      title,
      description: desc,
      canonical,
      ogType: 'website',
      ogImage: OG_IMAGE,
      ogImageAlt: ogAlt,
      scholarMeta: [],
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          ...baseGraph,
          {
            '@type': 'AboutPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description: desc,
            inLanguage: lang,
            isPartOf: { '@id': WEBSITE_ID },
          },
          breadcrumbs([[homeLabel, '/'], [label, '/team']]),
        ],
      },
    };
  }

  // 8. Member Profile
  if (pathname.startsWith('/team/')) {
    const id = pathname.slice('/team/'.length);
    const member = EXECUTIVE_BOARD.find((m) => m.id === id);
    if (member) {
      const role = pickVal(member.role, lang);
      const dept = pickVal(member.department, lang);
      const title = `${member.name} — ${role} | Quanta`;
      const desc = clipDesc(`${member.name}, ${role} · ${dept} · ${member.field} · Quanta Scientific Club, University of Algiers 1.`);
      const label = lang === 'ar' ? 'الفريق' : lang === 'fr' ? 'Équipe' : 'Team';
      return {
        title,
        description: desc,
        canonical,
        ogType: 'profile',
        ogImage: OG_IMAGE,
        ogImageAlt: title,
        scholarMeta: [],
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            ...baseGraph,
            {
              '@type': 'ProfilePage',
              '@id': `${canonical}#webpage`,
              url: canonical,
              name: title,
              description: desc,
              inLanguage: lang,
              isPartOf: { '@id': WEBSITE_ID },
              mainEntity: {
                '@type': 'Person',
                name: member.name,
                jobTitle: role,
                description: `${dept} · ${member.field}`,
                worksFor: { '@id': ORG_ID },
                image: member.image ? `${SITE_URL}${member.image}` : OG_IMAGE,
              },
            },
            breadcrumbs([[homeLabel, '/'], [label, '/team'], [member.name, pathname]]),
          ],
        },
      };
    }
  }

  // 9. Join
  if (pathname === '/join') {
    const title = lang === 'ar'
      ? 'انضم إلى كوانتا | الترشّح ونظام العضوية'
      : lang === 'fr'
        ? 'Rejoindre Quanta | Candidatures et parcours membre'
        : 'Join Quanta Scientific Club | Recruitment & Onboarding';
    const desc = clipDesc(
      lang === 'ar'
        ? 'تعرّف على شروط الانضمام إلى نادي كوانتا العلمي بكلية العلوم، الأقسام الستة، وميثاق العضوية والمرافقة.'
        : lang === 'fr'
          ? 'Découvrez comment rejoindre le Club Scientifique Quanta à l’Université d’Alger 1, nos 6 départements et notre parcours d’intégration.'
          : 'Apply to join Quanta Scientific Club at the Faculty of Sciences, University of Algiers 1: recruitment status, onboarding roadmap, six departments, and charter.',
    );
    const label = lang === 'ar' ? 'انضم' : lang === 'fr' ? 'Rejoindre' : 'Join';
    return {
      title,
      description: desc,
      canonical,
      ogType: 'website',
      ogImage: OG_IMAGE,
      ogImageAlt: ogAlt,
      scholarMeta: [],
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          ...baseGraph,
          {
            '@type': 'WebPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description: desc,
            inLanguage: lang,
            isPartOf: { '@id': WEBSITE_ID },
          },
          breadcrumbs([[homeLabel, '/'], [label, '/join']]),
        ],
      },
    };
  }

  const fallback = ROOT_META[lang] || ROOT_META.en;
  return {
    title: fallback.title,
    description: clipDesc(fallback.desc),
    canonical,
    ogType: 'website',
    ogImage: OG_IMAGE,
    ogImageAlt: ogAlt,
    scholarMeta: [],
    jsonLd: { '@context': 'https://schema.org', '@graph': baseGraph },
  };
}

export function buildFullSummaryData() {
  return {
    club: CLUB_INFO,
    stats: CLUB_STATS,
    seasons: SEASONS,
    departments: DEPARTMENTS,
    scientificTeams: SCIENTIFIC_TEAMS,
    executiveBoard: EXECUTIVE_BOARD,
    partners: PARTNERS,
    commitments: COMMITMENTS,
    projects: PROJECTS,
    activities: ACTIVITIES,
    magazinePublished: MAGAZINE_PUBLISHED,
    magazineIssues: MAGAZINE_PUBLISHED ? MAGAZINE_ISSUES : [],
  };
}
