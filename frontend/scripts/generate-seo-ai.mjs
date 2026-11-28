import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildFullSummaryData,
  getRouteMeta,
  OG_LOCALES,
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

function generateRobotsTxt() {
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

  const allowBlock = [
    'Allow: /',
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
  ].join('\n');

  const lines = [
    '# Quanta Scientific Club — Search & AI Retrieval Crawler Policy',
    '# Official host: https://quantaclubdz.com',
    '# We welcome search engines, academic indexers, and AI search/answer assistants',
    '# across all public club pages, projects, activities, and published Qscience magazine PDFs.',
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
  const entries = [
    { path: '/', lastmod: latestActDate, priority: '1.0', changefreq: 'weekly', i18n: true },
    { path: '/activities', lastmod: latestActDate, priority: '0.9', changefreq: 'weekly', i18n: true },
    { path: '/lab', lastmod: todayIso, priority: '0.9', changefreq: 'monthly', i18n: true },
    { path: '/qscience', lastmod: todayIso, priority: '0.85', changefreq: 'weekly', i18n: true },
    { path: '/team', lastmod: todayIso, priority: '0.8', changefreq: 'monthly', i18n: true },
    { path: '/join', lastmod: todayIso, priority: '0.85', changefreq: 'monthly', i18n: true },
    ...data.projects.map((p) => ({
      path: `/lab/${p.slug}`,
      lastmod: `${p.year}-01-01`,
      priority: '0.85',
      changefreq: 'monthly',
      i18n: true,
    })),
    ...data.activities.map((a) => ({
      path: `/activities/${a.id}`,
      lastmod: a.date || latestActDate,
      priority: '0.75',
      changefreq: 'yearly',
      i18n: true,
    })),
    ...data.executiveBoard.map((m) => ({
      path: `/team/${m.id}`,
      lastmod: todayIso,
      priority: '0.7',
      changefreq: 'monthly',
      i18n: true,
    })),
  ];

  if (data.magazinePublished) {
    for (const issue of data.magazineIssues) {
      entries.push({
        path: `/qscience/${issue.id}.md`,
        lastmod: todayIso,
        priority: '0.8',
        changefreq: 'monthly',
        i18n: false,
      });
      if (issue.pdfUrl) {
        entries.push({
          path: issue.pdfUrl,
          lastmod: todayIso,
          priority: '0.85',
          changefreq: 'monthly',
          i18n: false,
        });
      }
    }
  }

  const urlsXml = entries
    .map((e) => {
      const loc = `${SITE_URL}${e.path}`;
      const hreflangs = e.i18n
        ? ['en', 'fr', 'ar']
            .map(
              (l) =>
                `    <xhtml:link rel="alternate" hreflang="${l}" href="${escXml(`${loc}?lang=${l}`)}" />`,
            )
            .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${escXml(loc)}" />`)
            .join('\n')
        : '';
      return [
        '  <url>',
        `    <loc>${escXml(loc)}</loc>`,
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
    `- **Publisher:** Quanta Scientific Club, Faculty of Sciences, University of Algiers 1`,
    issue.pdfUrl ? `- **Full PDF:** ${SITE_URL}${issue.pdfUrl}` : '',
    `- **Canonical Web Page:** ${SITE_URL}/qscience`,
    '',
    '## About the Magazine',
    '',
    issue.about.en,
    '',
    `> Arabic: ${issue.about.ar}`,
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
    '# Quanta Scientific Club (نادي كوانتا العلمي)',
    '',
    '> Official website of Quanta Scientific Club at the Faculty of Sciences, University of Algiers 1 Benyoucef Benkhedda (founded on Science Day, 16 April 2022). Quanta builds student-led open software tools, hosts 150+ scientific talks, workshops, STEM summer camps, and astronomy events, and publishes Qscience.',
    '',
    '## Key Pages',
    '',
    `- [Home](${SITE_URL}/): Overview, Season 05 flagship cover, live activity count, five seasons, Quanta Lab showcase, Qscience magazine, executive board, and partners.`,
    `- [Activities Archive](${SITE_URL}/activities): Searchable catalogue of ${data.activities.length} scientific activities from 2023 to 2026 across 6 tracks.`,
    `- [Quanta Lab](${SITE_URL}/lab): Five digital tools engineered by club members for civic relief, campus navigation, ecology, club operations, and motion-controlled STEM.`,
    qscienceLine,
    `- [Executive Board & Departments](${SITE_URL}/team): Leadership roster, 6 operating departments, and 6 specialized science teams.`,
    `- [Join Quanta](${SITE_URL}/join): Live recruitment status, 3-session induction roadmap, member commitments, and charter.`,
    '',
    '## Quanta Lab Projects',
    '',
    ...data.projects.map(
      (p) => `- [${p.name}](${SITE_URL}/lab/${p.slug}): ${p.kicker.en} — ${p.tagline.en}`,
    ),
    '',
    '## Machine-Readable Endpoints',
    '',
    `- [Full Knowledge Base (Markdown)](${SITE_URL}/llms-full.txt): Complete plain-text knowledge export of all club seasons, activities, software tools, team, partners, and published magazine articles.`,
    `- [Structured Knowledge Graph (JSON)](${SITE_URL}/ai-knowledge.json): Programmatic JSON feed of Quanta entities and catalogues.`,
    `- [XML Sitemap](${SITE_URL}/sitemap.xml): Canonical bilingual/trilingual sitemap of all public URLs.`,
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
    '# Quanta Scientific Club — Complete Knowledge Base',
    '',
    `- **Canonical Website:** ${SITE_URL}`,
    `- **Arabic Name:** نادي كوانتا العلمي`,
    `- **French Name:** Club Scientifique Quanta`,
    `- **Founded:** 16 April 2022 (Science Day, Algiers)`,
    `- **Institution:** Faculty of Sciences, University of Algiers 1 Benyoucef Benkhedda, 2 Rue Didouche Mourad, Algiers, Algeria`,
    `- **Email:** ${data.club.email}`,
    `- **Languages:** English (EN), French (FR), Arabic (AR RTL)`,
    `- **Social Links:** ${data.club.socials.map((s) => `${s.label} (${s.url})`).join(' | ')}`,
    '',
    '## Key Numbers',
    '',
    ...data.stats.map((s) => `- **${s.prefix}${s.value}** ${s.label.en}`),
    '',
    '## Five Academic Seasons (2022–2027)',
    '',
    ...data.seasons.map(
      (s) => `- **${s.id} — ${s.name.en}** (${s.countLabel.en}): ${s.text.en}`,
    ),
    '',
    '## Six Operating Departments',
    '',
    ...data.departments.map(
      (d) => `- **${d.code} · ${d.title.en}** (Lead: ${d.lead}): ${d.role.en}`,
    ),
    '',
    '## Six Scientific Divisions',
    '',
    ...data.scientificTeams.map((t) => `- ${t.en} (${t.fr} / ${t.ar})`),
    '',
    '## Executive Board',
    '',
    ...data.executiveBoard.map(
      (m) =>
        `- **${m.name}** — ${m.role.en} (${m.department.en}, ${m.field}) · Profile: ${SITE_URL}/team/${m.id}`,
    ),
    '',
    '## Quanta Lab Software Projects',
    '',
    ...data.projects.flatMap((p) => [
      `### ${p.name} (${p.year}) — ${SITE_URL}/lab/${p.slug}`,
      `- **Category:** ${p.kicker.en}`,
      `- **Status:** ${p.status.en}`,
      p.liveUrl ? `- **Live URL:** ${p.liveUrl}` : '',
      p.download ? `- **Windows Release:** v${p.download.version} (${p.download.platform}, ${p.download.size})` : '',
      p.playUrl ? `- **Browser Play Path:** ${SITE_URL}${p.playUrl}` : '',
      `- **Summary:** ${p.tagline.en}`,
      `- **Mission & Story:** ${p.goal.en}`,
      `- **Key Metrics:** ${p.numbers.map((n) => `${n.value} ${n.label.en}`).join(' · ')}`,
      `- **Core Capabilities:** ${p.features.map((f) => `${f.title.en}: ${f.text.en}`).join(' | ')}`,
      `- **Tech Stack:** ${(p.stack || []).join(', ')}`,
      '',
    ]),
    '## Qscience Student Science Magazine',
    '',
    data.magazinePublished
      ? data.magazineIssues.map((i) => generateIssueMarkdown(i)).join('\n')
      : 'Status: Coming soon at https://quantaclubdz.com/qscience. Student-authored interdisciplinary magazine spanning physics, mathematics, chemistry, biology, computer science, architecture, and interviews with Algerian researchers at University of Algiers 1 and CRAAG.',
    '',
    '## Commitments & Onboarding Charter',
    '',
    ...data.commitments.map((c) => `- **${c.en[0]}:** ${c.en[1]}`),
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
      return `- **${a.date}** [${a.type}${a.season ? ` · ${a.season}` : ''}] **${a.title.en}** — *${a.place.en}*${sum}${hl} (${SITE_URL}/activities/${a.id})`;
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
      organization: {
        name: 'Quanta Scientific Club',
        nameAr: 'نادي كوانتا العلمي',
        founded: data.club.foundedIso,
        institution: 'Faculty of Sciences, University of Algiers 1 Benyoucef Benkhedda',
        address: '2 Rue Didouche Mourad, Algiers, Algeria',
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

function buildStaticRootHtml(routePath, data) {
  const nav = [
    ['/', 'Home'],
    ['/activities', 'Activities'],
    ['/lab', 'Quanta Lab'],
    ['/qscience', 'Qscience'],
    ['/team', 'Executive Board'],
    ['/join', 'Join Quanta'],
  ]
    .map(([href, label]) => `<a href="${href}">${escHtml(label)}</a>`)
    .join(' · ');

  let body = '';
  if (routePath === '/') {
    body = `
      <h1>Quanta Scientific Club — Season 05 (2026–2027)</h1>
      <p>Student science club of the Faculty of Sciences, University of Algiers 1 Benyoucef Benkhedda (founded 16 April 2022). +201 members, 150+ activities, 2,500+ annual participants, six operating departments, and six scientific divisions.</p>
      <section><h2>Quanta Lab Projects</h2><ul>${data.projects
        .map((p) => `<li><a href="/lab/${escHtml(p.slug)}"><strong>${escHtml(p.name)}</strong></a> — ${escHtml(p.tagline.en)}</li>`)
        .join('')}</ul></section>
      <section><h2>Latest Activities</h2><ul>${data.activities
        .slice(0, 12)
        .map((a) => `<li><a href="/activities/${escHtml(a.id)}">${escHtml(a.date)} · ${escHtml(a.title.en)}</a></li>`)
        .join('')}</ul></section>`;
  } else if (routePath === '/activities') {
    body = `
      <h1>Quanta Scientific Activities Archive (2023–2026)</h1>
      <p>${data.activities.length} talks, workshops, STEM summer camps, astronomy sessions, and cybersecurity events at University of Algiers 1.</p>
      <ul>${data.activities
        .map(
          (a) =>
            `<li><a href="/activities/${escHtml(a.id)}">${escHtml(a.date)} — ${escHtml(a.title.en)}</a> (${escHtml(a.place.en)}): ${escHtml(a.summary?.en || '')}</li>`,
        )
        .join('')}</ul>`;
  } else if (routePath.startsWith('/activities/')) {
    const a = data.activities.find((x) => `/activities/${x.id}` === routePath);
    body = a
      ? `<h1>${escHtml(a.title.en)}</h1><p>${escHtml(a.date)} · ${escHtml(a.place.en)}</p><p>${escHtml(a.summary?.en || '')}</p><p dir="rtl" lang="ar">${escHtml(a.title.ar)} — ${escHtml(a.summary?.ar || '')}</p>`
      : '<h1>Activity</h1>';
  } else if (routePath === '/lab') {
    body = `
      <h1>Quanta Lab — Open Student Software</h1>
      <ul>${data.projects
        .map((p) => `<li><a href="/lab/${escHtml(p.slug)}"><strong>${escHtml(p.name)}</strong></a> (${escHtml(p.year)}): ${escHtml(p.tagline.en)}</li>`)
        .join('')}</ul>`;
  } else if (routePath.startsWith('/lab/')) {
    const p = data.projects.find((x) => `/lab/${x.slug}` === routePath);
    body = p
      ? `<h1>${escHtml(p.name)} — ${escHtml(p.kicker.en)}</h1><p>${escHtml(p.tagline.en)}</p><p>${escHtml(p.goal.en)}</p><ul>${p.features
          .map((f) => `<li><strong>${escHtml(f.title.en)}:</strong> ${escHtml(f.text.en)}</li>`)
          .join('')}</ul>`
      : '<h1>Quanta Lab Project</h1>';
  } else if (routePath === '/qscience') {
    if (!data.magazinePublished) {
      body = `<h1>Qscience — Student Science Magazine</h1><p>Coming soon at the Faculty of Sciences, University of Algiers 1. Written by students and reviewed with Algerian researchers.</p>`;
    } else {
      const i = data.magazineIssues[0];
      body = `<h1>Qscience Issue ${escHtml(i.number)} — ${escHtml(i.theme.en)}</h1><p>${escHtml(i.headline.en)}</p><p>${escHtml(i.about.en)}</p><p><a href="${escHtml(i.pdfUrl)}">Download PDF</a> · <a href="/qscience/${escHtml(i.id)}.md">Read Full Index (Markdown)</a></p><ul>${i.articles
        .map((a) => `<li>p. ${escHtml(a.page)} — ${escHtml(a.title.en)} (${escHtml(a.author)})</li>`)
        .join('')}</ul>`;
    }
  } else if (routePath === '/team') {
    body = `
      <h1>Quanta Executive Board, Departments & Scientific Teams</h1>
      <ul>${data.executiveBoard
        .map((m) => `<li><a href="/team/${escHtml(m.id)}"><strong>${escHtml(m.name)}</strong></a> — ${escHtml(m.role.en)} (${escHtml(m.field)})</li>`)
        .join('')}</ul>
      <ul>${data.departments
        .map((d) => `<li><strong>${escHtml(d.code)} ${escHtml(d.title.en)}</strong> — ${escHtml(d.lead)}: ${escHtml(d.role.en)}</li>`)
        .join('')}</ul>`;
  } else if (routePath.startsWith('/team/')) {
    const m = data.executiveBoard.find((x) => `/team/${x.id}` === routePath);
    body = m
      ? `<h1>${escHtml(m.name)}</h1><p>${escHtml(m.role.en)} · ${escHtml(m.department.en)} · ${escHtml(m.field)}</p>`
      : '<h1>Team Member</h1>';
  } else if (routePath === '/join') {
    body = `
      <h1>Join Quanta Scientific Club</h1>
      <p>Open to students at the Faculty of Sciences, University of Algiers 1 across six departments and six scientific teams. Contact: ${escHtml(data.club.email)}</p>`;
  }

  return `<div class="seo-boot"><header><nav aria-label="Main">${nav}</nav></header><main>${body}</main><footer><p>© 2022–2026 Quanta Scientific Club · Faculty of Sciences, University of Algiers 1 · <a href="/llms.txt">llms.txt</a> · <a href="/sitemap.xml">sitemap.xml</a></p></footer></div>`;
}

function renderHtmlForRoute(templateHtml, routePath, data) {
  const meta = getRouteMeta(routePath, 'en');
  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escHtml(meta.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    () => `<meta name="description" content="${escHtml(meta.description)}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    () => `<link rel="canonical" href="${escHtml(meta.canonical)}" />`,
  );

  for (const l of ['en', 'fr', 'ar']) {
    html = html.replace(
      new RegExp(`<link\\s+rel="alternate"\\s+hreflang="${l}"\\s+href="[^"]*"\\s*\\/>`),
      () => `<link rel="alternate" hreflang="${l}" href="${escHtml(`${meta.canonical}?lang=${l}`)}" />`,
    );
  }
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/>/,
    () => `<link rel="alternate" hreflang="x-default" href="${escHtml(meta.canonical)}" />`,
  );

  const metaSwaps = [
    ['property', 'og:type', meta.ogType],
    ['property', 'og:url', meta.canonical],
    ['property', 'og:locale', OG_LOCALES.en],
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
    () => `<div id="root">${buildStaticRootHtml(routePath, data)}</div>`,
  );
  return html;
}

function main() {
  const data = buildFullSummaryData();
  const todayIso = new Date().toISOString().slice(0, 10);

  writePublicAndDist('robots.txt', generateRobotsTxt());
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
    const routes = [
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

    for (const rt of routes) {
      const html = renderHtmlForRoute(templateHtml, rt, data);
      const outPath =
        rt === '/'
          ? distIndexPath
          : path.join(DIST_DIR, `${rt.slice(1)}.html`);
      ensureDir(path.dirname(outPath));
      fs.writeFileSync(outPath, html, 'utf8');
    }
    console.log(
      `Generated SEO + AI assets & pre-rendered ${routes.length} routes in dist/ (magazinePublished=${data.magazinePublished}).`,
    );
  } else {
    console.log('Generated public SEO + AI assets (dist/index.html not built yet).');
  }
}

main();
