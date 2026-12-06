import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { LangProvider, useLang } from './i18n.jsx';
import { getRouteMeta, OG_LOCALES, SITE_URL } from './data/seo.js';
import { Header, Footer } from './components/ui.jsx';
import { ScrollProgress } from './components/MotionPrimitives.jsx';
import Home from './pages/Home.jsx';

const Acts = lazy(() => import('./pages/Activities.jsx').then((m) => ({ default: m.ActivitiesPage })));
const Act = lazy(() => import('./pages/Activities.jsx').then((m) => ({ default: m.ActivityPage })));
const Lab = lazy(() => import('./pages/Other.jsx').then((m) => ({ default: m.LabPage })));
const Project = lazy(() => import('./pages/Other.jsx').then((m) => ({ default: m.ProjectPage })));
const Qs = lazy(() => import('./pages/Other.jsx').then((m) => ({ default: m.QsciencePage })));
const Team = lazy(() => import('./pages/Other.jsx').then((m) => ({ default: m.TeamPage })));
const Member = lazy(() => import('./pages/Other.jsx').then((m) => ({ default: m.MemberPage })));
const Join = lazy(() => import('./pages/Other.jsx').then((m) => ({ default: m.JoinPage })));
const NotFound = lazy(() => import('./pages/Other.jsx').then((m) => ({ default: m.NotFound })));

function Redirect({ to }) {
  const p = useParams();
  return <Navigate to={to.replace(':id', p.id || '').replace(':slug', p.slug || '')} replace />;
}

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href, extra = {}) {
  const selector = extra.hreflang
    ? `link[rel="${rel}"][hreflang="${extra.hreflang}"]`
    : `link[rel="${rel}"]`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    Object.entries(extra).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function Chrome() {
  const { pathname } = useLocation();
  const { lang } = useLang();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    let active = true;
    const applyMeta = (activitiesList = []) => {
      if (!active) return;
      const meta = getRouteMeta(pathname, lang, activitiesList);
      document.title = meta.title;
      upsertMeta('name', 'description', meta.description);
      upsertLink('canonical', meta.canonical);

      const routeHreflangs = meta.hreflangs || {
        en: `${SITE_URL}/`,
        fr: `${SITE_URL}/fr`,
        ar: `${SITE_URL}/ar`,
        xDefault: `${SITE_URL}/`,
      };
      upsertLink('alternate', routeHreflangs.en, { hreflang: 'en' });
      upsertLink('alternate', routeHreflangs.fr, { hreflang: 'fr' });
      upsertLink('alternate', routeHreflangs.ar, { hreflang: 'ar' });
      upsertLink('alternate', routeHreflangs.xDefault, { hreflang: 'x-default' });

      upsertMeta('property', 'og:type', meta.ogType);
      upsertMeta('property', 'og:url', meta.canonical);
      upsertMeta('property', 'og:locale', OG_LOCALES[lang] || 'en_US');
      upsertMeta('property', 'og:title', meta.title);
      upsertMeta('property', 'og:description', meta.description);
      upsertMeta('property', 'og:image', meta.ogImage);
      upsertMeta('property', 'og:image:alt', meta.ogImageAlt);

      upsertMeta('name', 'twitter:title', meta.title);
      upsertMeta('name', 'twitter:description', meta.description);
      upsertMeta('name', 'twitter:image', meta.ogImage);
      upsertMeta('name', 'twitter:image:alt', meta.ogImageAlt);

      document.head.querySelectorAll('meta[data-quanta-scholar="1"]').forEach((n) => n.remove());
      (meta.scholarMeta || []).forEach(({ name, content }) => {
        const m = document.createElement('meta');
        m.setAttribute('name', name);
        m.setAttribute('content', content);
        m.setAttribute('data-quanta-scholar', '1');
        document.head.appendChild(m);
      });

      let ld = document.getElementById('quanta-ld-json');
      if (!ld) {
        ld = document.createElement('script');
        ld.id = 'quanta-ld-json';
        ld.type = 'application/ld+json';
        document.head.appendChild(ld);
      }
      ld.textContent = JSON.stringify(meta.jsonLd);
    };

    applyMeta();
    const isActDetail = /^(\/(fr|ar))?\/activities\/.+/.test(pathname);
    if (isActDetail) {
      import('./data/activities.js').then(({ ACTIVITIES }) => applyMeta(ACTIVITIES)).catch(() => {});
    }
    return () => { active = false; };
  }, [pathname, lang]);

  return null;
}

const CORE_ROUTES = [
  ['/', Home],
  ['/activities', Acts],
  ['/activities/:id', Act],
  ['/lab', Lab],
  ['/lab/:slug', Project],
  ['/qscience', Qs],
  ['/team', Team],
  ['/team/:id', Member],
  ['/join', Join],
];

const LANG_PREFIXES = ['', '/fr', '/ar'];

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LangProvider>
        <Chrome />
        <ScrollProgress />
        <Header />
        <main id="main">
          <Suspense fallback={<div className="loading" aria-hidden="true" />}>
            <Routes>
              {LANG_PREFIXES.flatMap((prefix) =>
                CORE_ROUTES.map(([routePath, Comp]) => {
                  const fullPath = prefix ? (routePath === '/' ? prefix : `${prefix}${routePath}`) : routePath;
                  return <Route key={fullPath} path={fullPath} element={<Comp />} />;
                }),
              )}
              {/* Legacy routes preserved */}
              <Route path="/events" element={<Navigate to="/activities" replace />} />
              <Route path="/events/:id" element={<Redirect to="/activities/:id" />} />
              <Route path="/reports" element={<Navigate to="/activities" replace />} />
              <Route path="/projects" element={<Navigate to="/lab" replace />} />
              <Route path="/projects/:slug" element={<Redirect to="/lab/:slug" />} />
              <Route path="/magazine" element={<Navigate to="/qscience" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </LangProvider>
    </MotionConfig>
  );
}
