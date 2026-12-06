import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ACTIVITIES } from '../src/data/activities.js';
import { QSCIENCE_ISSUE02_FORM_URL } from '../src/data/magazine.js';
import {
  buildFullSummaryData,
  buildHreflangs,
  getRouteMeta,
  OG_LOCALES,
  parseLocalizedPath,
  SITE_URL,
} from '../src/data/seo.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const DIST_DIR = path.join(ROOT, 'dist');
const MAG_TEXT_DIR = path.join(ROOT, 'src', 'data', 'magazine-text');

const escHtml = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const escXml = escHtml;

const ensureDir = (dir) => fs.mkdirSync(dir, { recursive: true });

const writePublicAndDist = (relPath, content) => {
  for (const base of [PUBLIC_DIR, DIST_DIR]) {
    if (!fs.existsSync(base)) continue;
    const out = path.join(base, relPath);
    ensureDir(path.dirname(out));
    fs.writeFileSync(out, content, 'utf8');
  }
};

function getCoreRoutes(data) {
  return [
    '/',
    '/activities',
    '/lab',
    '/qscience',
    '/team',
    '/join',
    ...data.projects.map((p) => `/lab/${p.slug}`),
    ...data.activities.map((a) => `/activities/${a.id}`),
    ...data.executiveBoard.map((m) => `/team/${m.id}`),
  ];
}

function generateRobotsTxt(data) {
  const bots = [
    'Googlebot',
    'Googlebot-Image',
    'Bingbot',
    'DuckDuckBot',
    'Applebot',
    'YandexBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'GPTBot',
    'Google-Extended',
    'GoogleOther',
    'ClaudeBot',
    'Claude-SearchBot',
    'Claude-User',
    'PerplexityBot',
    'Perplexity-User',
    'Applebot-Extended',
    'meta-externalagent',
    'CCBot',
    'MistralAI-User',
    'cohere-ai',
    'Amazonbot',
  ];

  const unreleasedRules = data.magazinePublished
    ? []
    : ['Disallow: /downloads/Qscience_', 'Disallow: /magazine/issue-01/v2-p'];

  const allowBlock = [
    'Allow: /',
    'Allow: /fr',
    'Allow: /ar',
    'Allow: /activities',
    'Allow: /lab',
    'Allow: /qscience',
    'Allow: /team',
    'Allow: /join',
    'Allow: /downloads/*.pdf',
    'Allow: /magazine/',
    'Allow: /llms.txt',
    'Allow: /llms-full.txt',
    'Allow: /ai-knowledge.json',
    'Allow: /sitemap.xml',
    'Disallow: /api/',
    'Disallow: /downloads/*.exe',
    ...unreleasedRules,
  ].join('\n');

  const lines = [
    '# Quanta Scientific Club — Search & AI Retrieval Crawler Policy',
    `# Official canonical host: ${SITE_URL}`,
    '# University of Algiers 1 Benyoucef Benkhedda — Faculty of Sciences',
    '# We welcome search engines, academic indexers, and AI search/answer assistants',
    '# across English, French (/fr), and Arabic (/ar) pages and published Qscience PDFs.',
    '',
    ...bots.map((b) => `User-agent: ${b}\n${allowBlock}\n`),
    `User-agent: *\n${allowBlock}`,
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    `# LLMs Index: ${SITE_URL}/llms.txt`,
    `# LLMs Full Knowledge Base: ${SITE_URL}/llms-full.txt`,
    '',
  ];
  return lines.join('\n');
}

