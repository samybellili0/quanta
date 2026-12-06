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
import { ACTIVITIES_TOTAL } from './homeSummary.js';
import { MAGAZINE_ISSUES, MAGAZINE_PUBLISHED } from './magazine.js';

export const SITE_URL = 'https://www.quantaclubdz.com';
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

const clipDesc = (text, max = 158) => {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const sliced = clean.slice(0, max - 1);
  const wordSafe = sliced.replace(/\s+\S*$/, '').trimEnd();
  return `${wordSafe || sliced.trimEnd()}…`;
};

export function parseLocalizedPath(rawPathname = '/') {
  let clean = !rawPathname || rawPathname === '/'
    ? '/'
    : `/${rawPathname}`.replace(/\/+/g, '/').replace(/\/+$/, '') || '/';
  if (clean === '/fr' || clean.startsWith('/fr/')) {
    return { pathLang: 'fr', basePath: clean === '/fr' ? '/' : clean.slice(3) || '/' };
  }
  if (clean === '/ar' || clean.startsWith('/ar/')) {
    return { pathLang: 'ar', basePath: clean === '/ar' ? '/' : clean.slice(3) || '/' };
  }
  return { pathLang: null, basePath: clean };
}

export function buildHreflangs(basePath = '/') {
  const suffix = basePath === '/' ? '' : basePath;
  return {
    en: `${SITE_URL}${basePath}`,
    fr: `${SITE_URL}/fr${suffix}`,
    ar: `${SITE_URL}/ar${suffix}`,
    xDefault: `${SITE_URL}${basePath}`,
  };
}

const OG_ALT = {
  en: 'Quanta Scientific Club — Season 05, Faculty of Sciences, University of Algiers 1',
  fr: 'Club Scientifique Quanta — Saison 05, Faculté des Sciences, Université d’Alger 1',
  ar: 'نادي كوانتا العلمي — الموسم الخامس، كلية العلوم، جامعة الجزائر 1',
};

const ROOT_META = {
  en: {
    title: 'Quanta Scientific Club — Faculty of Sciences, University of Algiers 1',
    desc: 'Official student science club at the Faculty of Sciences, University of Algiers 1 Benyoucef Benkhedda. Explore 150+ activities, Quanta Lab, and Qscience.',
  },
  fr: {
    title: 'Club Scientifique Quanta — Faculté des Sciences, Université d’Alger 1',
    desc: 'Club scientifique étudiant de la Faculté des Sciences, Université d’Alger 1 Benyoucef Benkhedda : +150 activités STEM, Quanta Lab et Qscience.',
  },
  ar: {
    title: 'نادي كوانتا العلمي — كلية العلوم، جامعة الجزائر 1',
    desc: 'النادي العلمي الطلابي بكلية العلوم، جامعة الجزائر 1 بن يوسف بن خدة (تأسس 2022): أكثر من 150 نشاطاً علمياً، مختبر كوانتا ومجلة Qscience.',
  },
};

export function buildOrganizationNode() {
  return {
    '@type': ['EducationalOrganization', 'Organization'],
    '@id': ORG_ID,
    name: 'Quanta Scientific Club',
    alternateName: [
      'Quanta',
      'Quanta Club',
      'Quanta Club DZ',
      'Club Scientifique Quanta',
      'نادي كوانتا العلمي',
      'نادي كوانتا',
    ],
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
      streetAddress: '2 Rue Didouche Mourad, Faculty of Sciences (Fac Centrale)',
      addressLocality: 'Alger Centre, Algiers',
      postalCode: '16000',
      addressCountry: 'DZ',
    },
    parentOrganization: {
      '@type': 'CollegeOrUniversity',
      name: 'Faculty of Sciences — University of Algiers 1 Benyoucef Benkhedda',
      alternateName: [
        'Faculté des Sciences, Université d’Alger 1 Benyoucef Benkhedda',
        'كلية العلوم، جامعة الجزائر 1 بن يوسف بن خدة',
        'Fac Centrale, Alger',
        'الكلية المركزية، الجزائر',
      ],
    },
    knowsAbout: [
      'University of Algiers 1 student scientific clubs',
      'Clubs scientifiques Université d’Alger 1',
      'النوادي العلمية في جامعة الجزائر 1',
      'Astronomy and Astrophysics (CRAAG)',
      'Computer Science and Artificial Intelligence',
      'Cybersecurity CTF',
      'Mathematics, Biology, Chemistry & Health Sciences',
      'Open-source civic software (SANAD, NABTA, FC Map)',
      'Qscience student science magazine',
    ],
  };
}

