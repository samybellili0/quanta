import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { LangProvider, useLang } from './i18n.jsx';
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

function Chrome() {
  const { pathname } = useLocation();
  const { t } = useLang();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const seg = pathname.split('/')[1];
    const name = {
      activities: t('nav.activities'),
      lab: t('nav.lab'),
      qscience: 'Qscience',
      team: t('nav.team'),
      join: t('nav.join'),
    }[seg];
    document.title = name ? `${name} | Quanta` : 'Quanta Scientific Club | University of Algiers 1';
  }, [pathname, t]);

  return null;
}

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
              <Route path="/" element={<Home />} />
              <Route path="/activities" element={<Acts />} />
              <Route path="/activities/:id" element={<Act />} />
              <Route path="/lab" element={<Lab />} />
              <Route path="/lab/:slug" element={<Project />} />
              <Route path="/qscience" element={<Qs />} />
              <Route path="/team" element={<Team />} />
              <Route path="/team/:id" element={<Member />} />
              <Route path="/join" element={<Join />} />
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