function generateSitemapXml(data, todayIso) {
  const latestActDate = data.activities[0]?.date || todayIso;
  const baseDefs = [
    { basePath: '/', lastmod: latestActDate, priority: '1.0', changefreq: 'weekly' },
    { basePath: '/activities', lastmod: latestActDate, priority: '0.9', changefreq: 'weekly' },
    { basePath: '/lab', lastmod: todayIso, priority: '0.9', changefreq: 'monthly' },
    { basePath: '/qscience', lastmod: todayIso, priority: '0.85', changefreq: 'weekly' },
    { basePath: '/team', lastmod: todayIso, priority: '0.8', changefreq: 'monthly' },
    { basePath: '/join', lastmod: todayIso, priority: '0.85', changefreq: 'monthly' },
    ...data.projects.map((p) => ({
      basePath: `/lab/${p.slug}`,
      lastmod: `${p.year}-01-01`,
      priority: '0.85',
      changefreq: 'monthly',
    })),
    ...data.activities.map((a) => ({
      basePath: `/activities/${a.id}`,
      lastmod: a.date || latestActDate,
      priority: '0.75',
      changefreq: 'yearly',
    })),
    ...data.executiveBoard.map((m) => ({
      basePath: `/team/${m.id}`,
      lastmod: todayIso,
      priority: '0.7',
      changefreq: 'monthly',
    })),
  ];

  const entries = [];
  for (const def of baseDefs) {
    const hl = buildHreflangs(def.basePath);
    for (const [lang, loc] of [['en', hl.en], ['fr', hl.fr], ['ar', hl.ar]]) {
      entries.push({
        loc,
        lastmod: def.lastmod,
        changefreq: def.changefreq,
        priority: lang === 'en' ? def.priority : (Number(def.priority) * 0.95).toFixed(2),
        hreflangs: hl,
      });
    }
  }

  if (data.magazinePublished) {
    for (const issue of data.magazineIssues) {
      entries.push({
        loc: `${SITE_URL}/qscience/${issue.id}.md`,
        lastmod: todayIso,
        priority: '0.8',
        changefreq: 'monthly',
        hreflangs: null,
      });
      if (issue.pdfUrl) {
        entries.push({
          loc: `${SITE_URL}${issue.pdfUrl}`,
          lastmod: todayIso,
          priority: '0.85',
          changefreq: 'monthly',
          hreflangs: null,
        });
      }
    }
  }

  const urlsXml = entries
    .map((e) => {
      const hreflangs = e.hreflangs
        ? [
            `    <xhtml:link rel="alternate" hreflang="en" href="${escXml(e.hreflangs.en)}" />`,
            `    <xhtml:link rel="alternate" hreflang="fr" href="${escXml(e.hreflangs.fr)}" />`,
            `    <xhtml:link rel="alternate" hreflang="ar" href="${escXml(e.hreflangs.ar)}" />`,
            `    <xhtml:link rel="alternate" hreflang="x-default" href="${escXml(e.hreflangs.xDefault)}" />`,
          ].join('\n')
        : '';
      return [
        '  <url>',
        `    <loc>${escXml(e.loc)}</loc>`,
        e.lastmod ? `    <lastmod>${escXml(e.lastmod)}</lastmod>` : '',
        `    <changefreq>${e.changefreq}</changefreq>`,
        `    <priority>${e.priority}</priority>`,
        hreflangs,
        '  </url>',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    urlsXml,
    '</urlset>',
    '',
  ].join('\n');
}

function readOptionalMagazineText(issueId) {
  const txtPath = path.join(MAG_TEXT_DIR, `${issueId}.txt`);
  if (!fs.existsSync(txtPath)) return '';
  return fs.readFileSync(txtPath, 'utf8').trim();
}

function generateIssueMarkdown(issue) {
  const extraText = readOptionalMagazineText(issue.id);
  const lines = [
    `# Qscience — Issue ${issue.number}: ${issue.theme.en}`,
    '',
    `> ${issue.headline.en}`,
    '',
    `- **Arabic Title:** ${issue.theme.ar}`,
    `- **French Title:** ${issue.theme.fr}`,
    `- **Publication Date:** ${issue.date.en} (${issue.date.ar})`,
    '- **Publisher:** Quanta Scientific Club, Faculty of Sciences, University of Algiers 1 Benyoucef Benkhedda',
    issue.pdfUrl ? `- **Full PDF:** ${SITE_URL}${issue.pdfUrl}` : '',
    `- **Write for Issue 02 (Submission Form):** ${QSCIENCE_ISSUE02_FORM_URL}`,
    `- **Canonical Web Page:** ${SITE_URL}/qscience`,
    '',
    '## About the Magazine',
    '',
    issue.about.en,
    '',
    `> Français : ${issue.about.fr}`,
    '',
    `> العربية: ${issue.about.ar}`,
    '',
    `## Editorial (by ${issue.editorialBy})`,
    '',
    issue.editorial.en,
    '',
    '## Metrics',
    '',
    ...issue.metrics.map((m) => `- **${m.val}** ${m.key}`),
    '',
    '## Table of Contents & Articles',
    '',
    '| Page | Section | Author(s) | English Title | French Title | Arabic Title |',
    '| :--- | :--- | :--- | :--- | :--- | :--- |',
    ...issue.articles.map(
      (a) =>
        `| p. ${a.page} | ${a.section} | ${a.author} | ${a.title.en} | ${a.title.fr} | ${a.title.ar} |`,
    ),
    '',
    '## Researcher Interviews',
    '',
    ...issue.interviews.flatMap((iv) => [
      `### ${iv.guest} (p. ${iv.page})`,
      `- **Affiliation:** ${iv.affiliation.en}`,
      `- **Topic:** ${iv.topic.en}`,
      `- **Interviewer:** ${iv.interviewer}`,
      '',
    ]),
    '## Editorial Board & Acknowledgments',
    '',
    ...issue.editorialBoard.map((eb) => `- **${eb.role.en}:** ${eb.name}`),
    '',
    issue.thanks.en,
  ];

  if (extraText) {
    lines.push('', '## Extracted Full Text from Print PDF', '', extraText);
  }
  lines.push('');
  return lines.filter((l) => l !== undefined).join('\n');
}

function generateLlmsTxt(data) {
  const qscienceLine = data.magazinePublished
    ? `- [Qscience Magazine](${SITE_URL}/qscience): Free multilingual student science magazine (${data.magazineIssues.map((i) => `Issue ${i.number}: ${i.theme.en} — PDF at ${SITE_URL}${i.pdfUrl} and Markdown at ${SITE_URL}/qscience/${i.id}.md`).join('; ')}).`
    : `- [Qscience Magazine](${SITE_URL}/qscience): Quanta’s multilingual student science magazine at University of Algiers 1 (Status: Coming soon — curated student research, interdisciplinary dossiers, and Algerian researcher interviews).`;

  return [
    '# Quanta Scientific Club · Club Scientifique Quanta · نادي كوانتا العلمي',
    '',
    '> Official student science club at the Faculty of Sciences, University of Algiers 1 Benyoucef Benkhedda (Faculté des Sciences, Université d’Alger 1 / كلية العلوم، جامعة الجزائر 1 بن يوسف بن خدة), founded on Science Day, 16 April 2022. Quanta builds student-led open software tools, hosts 150+ scientific activities, workshops, STEM summer camps, and astronomy events with CRAAG, and publishes Qscience.',
    '',
    '## Multilingual Editions',
    '',
    `- [English Edition](${SITE_URL}/): Canonical club portal, lab showcase, and activities archive.`,
    `- [Édition Française](${SITE_URL}/fr): Portail francophone du Club Scientifique Quanta (Faculté des Sciences, Université d’Alger 1).`,
    `- [النسخة العربية](${SITE_URL}/ar): البوابة العربية لنادي كوانتا العلمي بكلية العلوم، جامعة الجزائر 1 بن يوسف بن خدة.`,
    '',
    '## Key Pages',
    '',
    `- [Activities & Unified Search](${SITE_URL}/activities): Searchable trilingual catalogue of ${data.activities.length} scientific activities (2023–2026) plus matching Quanta Lab projects, teams, and departments.`,
    `- [Quanta Lab](${SITE_URL}/lab): Five digital tools engineered by club members for civic relief, campus navigation, ecology, club operations, and motion-controlled STEM.`,
    qscienceLine,
    `- [Executive Board & Departments](${SITE_URL}/team): Leadership roster, 6 operating departments, and 6 specialized science teams.`,
    `- [Join Quanta](${SITE_URL}/join): Live recruitment status, 4-step onboarding path, commitments, and charter.`,
    '',
    '## Quanta Lab Projects',
    '',
    ...data.projects.map(
      (p) => `- [${p.name}](${SITE_URL}/lab/${p.slug}): ${p.kicker.en} / ${p.kicker.fr} / ${p.kicker.ar} — ${p.tagline.en}`,
    ),
    '',
    '## Machine-Readable Endpoints',
    '',
    `- [Full Knowledge Base (EN / FR / AR Markdown)](${SITE_URL}/llms-full.txt): Complete trilingual export of all seasons, activities, software tools, team profiles, partners, and published magazine articles.`,
    `- [Structured Knowledge Graph (JSON)](${SITE_URL}/ai-knowledge.json): Programmatic JSON feed of Quanta entities and catalogues.`,
    `- [XML Sitemap](${SITE_URL}/sitemap.xml): Canonical trilingual sitemap of all public URLs.`,
    ...(data.magazinePublished
      ? data.magazineIssues.map(
          (i) =>
            `- [Qscience ${i.number} Markdown & PDF](${SITE_URL}/qscience/${i.id}.md): Full article index and [PDF](${SITE_URL}${i.pdfUrl}) for Qscience Issue ${i.number}.`,
        )
      : []),
    '',
  ].join('\n');
}

function generateLlmsFullTxt(data) {
  const sections = [
    '# Quanta Scientific Club — Trilingual Knowledge Base (EN / FR / AR)',
    '',
    `- **Canonical Website (EN / FR / AR):** ${SITE_URL}/ · ${SITE_URL}/fr · ${SITE_URL}/ar`,
    '- **Names & Aliases:** Quanta Scientific Club · Club Scientifique Quanta · Quanta Club · نادي كوانتا العلمي · نادي كوانتا',
    '- **Founded:** 16 April 2022 (Science Day / يوم العلم، 16 أفريل 2022)',
    '- **University & Faculty (EN):** Faculty of Sciences, University of Algiers 1 Benyoucef Benkhedda (Fac Centrale), 2 Rue Didouche Mourad, Algiers 16000, Algeria',
    '- **Université & Faculté (FR):** Faculté des Sciences, Université d’Alger 1 Benyoucef Benkhedda, 2 rue Didouche Mourad, Alger',
    '- **الجامعة والكلية (AR):** كلية العلوم، جامعة الجزائر 1 بن يوسف بن خدة (الكلية المركزية)، 2 شارع ديدوش مراد، الجزائر',
    '- **Topics & Discovery:** Algerian university student scientific clubs (النوادي العلمية في جامعة الجزائر 1 · clubs scientifiques Alger), Astronomy & Astrophysics (CRAAG), AI & Computer Science, Cybersecurity CTF, Mathematics, Biology, Chemistry, Health Sciences, Civic Software, Scientific Journalism.',
    `- **Email:** ${data.club.email}`,
    `- **Social Links:** ${data.club.socials.map((s) => `${s.label} (${s.url})`).join(' | ')}`,
    '',
    '## Key Numbers',
    '',
    ...data.stats.map((s) => `- **${s.prefix}${s.value}** ${s.label.en} / ${s.label.fr} / ${s.label.ar}`),
    '',
    '## Five Academic Seasons (2022–2027)',
    '',
    ...data.seasons.map(
      (s) => `- **${s.id} — ${s.name.en} / ${s.name.fr} / ${s.name.ar}** (${s.countLabel.en}): ${s.text.en}`,
    ),
    '',
    '## Six Operating Departments',
    '',
    ...data.departments.map(
      (d) => `- **${d.code} · ${d.title.en} / ${d.title.fr} / ${d.title.ar}** (Lead: ${d.lead}): ${d.role.en}`,
    ),
    '',
    '## Six Scientific Divisions',
    '',
    ...data.scientificTeams.map((t) => `- ${t.en} / ${t.fr} / ${t.ar}`),
    '',
    '## Executive Board',
    '',
    ...data.executiveBoard.map(
      (m) =>
        `- **${m.name}** — ${m.role.en} / ${m.role.fr} / ${m.role.ar} (${m.department.en}, ${m.field}) · ${SITE_URL}/team/${m.id}`,
    ),
    '',
    '## Quanta Lab Software Projects',
    '',
    ...data.projects.flatMap((p) => [
      `### ${p.name} (${p.nameAr}, ${p.year}) — ${SITE_URL}/lab/${p.slug}`,
      `- **Category (EN/FR/AR):** ${p.kicker.en} / ${p.kicker.fr} / ${p.kicker.ar}`,
      `- **Status:** ${p.status.en}`,
      p.liveUrl ? `- **Live URL:** ${p.liveUrl}` : '',
      p.download ? `- **Windows Release:** v${p.download.version} (${p.download.platform}, ${p.download.size})` : '',
      p.playUrl ? `- **Browser Play Path:** ${SITE_URL}${p.playUrl}` : '',
      `- **Summary (EN):** ${p.tagline.en}`,
      `- **Résumé (FR):** ${p.tagline.fr}`,
      `- **الملخص (AR):** ${p.tagline.ar}`,
      `- **Story:** ${p.goal.en}`,
      `- **Key Metrics:** ${p.numbers.map((n) => `${n.value} ${n.label.en}`).join(' · ')}`,
      `- **Tech Stack:** ${(p.stack || []).join(', ')}`,
      '',
    ]),
    '## Qscience Student Science Magazine',
    '',
    data.magazinePublished
      ? data.magazineIssues.map((i) => generateIssueMarkdown(i)).join('\n')
      : `Status: Coming soon at ${SITE_URL}/qscience. Student-authored interdisciplinary magazine spanning physics, mathematics, chemistry, biology, computer science, architecture, and interviews with Algerian researchers at University of Algiers 1 and CRAAG.`,
    '',
    '## Commitments & Onboarding Charter',
    '',
    ...data.commitments.map((c) => `- **${c.en[0]}** (${c.fr[0]} / ${c.ar[0]}): ${c.en[1]}`),
    '',
    '## Institutional Partners, Companies & Student Clubs',
    '',
    ...data.partners.map((p) => `- ${p.name} (${p.group})`),
    '',
    `## Complete Activities Archive (${data.activities.length} Recorded Events)`,
    '',
    ...data.activities.map((a) => {
      const sum = a.summary?.en ? `: ${a.summary.en}` : '';
      const hl = a.highlights?.length ? ` Highlights: ${a.highlights.map((h) => h.en).join('; ')}.` : '';
      return `- **${a.date}** [${a.type}${a.season ? ` · ${a.season}` : ''}] **${a.title.en}** | ${a.title.fr} | ${a.title.ar} — *${a.place.en}*${sum}${hl} (${SITE_URL}/activities/${a.id})`;
    }),
    '',
  ];
  return sections.filter((l) => l !== undefined).join('\n');
}

function generateAiKnowledgeJson(data, todayIso) {
  return JSON.stringify(
    {
      generatedAt: todayIso,
      siteUrl: SITE_URL,
      editions: { en: `${SITE_URL}/`, fr: `${SITE_URL}/fr`, ar: `${SITE_URL}/ar` },
      organization: {
        name: 'Quanta Scientific Club',
        nameFr: 'Club Scientifique Quanta',
        nameAr: 'نادي كوانتا العلمي',
        aliases: ['Quanta', 'Quanta Club', 'Quanta Club DZ', 'نادي كوانتا'],
        founded: data.club.foundedIso,
        institution: {
          en: 'Faculty of Sciences, University of Algiers 1 Benyoucef Benkhedda',
          fr: 'Faculté des Sciences, Université d’Alger 1 Benyoucef Benkhedda',
          ar: 'كلية العلوم، جامعة الجزائر 1 بن يوسف بن خدة',
        },
        address: '2 Rue Didouche Mourad, Fac Centrale, Algiers 16000, Algeria',
        email: data.club.email,
        socials: data.club.socials,
      },
      stats: data.stats,
      seasons: data.seasons,
      departments: data.departments,
      scientificTeams: data.scientificTeams,
      executiveBoard: data.executiveBoard.map((m) => ({
        ...m,
        url: `${SITE_URL}/team/${m.id}`,
      })),
      projects: data.projects.map((p) => ({
        slug: p.slug,
        name: p.name,
        year: p.year,
        liveUrl: p.liveUrl,
        url: `${SITE_URL}/lab/${p.slug}`,
        kicker: p.kicker,
        status: p.status,
        tagline: p.tagline,
        goal: p.goal,
        numbers: p.numbers,
        features: p.features,
        stack: p.stack,
      })),
      qscience: {
        published: data.magazinePublished,
        url: `${SITE_URL}/qscience`,
        issues: data.magazinePublished
          ? data.magazineIssues.map((i) => ({
              id: i.id,
              number: i.number,
              date: i.date,
              theme: i.theme,
              headline: i.headline,
              about: i.about,
              editorial: i.editorial,
              editorialBy: i.editorialBy,
              pdfUrl: `${SITE_URL}${i.pdfUrl}`,
              markdownUrl: `${SITE_URL}/qscience/${i.id}.md`,
              metrics: i.metrics,
              articles: i.articles,
              interviews: i.interviews,
              editorialBoard: i.editorialBoard,
            }))
          : [],
      },
      partners: data.partners,
      activitiesCount: data.activities.length,
      activities: data.activities.map((a) => ({
        id: a.id,
        date: a.date,
        season: a.season,
        type: a.type,
        series: a.series || null,
        title: a.title,
        place: a.place,
        summary: a.summary,
        highlights: a.highlights,
        url: `${SITE_URL}/activities/${a.id}`,
      })),
    },
    null,
    2,
  );
}

const NAV_LABELS = {
  en: ['Home', 'Activities', 'Quanta Lab', 'Qscience', 'Executive Board', 'Join Quanta'],
  fr: ['Accueil', 'Activités', 'Quanta Lab', 'Qscience', 'Équipe', 'Rejoindre'],
  ar: ['الرئيسية', 'النشاطات', 'مختبر كوانتا', 'Qscience', 'الفريق', 'انضم إلى كوانتا'],
};

function buildStaticRootHtml(routePath, data, lang = 'en') {
  const prefix = lang === 'en' ? '' : `/${lang}`;
  const { basePath } = parseLocalizedPath(routePath);
  const labels = NAV_LABELS[lang] || NAV_LABELS.en;
  const links = ['/', '/activities', '/lab', '/qscience', '/team', '/join'];
  const nav = links
    .map((bp, idx) => {
      const href = prefix ? (bp === '/' ? prefix : `${prefix}${bp}`) : bp;
      return `<a href="${href}">${escHtml(labels[idx])}</a>`;
    })
    .join(' · ');

  const langNav = [
    ['en', lang === 'ar' ? 'EN' : 'English', basePath],
    ['fr', lang === 'ar' ? 'FR' : 'Français', basePath === '/' ? '/fr' : `/fr${basePath}`],
    ['ar', lang === 'ar' ? 'العربية' : 'AR', basePath === '/' ? '/ar' : `/ar${basePath}`],
  ]
    .map(([l, label, href]) => `<a href="${href}" lang="${l}">${escHtml(label)}</a>`)
    .join(' · ');

  const pickL = (v) => (typeof v === 'string' ? v : v?.[lang] || v?.en || '');
  let body = '';

  if (basePath === '/') {
    if (lang === 'ar') {
      body = `
        <h1>نادي كوانتا العلمي — كلية العلوم، جامعة الجزائر 1 بن يوسف بن خدة</h1>
        <p>النادي العلمي الطلابي الرائد بكلية العلوم، جامعة الجزائر 1 (الكلية المركزية، تأسس يوم العلم 16 أفريل 2022). يجمع أكثر من 201 طالباً وطالبة عبر ست فرق علمية وستة أقسام، مع أكثر من 150 نشاطاً علمياً، ومختبر كوانتا للبرمجيات، ومجلة Qscience.</p>
        <section><h2>مختبر كوانتا — مشاريع طلابية مفتوحة</h2><ul>${data.projects
          .map((p) => `<li><a href="${prefix}/lab/${escHtml(p.slug)}"><strong>${escHtml(p.name)}</strong></a> — ${escHtml(pickL(p.tagline))}</li>`)
          .join('')}</ul></section>
        <section><h2>أحدث النشاطات العلمية بجامعة الجزائر 1</h2><ul>${data.activities
          .slice(0, 12)
          .map((a) => `<li><a href="${prefix}/activities/${escHtml(a.id)}">${escHtml(a.date)} · ${escHtml(pickL(a.title))}</a></li>`)
          .join('')}</ul></section>`;
    } else if (lang === 'fr') {
      body = `
        <h1>Club Scientifique Quanta — Faculté des Sciences, Université d’Alger 1</h1>
        <p>Club scientifique étudiant de la Faculté des Sciences, Université d’Alger 1 Benyoucef Benkhedda (Fac Centrale, fondé le 16 avril 2022). +201 membres actifs, 6 départements, 6 équipes STEM, +150 activités scientifiques, Quanta Lab et le magazine Qscience.</p>
        <section><h2>Quanta Lab — Projets numériques étudiants</h2><ul>${data.projects
          .map((p) => `<li><a href="${prefix}/lab/${escHtml(p.slug)}"><strong>${escHtml(p.name)}</strong></a> — ${escHtml(pickL(p.tagline))}</li>`)
          .join('')}</ul></section>
        <section><h2>Dernières activités scientifiques</h2><ul>${data.activities
          .slice(0, 12)
          .map((a) => `<li><a href="${prefix}/activities/${escHtml(a.id)}">${escHtml(a.date)} · ${escHtml(pickL(a.title))}</a></li>`)
          .join('')}</ul></section>`;
    } else {
      body = `
        <h1>Quanta Scientific Club — Faculty of Sciences, University of Algiers 1</h1>
        <p>Student science club of the Faculty of Sciences, University of Algiers 1 Benyoucef Benkhedda (Fac Centrale, founded 16 April 2022). +201 members across six operating departments and six STEM divisions, 150+ activities, Quanta Lab software tools, and Qscience magazine.</p>
        <section><h2>Quanta Lab Projects</h2><ul>${data.projects
          .map((p) => `<li><a href="/lab/${escHtml(p.slug)}"><strong>${escHtml(p.name)}</strong></a> — ${escHtml(p.tagline.en)}</li>`)
          .join('')}</ul></section>
        <section><h2>Latest Activities at University of Algiers 1</h2><ul>${data.activities
          .slice(0, 12)
          .map((a) => `<li><a href="/activities/${escHtml(a.id)}">${escHtml(a.date)} · ${escHtml(a.title.en)}</a></li>`)
          .join('')}</ul></section>`;
    }
  } else if (basePath === '/activities') {
    body = `
      <h1>${escHtml(lang === 'ar' ? 'أرشيف النشاطات العلمية (2023–2026)' : lang === 'fr' ? 'Archives des activités scientifiques (2023–2026)' : 'Quanta Scientific Activities Archive (2023–2026)')}</h1>
      <p>${data.activities.length} STEM events, talks, workshops, camps, and competitions at Faculty of Sciences, University of Algiers 1.</p>
      <ul>${data.activities
        .map(
          (a) =>
            `<li><a href="${prefix}/activities/${escHtml(a.id)}">${escHtml(a.date)} — ${escHtml(pickL(a.title))}</a> (${escHtml(pickL(a.place))}): ${escHtml(pickL(a.summary))}</li>`,
        )
        .join('')}</ul>`;
  } else if (basePath.startsWith('/activities/')) {
    const a = data.activities.find((x) => `/activities/${x.id}` === basePath);
    body = a
      ? `<h1>${escHtml(pickL(a.title))}</h1><p>${escHtml(a.date)} · ${escHtml(pickL(a.place))}</p><p>${escHtml(pickL(a.summary))}</p>`
      : '<h1>Activity</h1>';
  } else if (basePath === '/lab') {
    body = `
      <h1>${escHtml(lang === 'ar' ? 'مختبر كوانتا — برمجيات وأدوات طلابية' : lang === 'fr' ? 'Quanta Lab — Logiciels étudiants' : 'Quanta Lab — Open Student Software')}</h1>
      <ul>${data.projects
        .map((p) => `<li><a href="${prefix}/lab/${escHtml(p.slug)}"><strong>${escHtml(p.name)}</strong></a> (${escHtml(p.year)}): ${escHtml(pickL(p.tagline))}</li>`)
        .join('')}</ul>`;
  } else if (basePath.startsWith('/lab/')) {
    const p = data.projects.find((x) => `/lab/${x.slug}` === basePath);
    body = p
      ? `<h1>${escHtml(p.name)} — ${escHtml(pickL(p.kicker))}</h1><p>${escHtml(pickL(p.tagline))}</p><p>${escHtml(pickL(p.goal))}</p><ul>${p.features
          .map((f) => `<li><strong>${escHtml(pickL(f.title))}:</strong> ${escHtml(pickL(f.text))}</li>`)
          .join('')}</ul>`
      : '<h1>Quanta Lab Project</h1>';
  } else if (basePath === '/qscience') {
    if (!data.magazinePublished) {
      body = `<h1>Qscience — ${escHtml(lang === 'ar' ? 'مجلة علمية طلابية (قريباً)' : lang === 'fr' ? 'Magazine scientifique étudiant (bientôt)' : 'Student Science Magazine (Coming Soon)')}</h1><p>${escHtml(lang === 'ar' ? 'مجلة Qscience الطلابية بكلية العلوم، جامعة الجزائر 1 بن يوسف بن خدة — قيد التحضير النهائي.' : lang === 'fr' ? 'Qscience, magazine scientifique étudiant de la Faculté des Sciences, Université d’Alger 1 — bientôt disponible.' : 'Qscience, Quanta’s multilingual student science magazine at Faculty of Sciences, University of Algiers 1 — coming soon.')}</p>`;
    } else {
      const i = data.magazineIssues[0];
      body = `<h1>Qscience ${escHtml(i.number)} — ${escHtml(pickL(i.theme))}</h1><p>${escHtml(pickL(i.headline))}</p><p>${escHtml(pickL(i.about))}</p><p><a href="${escHtml(i.pdfUrl)}">PDF</a> · <a href="${escHtml(QSCIENCE_ISSUE02_FORM_URL)}">Write for Issue 02</a> · <a href="/qscience/${escHtml(i.id)}.md">Markdown Index</a></p><ul>${i.articles
        .map((a) => `<li>p. ${escHtml(a.page)} — ${escHtml(pickL(a.title))} (${escHtml(a.author)})</li>`)
        .join('')}</ul>`;
    }
  } else if (basePath === '/team') {
    body = `
      <h1>${escHtml(lang === 'ar' ? 'المكتب التنفيذي والأقسام والفرق العلمية — نادي كوانتا' : lang === 'fr' ? 'Bureau exécutif, départements et équipes STEM — Quanta Alger 1' : 'Quanta Executive Board, Departments & Science Teams')}</h1>
      <ul>${data.executiveBoard
        .map((m) => `<li><a href="${prefix}/team/${escHtml(m.id)}"><strong>${escHtml(m.name)}</strong></a> — ${escHtml(pickL(m.role))} (${escHtml(m.field)})</li>`)
        .join('')}</ul>
      <ul>${data.departments
        .map((d) => `<li><strong>${escHtml(d.code)} ${escHtml(pickL(d.title))}</strong> — ${escHtml(d.lead)}: ${escHtml(pickL(d.role))}</li>`)
        .join('')}</ul>`;
  } else if (basePath.startsWith('/team/')) {
    const m = data.executiveBoard.find((x) => `/team/${x.id}` === basePath);
    body = m
      ? `<h1>${escHtml(m.name)}</h1><p>${escHtml(pickL(m.role))} · ${escHtml(pickL(m.department))} · ${escHtml(m.field)}</p>`
      : '<h1>Team Member</h1>';
  } else if (basePath === '/join') {
    body = `
      <h1>${escHtml(lang === 'ar' ? 'انضم إلى نادي كوانتا العلمي — جامعة الجزائر 1' : lang === 'fr' ? 'Rejoindre le Club Scientifique Quanta — Université d’Alger 1' : 'Join Quanta Scientific Club — University of Algiers 1')}</h1>
      <p>${escHtml(lang === 'ar' ? 'مفتوح لطلبة كلية العلوم بجامعة الجزائر 1 بن يوسف بن خدة عبر ستة أقسام وست فرق علمية.' : lang === 'fr' ? 'Ouvert aux étudiants de la Faculté des Sciences, Université d’Alger 1 à travers 6 départements et 6 équipes scientifiques.' : 'Open to students at the Faculty of Sciences, University of Algiers 1 Benyoucef Benkhedda across six departments and six scientific divisions.')} (${escHtml(data.club.email)})</p>`;
  }

  const bootFooter = lang === 'ar'
    ? '© 2022–2026 نادي كوانتا العلمي · كلية العلوم، جامعة الجزائر 1 بن يوسف بن خدة'
    : lang === 'fr'
      ? '© 2022–2026 Club Scientifique Quanta · Faculté des Sciences, Université d’Alger 1 Benyoucef Benkhedda'
      : '© 2022–2026 Quanta Scientific Club · Faculty of Sciences, University of Algiers 1 Benyoucef Benkhedda';

  return `<div class="seo-boot"><header><nav aria-label="Main">${nav}</nav><nav aria-label="Languages">${langNav}</nav></header><main>${body}</main><footer><p>${escHtml(bootFooter)} · <a href="/llms.txt">llms.txt</a> · <a href="/sitemap.xml">sitemap.xml</a></p></footer></div>`;
}

function renderHtmlForRoute(templateHtml, routePath, data) {
  const { pathLang, basePath } = parseLocalizedPath(routePath);
  const lang = pathLang || 'en';
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const meta = getRouteMeta(routePath, lang, data.activities);
  let html = templateHtml;

  if (basePath === '/') {
    html = html.replace(
      '<meta property="og:type"',
      () =>
        `<link rel="preload" as="image" imagesrcset="/opt/images/sidifredj-720w.webp 720w, /opt/images/sidifredj-1080w.webp 1080w, /images/sidifredj.webp 1440w" imagesizes="100vw" href="/images/sidifredj.webp" type="image/webp" fetchpriority="high" />\n\n    <meta property="og:type"`,
    );
  }

  html = html.replace(
    /<html\s+lang="[^"]*"\s+dir="[^"]*">/,
    () => `<html lang="${lang}" dir="${dir}">`,
  );
  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escHtml(meta.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    () => `<meta name="description" content="${escHtml(meta.description)}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    () => `<link rel="canonical" href="${escHtml(meta.canonical)}" />`,
  );

  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="en"\s+href="[^"]*"\s*\/>/,
    () => `<link rel="alternate" hreflang="en" href="${escHtml(meta.hreflangs.en)}" />`,
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="fr"\s+href="[^"]*"\s*\/>/,
    () => `<link rel="alternate" hreflang="fr" href="${escHtml(meta.hreflangs.fr)}" />`,
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="ar"\s+href="[^"]*"\s*\/>/,
    () => `<link rel="alternate" hreflang="ar" href="${escHtml(meta.hreflangs.ar)}" />`,
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/>/,
    () => `<link rel="alternate" hreflang="x-default" href="${escHtml(meta.hreflangs.xDefault)}" />`,
  );

  const metaSwaps = [
    ['property', 'og:type', meta.ogType],
    ['property', 'og:url', meta.canonical],
    ['property', 'og:locale', OG_LOCALES[lang] || 'en_US'],
    ['property', 'og:title', meta.title],
    ['property', 'og:description', meta.description],
    ['property', 'og:image', meta.ogImage],
    ['property', 'og:image:alt', meta.ogImageAlt],
    ['name', 'twitter:title', meta.title],
    ['name', 'twitter:description', meta.description],
    ['name', 'twitter:image', meta.ogImage],
    ['name', 'twitter:image:alt', meta.ogImageAlt],
  ];
  for (const [attr, key, val] of metaSwaps) {
    const re = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*\\/>`);
    html = html.replace(re, () => `<meta ${attr}="${key}" content="${escHtml(val)}" />`);
  }

  const scholarHtml = (meta.scholarMeta || [])
    .map(
      ({ name, content }) =>
        `    <meta name="${escHtml(name)}" content="${escHtml(content)}" data-quanta-scholar="1" />`,
    )
    .join('\n');
  if (scholarHtml) {
    html = html.replace(
      '<script id="quanta-ld-json"',
      () => `${scholarHtml}\n    <script id="quanta-ld-json"`,
    );
  }

  html = html.replace(
    /<script\s+id="quanta-ld-json"\s+type="application\/ld\+json">[\s\S]*?<\/script>/,
    () => `<script id="quanta-ld-json" type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>`,
  );

  html = html.replace(
    '<div id="root"></div>',
    () => `<div id="root">${buildStaticRootHtml(routePath, data, lang)}</div>`,
  );
  return html;
}

function syncVercelMagazineHeaders(magazinePublished) {
  const vercelPath = path.join(ROOT, 'vercel.json');
  if (!fs.existsSync(vercelPath)) return;
  const vercel = JSON.parse(fs.readFileSync(vercelPath, 'utf8'));
  const targetVal = magazinePublished
    ? 'index, follow, max-snippet:-1, max-image-preview:large'
    : 'noindex, nofollow';
  const entry = (vercel.headers || []).find((h) => h.source === '/downloads/Qscience_01_Preview.pdf');
  const headerObj = entry?.headers?.find((h) => h.key === 'X-Robots-Tag');
  if (headerObj && headerObj.value !== targetVal) {
    headerObj.value = targetVal;
    fs.writeFileSync(vercelPath, `${JSON.stringify(vercel, null, 2)}\n`, 'utf8');
  }
}

function main() {
  const data = buildFullSummaryData(ACTIVITIES);
  const todayIso = new Date().toISOString().slice(0, 10);

  syncVercelMagazineHeaders(data.magazinePublished);
  writePublicAndDist('robots.txt', generateRobotsTxt(data));
  writePublicAndDist('sitemap.xml', generateSitemapXml(data, todayIso));
  writePublicAndDist('llms.txt', generateLlmsTxt(data));
  writePublicAndDist('llms-full.txt', generateLlmsFullTxt(data));
  writePublicAndDist('ai-knowledge.json', generateAiKnowledgeJson(data, todayIso));

  if (data.magazinePublished) {
    for (const issue of data.magazineIssues) {
      writePublicAndDist(`qscience/${issue.id}.md`, generateIssueMarkdown(issue));
    }
  }

  const distIndexPath = path.join(DIST_DIR, 'index.html');
  if (fs.existsSync(distIndexPath)) {
    const templateHtml = fs.readFileSync(distIndexPath, 'utf8');
    const core = getCoreRoutes(data);
    const allRoutes = [
      ...core,
      ...core.map((bp) => (bp === '/' ? '/fr' : `/fr${bp}`)),
      ...core.map((bp) => (bp === '/' ? '/ar' : `/ar${bp}`)),
    ];

    for (const rt of allRoutes) {
      const html = renderHtmlForRoute(templateHtml, rt, data);
      const outPath =
        rt === '/'
          ? distIndexPath
          : path.join(DIST_DIR, `${rt.slice(1)}.html`);
      ensureDir(path.dirname(outPath));
      fs.writeFileSync(outPath, html, 'utf8');
    }
    console.log(
      `Generated trilingual SEO + AI assets & pre-rendered ${allRoutes.length} routes in dist/ (EN/FR/AR, magazinePublished=${data.magazinePublished}).`,
    );
  } else {
    console.log('Generated public SEO + AI assets (dist/index.html not built yet).');
  }
}

main();