export function buildWebsiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: 'Quanta Scientific Club',
    alternateName: [
      'Club Scientifique Quanta',
      'نادي كوانتا العلمي',
    ],
    inLanguage: ['en', 'fr', 'ar'],
    publisher: { '@id': ORG_ID },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/activities?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

function breadcrumbs(items, prefix = '') {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name,
      item: `${SITE_URL}${path === '/' ? (prefix || '/') : `${prefix}${path}`}`,
    })),
  };
}

export function getRouteMeta(rawPathname = '/', explicitLang, activitiesList = []) {
  const { pathLang, basePath: pathname } = parseLocalizedPath(rawPathname);
  const lang = explicitLang || pathLang || 'en';
  const prefix = pathLang ? `/${pathLang}` : (lang === 'en' ? '' : '');
  const hreflangs = buildHreflangs(pathname);
  const canonical = pathLang === 'fr' ? hreflangs.fr : pathLang === 'ar' ? hreflangs.ar : hreflangs.en;

  const ogAlt = OG_ALT[lang] || OG_ALT.en;
  const orgNode = buildOrganizationNode();
  const siteNode = buildWebsiteNode();
  const homeLabel = lang === 'ar' ? 'الرئيسية' : lang === 'fr' ? 'Accueil' : 'Home';
  const baseGraph = [orgNode, siteNode];

  if (pathname === '/') {
    const r = ROOT_META[lang] || ROOT_META.en;
    const desc = clipDesc(r.desc);
    const labList = {
      '@type': 'ItemList',
      name: lang === 'ar' ? 'مشاريع مختبر كوانتا' : lang === 'fr' ? 'Projets Quanta Lab' : 'Quanta Lab Software Projects',
      itemListElement: PROJECTS.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.name,
        url: `${SITE_URL}${prefix}/lab/${p.slug}`,
      })),
    };
    return {
      lang,
      basePath: pathname,
      hreflangs,
      title: r.title,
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
            name: r.title,
            description: desc,
            inLanguage: lang,
            isPartOf: { '@id': WEBSITE_ID },
            about: { '@id': ORG_ID },
            primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE },
          },
          breadcrumbs([[homeLabel, '/']], prefix),
          labList,
        ],
      },
    };
  }

  if (pathname === '/activities') {
    const actCount = activitiesList.length || ACTIVITIES_TOTAL;
    const title = lang === 'ar'
      ? 'الأنشطة والأرشيف | نادي كوانتا — جامعة الجزائر 1'
      : lang === 'fr'
        ? 'Activités et archives | Club Quanta — Alger 1'
        : 'Activities & Search Archive | Quanta — Algiers 1';
    const desc = clipDesc(
      lang === 'ar'
        ? `أرشيف ${actCount} نشاطاً علمياً بكلية العلوم جامعة الجزائر 1: مؤتمرات، ورشات، مخيمات صيفية، وسباق نحو الفضاء.`
        : lang === 'fr'
          ? `Catalogue complet et moteur de recherche des ${actCount} activités scientifiques du club Quanta à la Faculté des Sciences d’Alger 1.`
          : `Search all ${actCount} activities, Quanta Lab apps, departments, and executive board members at Faculty of Sciences, University of Algiers 1.`,
    );
    const label = lang === 'ar' ? 'الأنشطة' : lang === 'fr' ? 'Activités' : 'Activities';
    return {
      lang,
      basePath: pathname,
      hreflangs,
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
          breadcrumbs([[homeLabel, '/'], [label, '/activities']], prefix),
        ],
      },
    };
  }

  if (pathname.startsWith('/activities/')) {
    const id = pathname.slice('/activities/'.length);
    const act = activitiesList.find((a) => a.id === id);
    if (act) {
      const actTitle = pickVal(act.title, lang);
      const actSummary = pickVal(act.summary, lang) || `${pickVal(act.place, lang)} · ${act.date}`;
      const title = `${actTitle} | Quanta`;
      const desc = clipDesc(actSummary);
      const label = lang === 'ar' ? 'الأنشطة' : lang === 'fr' ? 'Activités' : 'Activities';
      return {
        lang,
        basePath: pathname,
        hreflangs,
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
            breadcrumbs([[homeLabel, '/'], [label, '/activities'], [actTitle, pathname]], prefix),
          ],
        },
      };
    }
  }

  if (pathname === '/lab') {
    const title = lang === 'ar'
      ? 'مختبر كوانتا | مشاريع طلبة كلية العلوم — الجزائر 1'
      : lang === 'fr'
        ? 'Quanta Lab | Logiciels étudiants — Université d’Alger 1'
        : 'Quanta Lab | Student Software — University of Algiers 1';
    const desc = clipDesc(
      lang === 'ar'
        ? 'خمسة مشاريع رقمية بُنيت داخل نادي كوانتا: سند للإغاثة، نبتة للبيئة، خريطة كلية العلوم FC Map، كوانترز، وأركيد كوانتا.'
        : lang === 'fr'
          ? 'Cinq logiciels conçus à la Faculté des Sciences d’Alger 1 : SANAD, NABTA, FC Map, QUANTERS et Quanta Arcade.'
          : 'Five software tools built inside Quanta Lab at Algiers 1: SANAD relief map, NABTA green atlas, FC Map campus app, QUANTERS, and Quanta Arcade.',
    );
    const label = lang === 'ar' ? 'المختبر' : 'Quanta Lab';
    return {
      lang,
      basePath: pathname,
      hreflangs,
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
          breadcrumbs([[homeLabel, '/'], [label, '/lab']], prefix),
        ],
      },
    };
  }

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
        lang,
        basePath: pathname,
        hreflangs,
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
            breadcrumbs([[homeLabel, '/'], [label, '/lab'], [proj.name, pathname]], prefix),
          ],
        },
      };
    }
  }

  if (pathname === '/qscience') {
    const issue = MAGAZINE_ISSUES[0];
    if (!MAGAZINE_PUBLISHED) {
      const title = lang === 'ar'
        ? 'مجلة Qscience — قريباً | نادي كوانتا جامعة الجزائر 1'
        : lang === 'fr'
          ? 'Magazine Qscience — Bientôt | Club Quanta Alger 1'
          : 'Qscience Magazine — Coming Soon | Quanta, Algiers 1';
      const desc = clipDesc(
        lang === 'ar'
          ? 'مجلة Qscience العلمية الطلابية لنادي كوانتا بكلية العلوم، جامعة الجزائر 1 — مقالات طلابية وحوارات مع باحثين جزائريين قريباً.'
          : lang === 'fr'
            ? 'Qscience, le magazine scientifique étudiant de la Faculté des Sciences, Université d’Alger 1 — bientôt disponible.'
            : 'Qscience is Quanta’s student science magazine at the Faculty of Sciences, University of Algiers 1 Benyoucef Benkhedda — launching soon.',
      );
      return {
        lang,
        basePath: pathname,
        hreflangs,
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
            breadcrumbs([[homeLabel, '/'], ['Qscience', '/qscience']], prefix),
          ],
        },
      };
    }

    const issueTitle = `Qscience ${issue.number} — ${pickVal(issue.theme, lang)} | Quanta`;
    const desc = clipDesc(`${pickVal(issue.headline, lang)} ${pickVal(issue.about, lang)}`);
    const pdfAbs = `${SITE_URL}${issue.pdfUrl}`;
    return {
      lang,
      basePath: pathname,
      hreflangs,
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
          breadcrumbs([[homeLabel, '/'], ['Qscience', '/qscience']], prefix),
        ],
      },
    };
  }

  if (pathname === '/team') {
    const title = lang === 'ar'
      ? 'الفريق والمكتب التنفيذي | نادي كوانتا — جامعة الجزائر 1'
      : lang === 'fr'
        ? 'Équipe et départements | Club Quanta — Alger 1'
        : 'Executive Board & Science Teams | Quanta — Algiers 1';
    const desc = clipDesc(
      lang === 'ar'
        ? `المكتب التنفيذي (${EXECUTIVE_BOARD.length} أعضاء)، ستة أقسام تشغيلية وست فرق علمية بكلية العلوم، جامعة الجزائر 1 بن يوسف بن خدة.`
        : lang === 'fr'
          ? `Bureau exécutif (${EXECUTIVE_BOARD.length} membres), 6 départements et 6 équipes scientifiques à la Faculté des Sciences, Université d’Alger 1.`
          : `Meet the ${EXECUTIVE_BOARD.length}-member executive board, ${DEPARTMENTS.length} departments, and ${SCIENTIFIC_TEAMS.length} science divisions at Algiers 1.`,
    );
    const label = lang === 'ar' ? 'الفريق' : lang === 'fr' ? 'Équipe' : 'Team';
    return {
      lang,
      basePath: pathname,
      hreflangs,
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
          breadcrumbs([[homeLabel, '/'], [label, '/team']], prefix),
        ],
      },
    };
  }

  if (pathname.startsWith('/team/')) {
    const id = pathname.slice('/team/'.length);
    const member = EXECUTIVE_BOARD.find((m) => m.id === id);
    if (member) {
      const role = pickVal(member.role, lang);
      const dept = pickVal(member.department, lang);
      const title = `${member.name} — ${role} | Quanta`;
      const desc = clipDesc(`${member.name}, ${role} · ${dept} · ${member.field} · Faculty of Sciences, University of Algiers 1.`);
      const label = lang === 'ar' ? 'الفريق' : lang === 'fr' ? 'Équipe' : 'Team';
      return {
        lang,
        basePath: pathname,
        hreflangs,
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
            breadcrumbs([[homeLabel, '/'], [label, '/team'], [member.name, pathname]], prefix),
          ],
        },
      };
    }
  }

  if (pathname === '/join') {
    const title = lang === 'ar'
      ? 'انضم إلى نادي كوانتا | كلية العلوم، جامعة الجزائر 1'
      : lang === 'fr'
        ? 'Rejoindre le Club Quanta | Faculté des Sciences, Alger 1'
        : 'Join Quanta Science Club | University of Algiers 1';
    const desc = clipDesc(
      lang === 'ar'
        ? 'انضم إلى نادي كوانتا العلمي بكلية العلوم، جامعة الجزائر 1 بن يوسف بن خدة: مسار الانخراط، الأقسام الستة والفرق العلمية.'
        : lang === 'fr'
          ? 'Rejoignez le Club Scientifique Quanta à la Faculté des Sciences, Université d’Alger 1 Benyoucef Benkhedda.'
          : 'Apply to join Quanta Scientific Club at the Faculty of Sciences, University of Algiers 1 Benyoucef Benkhedda: status, roadmap, and charter.',
    );
    const label = lang === 'ar' ? 'انضم' : lang === 'fr' ? 'Rejoindre' : 'Join';
    return {
      lang,
      basePath: pathname,
      hreflangs,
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
          breadcrumbs([[homeLabel, '/'], [label, '/join']], prefix),
        ],
      },
    };
  }

  const fallback = ROOT_META[lang] || ROOT_META.en;
  return {
    lang,
    basePath: pathname,
    hreflangs,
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

export function buildFullSummaryData(activitiesList = []) {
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
    activities: activitiesList,
    magazinePublished: MAGAZINE_PUBLISHED,
    magazineIssues: MAGAZINE_PUBLISHED ? MAGAZINE_ISSUES : [],
  };
}
