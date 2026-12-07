import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Maximize2,
  RefreshCw,
  X,
} from 'lucide-react';
import { useLang } from '../i18n.jsx';
import { PROJECTS } from '../data/projects.js';
import { getMobileThumbSrc, getSrcSet } from '../data/mediaVariants.js';
import { MAGAZINE_ISSUES, MAGAZINE_PUBLISHED, QSCIENCE_ISSUE02_FORM_URL } from '../data/magazine.js';
import {
  fetchQscienceMetrics,
  TRACKED_PDF_SHARE_URL,
  trackQscienceEvent,
} from '../lib/qscienceMetrics.js';
import {
  CLUB_CHARTER_RULES,
  CLUB_INFO,
  COMMITMENTS,
  DEPARTMENTS,
  EXECUTIVE_BOARD,
  SCIENTIFIC_TEAMS,
} from '../data/club.js';
import { QscienceSoonFolio } from '../components/QscienceSoonFolio.jsx';
import { DirArrow, Frame, StatusPill } from '../components/ui.jsx';
import {
  EASE_OUT_EXPO,
  FadeLift,
  Magnetic,
  RevealWords,
  SPRING_SNAPPY,
  SpotlightCard,
} from '../components/MotionPrimitives.jsx';

/* ==========================================================================
   QUANTA LAB INDEX
   ========================================================================== */
export function LabPage() {
  const { t, pick, lp } = useLang();
  return (
    <>
      <section className="phead">
        <div className="phead__glow" aria-hidden="true" />
        <div className="wrap phead__grid">
          <p className="kicker">{t('home.labKicker')}</p>
          <h1 className="h1"><RevealWords text={t('lab.title')} immediate /></h1>
          <FadeLift immediate delay={0.14}>
            <p className="lead">{t('lab.lead')}</p>
          </FadeLift>
        </div>
      </section>

      <div className="wrap labgrid">
        {PROJECTS.map((p, i) => (
          <FadeLift key={p.slug} delay={(i % 2) * 0.06}>
            <SpotlightCard accent={p.accent} className="lcard-wrap">
              <Link to={lp(`/lab/${p.slug}`)} className="lcard" style={{ '--accent': p.accent }}>
                <Frame src={p.cover} alt={p.name} ratio="16 / 9" />
                <div className="lcard__body">
                  <div className="lcard__top">
                    {p.logo && <img src={p.logo} alt="" width="40" height="40" loading="lazy" />}
                    <div>
                      <span className="lcard__name" dir="ltr">{p.name}</span>
                      <span className="lcard__kicker">{pick(p.kicker)}</span>
                    </div>
                  </div>
                  <p className="lcard__tag">{pick(p.tagline)}</p>
                  <div className="lcard__foot">
                    <span className="lcard__status">
                      <span className="pill__dot" aria-hidden="true" />
                      {p.slug === 'quanta-arcade'
                        ? <>{t('lab.portableBadge')} · <bdi dir="ltr">{p.download.size}</bdi></>
                        : pick(p.status)}
                    </span>
                    <DirArrow size={15} />
                  </div>
                </div>
              </Link>
            </SpotlightCard>
          </FadeLift>
        ))}
      </div>
    </>
  );
}

/* ==========================================================================
   WINDOWS PORTABLE DOWNLOAD BOX (OMITS /arcade/ WEB PLAY BY DESIGN)
   ========================================================================== */
function DownloadBox({ p }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const d = p.download;
  const steps = t('lab.dlSteps');

  const copyHash = async () => {
    try {
      await navigator.clipboard.writeText(d.sha256);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* clipboard blocked */ }
  };

  return (
    <section className="proj__section" aria-labelledby="dl-h">
      <div className="wrap dl__grid">
        <SpotlightCard accent={p.accent} className="dl__card">
          <h2 id="dl-h" className="dl__title">{t('lab.dlTitle')}</h2>
          <dl className="dl__facts">
            <div><dt>{t('lab.dlFile')}</dt><dd dir="ltr">{d.file}</dd></div>
            <div><dt>{t('lab.dlVersion')}</dt><dd dir="ltr">{d.version}</dd></div>
            <div><dt>{t('lab.dlSize')}</dt><dd dir="ltr">{d.size}</dd></div>
            <div><dt>{t('lab.dlSystem')}</dt><dd dir="ltr">{d.platform}</dd></div>
          </dl>

          <Magnetic>
            <a className="btn btn--gold btn--big" style={{ width: '100%' }} href={d.url} download={d.file}>
              <Download size={18} strokeWidth={1.8} aria-hidden="true" />
              <span>{t('lab.dlWin')}</span>
            </a>
          </Magnetic>

          <div className="dl__hash">
            <span>{t('lab.dlHash')}</span>
            <div className="dl__hash-row">
              <code dir="ltr">{d.sha256}</code>
              <button type="button" className="dl__copy" onClick={copyHash}>
                {copied ? <Check size={13} strokeWidth={2} aria-hidden="true" /> : <Copy size={13} strokeWidth={1.75} aria-hidden="true" />}
                <span>{copied ? t('lab.dlCopied') : t('lab.dlCopy')}</span>
              </button>
            </div>
          </div>
        </SpotlightCard>

        <FadeLift delay={0.08}>
          <ol className="dl__steps">
            {steps.map(([h, x], i) => (
              <li key={i}>
                <span className="step-num" aria-hidden="true"><bdi dir="ltr">{i + 1}</bdi></span>
                <div>
                  <h3>{h}</h3>
                  <p>{x}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="dl__note-box">{t('lab.dlSmart')}</p>
          <p className="dl__note-box">{t('lab.dlReq')}</p>
        </FadeLift>
      </div>
    </section>
  );
}

/* ==========================================================================
   PROJECT DETAIL PAGE
   ========================================================================== */
export function ProjectPage() {
  const { slug } = useParams();
  const { t, pick, isRTL, lp } = useLang();
  const [zoom, setZoom] = useState(null);
  const shouldReduce = useReducedMotion();
  const idx = PROJECTS.findIndex((p) => p.slug === slug);

  useEffect(() => {
    if (!zoom) return undefined;
    const prevFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') setZoom(null); };
    addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      removeEventListener('keydown', onKey);
      if (prevFocus instanceof HTMLElement) prevFocus.focus();
    };
  }, [zoom]);

  if (idx < 0) return <NotFound />;

  const p = PROJECTS[idx];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const phones = p.gallery.filter((g) => g.kind === 'phone');
  const wides = p.gallery.filter((g) => g.kind !== 'phone');
  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  return (
    <article style={{ '--accent': p.accent }}>
      <header className="proj__hero">
        <div className="proj__glow" aria-hidden="true" />
        <div className="wrap">
          <Link to={lp('/lab')} className="back">
            <BackIcon size={15} strokeWidth={1.7} aria-hidden="true" />
            <span>{t('lab.all')}</span>
          </Link>

          <div className="proj__id">
            {p.logo && <img src={p.logo} alt="" width="56" height="56" />}
            <div>
              <p className="proj__kicker">{pick(p.kicker)}</p>
              <h1 className="proj__name" dir="ltr">{p.name}</h1>
            </div>
          </div>

          <p className="proj__tag">{pick(p.tagline)}</p>

          <div className="proj__cta">
            {p.download && (
              <Magnetic>
                <a className="btn btn--gold btn--big" href={p.download.url} download={p.download.file}>
                  <Download size={17} strokeWidth={1.8} aria-hidden="true" />
                  <span>{t('lab.dlWin')}</span>
                </a>
              </Magnetic>
            )}
            {p.liveUrl && (
              <Magnetic>
                <a className="btn btn--glow btn--big" href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                  <span>{t('lab.visit', { name: p.name })}</span>
                  <ArrowUpRight size={17} strokeWidth={1.8} className="ext-arrow" aria-hidden="true" />
                </a>
              </Magnetic>
            )}
            <span className="proj__status">
              <span className="pill__dot" aria-hidden="true" />
              {p.slug === 'quanta-arcade'
                ? <>{t('lab.portableBadge')} · <bdi dir="ltr">v{p.download.version} · {p.download.size}</bdi></>
                : pick(p.status)}
            </span>
          </div>

          <FadeLift immediate delay={0.12}>
            <SpotlightCard accent={p.accent} className="proj__cover-wrap">
              <Frame src={p.cover} alt={pick(p.gallery[0]?.alt) || p.name} ratio="16 / 9" eager />
            </SpotlightCard>
          </FadeLift>
        </div>
      </header>

      <section className="proj__section" aria-labelledby="goal-h">
        <div className="wrap proj__split">
          <h2 id="goal-h" className="proj__h">{t('lab.goal')}</h2>
          <div>
            <p className="proj__goaltext">{pick(p.goal)}</p>
            {p.quote && (
              <blockquote className="proj__quote">
                <p>{pick(p.quote)}</p>
                {p.quoteBy && <footer>{pick(p.quoteBy)}</footer>}
              </blockquote>
            )}
          </div>
        </div>
      </section>

      <section className="proj__section" aria-labelledby="num-h">
        <div className="wrap">
          <h2 id="num-h" className="proj__h">{t('lab.numbers')}</h2>
          <dl className="stat-bento">
            {p.numbers.map((n, i) => (
              <SpotlightCard key={i} accent={p.accent} className="stat-tile">
                <dt><bdi dir="ltr">{n.value}</bdi></dt>
                <dd>{pick(n.label)}</dd>
              </SpotlightCard>
            ))}
          </dl>
        </div>
      </section>

      {p.download && <DownloadBox p={p} />}

      <section className="proj__section" aria-labelledby="feat-h">
        <div className="wrap">
          <h2 id="feat-h" className="proj__h">{t('lab.features')}</h2>
          <ul className="proj__feat-grid">
            {p.features.map((f, i) => (
              <FadeLift as="li" key={i} delay={(i % 2) * 0.05}>
                <SpotlightCard accent={p.accent} className="proj__feat-card">
                  <h3>{pick(f.title)}</h3>
                  <p>{pick(f.text)}</p>
                </SpotlightCard>
              </FadeLift>
            ))}
          </ul>
        </div>
      </section>

      <section className="proj__section" aria-labelledby="gal-h">
        <div className="wrap">
          <h2 id="gal-h" className="proj__h">{t('lab.gallery')}</h2>
          {wides.length > 0 && (
            <ul className="shots--wide">
              {wides.map((g) => (
                <li key={g.src}>
                  <SpotlightCard className="shot-card">
                    <button type="button" className="shot-btn" onClick={() => setZoom(g.src)}>
                      <Frame src={g.src} alt={pick(g.alt)} ratio="16 / 9" />
                      <span className="shot-cap">{pick(g.alt)}</span>
                    </button>
                  </SpotlightCard>
                </li>
              ))}
            </ul>
          )}
          {phones.length > 0 && (
            <ul className="shots--phone">
              {phones.map((g) => (
                <li key={g.src}>
                  <SpotlightCard className="shot-card">
                    <button type="button" className="shot-btn" onClick={() => setZoom(g.src)}>
                      <Frame src={g.src} alt={pick(g.alt)} ratio="9 / 19" />
                      <span className="shot-cap">{pick(g.alt)}</span>
                    </button>
                  </SpotlightCard>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="proj__section">
        <div className="wrap proj__meta">
          <div>
            <h2 className="proj__h">{t('lab.team')}</h2>
            <ul className="proj__team">
              {p.team.map((m, i) => (
                <li key={i}>
                  <span className="proj__avatar" aria-hidden="true">
                    {m.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                  </span>
                  <span>
                    <span className="proj__mname" lang="fr">{m.name}</span>
                    <span className="proj__mrole">{pick(m.role)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="proj__h">{t('lab.stack')}</h2>
            <ul className="proj__stack">
              {p.stack.map((s) => <li key={s} dir="ltr">{s}</li>)}
            </ul>
            {p.qr && (
              <div className="proj__qr">
                <img src={p.qr} alt="" width="96" height="96" loading="lazy" />
                <span>{t('lab.scan')}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <Link to={lp(`/lab/${next.slug}`)} className="nextproj" style={{ '--accent': next.accent }}>
        <div className="wrap nextproj__inner">
          <div>
            <span className="nextproj__label">{t('lab.next')}</span>
            <span className="nextproj__name" dir="ltr">{next.name}</span>
            <span className="nextproj__tag">{pick(next.tagline)}</span>
          </div>
          <DirArrow size={26} />
        </div>
      </Link>

      <AnimatePresence>
        {zoom && (
          <motion.div
            className="zoom"
            role="dialog"
            aria-modal="true"
            aria-label={p.name}
            initial={shouldReduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            onClick={() => setZoom(null)}
          >
            <img src={zoom} alt={p.name} onClick={(e) => e.stopPropagation()} />
            <button type="button" className="zoom__close" autoFocus onClick={() => setZoom(null)}>
              <X size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>{t('nav.close')}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

/* ==========================================================================
   QSCIENCE MAGAZINE PAGE (SLEEK DARK FLAGSHIP EDITION)
   ========================================================================== */
function QscienceComingSoon() {
  const { t, lp } = useLang();
  const shouldReduce = useReducedMotion();
  const pillars = t('q.soonPillars');
  const issue = MAGAZINE_ISSUES[0];
  const [inspectSide, setInspectSide] = useState(null);

  useEffect(() => {
    if (!inspectSide) return undefined;
    const prevFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') setInspectSide(null); };
    addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      removeEventListener('keydown', onKey);
      if (prevFocus instanceof HTMLElement) prevFocus.focus();
    };
  }, [inspectSide]);

  const inspectSrc = inspectSide === 'back' ? issue.backCoverImage : issue.coverImage;

  return (
    <div className="qs qs--soon">
      <section className="qs__hero qs__hero--soon">
        <div className="phead__glow" aria-hidden="true" />
        <div className="wrap qs__soonGrid">
          <div>
            <div className="qsoon-headrow">
              <p className="kicker">{t('q.kicker')}</p>
              <span className="qcompact__soon-pill">
                <span className="status__dot" aria-hidden="true" />
                <span>{t('q.comingBadge')}</span>
              </span>
            </div>
            <h1 className="h1 qs__title"><bdi dir="ltr"><RevealWords text="Qscience" immediate /></bdi></h1>
            <p className="qs__lead">{t('q.comingPageText')}</p>
            <div className="qs__soonActions">
              <button
                type="button"
                className="btn btn--glow"
                onClick={() => setInspectSide('front')}
              >
                <Maximize2 size={15} strokeWidth={1.8} aria-hidden="true" />
                <span>{t('q.zoomCover')}</span>
              </button>
              <Link to={lp('/lab')} className="btn btn--glass">
                <span>{t('q.comingCtaLab')}</span>
                <DirArrow size={15} />
              </Link>
            </div>
          </div>

          <div className="qs__soonMock">
            <QscienceSoonFolio size="lg" interactive onInspect={(s) => setInspectSide(s)} />
          </div>
        </div>
      </section>

      {Array.isArray(pillars) && (
        <section className="band band--compact" aria-label={t('q.soonKicker')}>
          <div className="wrap">
            <p className="kicker">{t('q.soonKicker')}</p>
            <div className="qs__soonPillars">
              {pillars.map(([num, title, desc]) => (
                <article key={num} className="qs__soonPillar spotcard">
                  <span className="qs__soonPillar-num" dir="ltr">{num}</span>
                  <h2 className="h3">{title}</h2>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <AnimatePresence>
        {inspectSide && (
          <motion.div
            className="zoom zoom--cover"
            role="dialog"
            aria-modal="true"
            aria-label={t('q.zoomCover')}
            initial={shouldReduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            onClick={() => setInspectSide(null)}
          >
            <img src={inspectSrc} alt={`Qscience ${issue.number}`} onClick={(e) => e.stopPropagation()} />
            <div className="zoom__coverBar" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className={`zoom__tab ${inspectSide === 'front' ? 'is-on' : ''}`}
                onClick={() => setInspectSide('front')}
              >
                {t('q.flipFront')}
              </button>
              <button
                type="button"
                className={`zoom__tab ${inspectSide === 'back' ? 'is-on' : ''}`}
                onClick={() => setInspectSide('back')}
              >
                {t('q.flipBack')}
              </button>
            </div>
            <button type="button" className="zoom__close" autoFocus onClick={() => setInspectSide(null)}>
              <X size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>{t('nav.close')}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function QscienceLiveStatsPanel({ stats, loading, error, onRefresh }) {
  const { t, lang } = useLang();
  const [copied, setCopied] = useState(false);

  const copyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(TRACKED_PDF_SHARE_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const formattedTime = stats?.updatedAt
    ? new Intl.DateTimeFormat(lang === 'ar' ? 'ar-DZ' : lang === 'fr' ? 'fr-FR' : 'en-GB', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(stats.updatedAt))
    : '—';

  return (
    <aside className="qs-stats" aria-label={t('q.statsTitle')}>
      <div className="qs-stats__head">
        <div className="qs-stats__title">
          <BarChart3 size={16} strokeWidth={1.8} aria-hidden="true" />
          <span>{t('q.statsTitle')}</span>
        </div>
        <button
          type="button"
          className="btn btn--glass btn--small"
          onClick={onRefresh}
          disabled={loading}
        >
          <RefreshCw size={13} strokeWidth={1.8} className={loading ? 'is-spin' : ''} aria-hidden="true" />
          <span>{t('q.statsRefresh')}</span>
        </button>
      </div>

      {error ? (
        <p className="qs-stats__msg">{t('q.statsError')}</p>
      ) : !stats ? (
        <p className="qs-stats__msg">{t('q.statsLoading')}</p>
      ) : (
        <dl className="qs-stats__grid">
          <div className="qs-stats__card qs-stats__card--accent">
            <dt>{t('q.statsTotal')}</dt>
            <dd><bdi dir="ltr">{stats.total.toLocaleString()}</bdi></dd>
          </div>
          <div className="qs-stats__card">
            <dt>{t('q.statsDownloads')}</dt>
            <dd><bdi dir="ltr">{stats.downloads.toLocaleString()}</bdi></dd>
          </div>
          <div className="qs-stats__card">
            <dt>{t('q.statsReads')}</dt>
            <dd><bdi dir="ltr">{stats.reads.toLocaleString()}</bdi></dd>
          </div>
          <div className="qs-stats__card">
            <dt>{t('q.statsViews')}</dt>
            <dd><bdi dir="ltr">{stats.pageViews.toLocaleString()}</bdi></dd>
          </div>
        </dl>
      )}

      <div className="qs-stats__foot">
        <div className="qs-stats__share">
          <span className="qs-stats__label">{t('q.statsShareLabel')}</span>
          <div className="qs-stats__copyRow">
            <code dir="ltr">{TRACKED_PDF_SHARE_URL}</code>
            <button type="button" className="btn btn--glass btn--small" onClick={copyShareUrl}>
              {copied ? <Check size={13} strokeWidth={2} aria-hidden="true" /> : <Copy size={13} strokeWidth={1.8} aria-hidden="true" />}
              <span>{copied ? t('lab.dlCopied') : t('lab.dlCopy')}</span>
            </button>
          </div>
        </div>
        <p className="qs-stats__updated">{t('q.statsUpdated')}: <bdi dir="ltr">{formattedTime}</bdi></p>
      </div>
    </aside>
  );
}

function QscienceFullPage() {
  const { t, pick, isRTL } = useLang();
  const [searchParams] = useSearchParams();
  const showStats = searchParams.get('stats') === '1' || searchParams.has('stats');
  const issue = MAGAZINE_ISSUES[0];
  const [spread, setSpread] = useState(0);
  const [sectionFilter, setSectionFilter] = useState('all');
  const [zoomItem, setZoomItem] = useState(null);
  const [inspectCoverSide, setInspectCoverSide] = useState(null);
  const [liveStats, setLiveStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(false);
  const [statsError, setStatsError] = useState(false);
  const zoomTriggerRef = useRef(null);
  const shouldReduce = useReducedMotion();

  const loadStats = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setStatsLoading(true);
    setStatsError(false);
    try {
      const data = await fetchQscienceMetrics();
      setLiveStats(data);
    } catch {
      if (!silent) setStatsError(true);
    } finally {
      if (!silent) setStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats({ silent: !showStats });
    if (!showStats) {
      trackQscienceEvent('pageView');
    }
  }, [showStats, loadStats]);

  const scheduleStatsRefresh = () => {
    window.setTimeout(() => {
      loadStats({ silent: true });
    }, 1500);
  };

  const totalSpreads = issue.previewSpreads.length;
  const sp = issue.previewSpreads[spread];
  const PrevIcon = isRTL ? ChevronRight : ChevronLeft;
  const NextIcon = isRTL ? ChevronLeft : ChevronRight;

  const visibleArticles = sectionFilter === 'all'
    ? issue.articles
    : issue.articles.filter((a) => a.section === sectionFilter);

  useEffect(() => {
    const nextIdx = (spread + 1) % totalSpreads;
    const prevIdx = (spread - 1 + totalSpreads) % totalSpreads;
    [nextIdx, prevIdx].forEach((idx) => {
      const target = issue.previewSpreads[idx];
      if (!target) return;
      const img = new Image();
      const ss = getSrcSet(target.src);
      if (ss) {
        img.sizes = '(max-width: 720px) 92vw, 1080px';
        img.srcset = ss;
      }
      img.src = target.src;
    });
  }, [spread, totalSpreads, issue]);

  const openSpreadZoom = (item) => {
    zoomTriggerRef.current = document.activeElement;
    setInspectCoverSide(null);
    setZoomItem(item);
  };

  const openCoverZoom = (side) => {
    zoomTriggerRef.current = document.activeElement;
    setZoomItem(null);
    setInspectCoverSide(side);
  };

  const closeModal = () => {
    setZoomItem(null);
    setInspectCoverSide(null);
    requestAnimationFrame(() => zoomTriggerRef.current?.focus?.());
  };

  useEffect(() => {
    if (!zoomItem && !inspectCoverSide) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') closeModal(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [zoomItem, inspectCoverSide]);

  return (
    <div className="qs">
      <section className="qs__hero">
        <div className="phead__glow" aria-hidden="true" />
        <div className="wrap">
          {showStats && (
            <QscienceLiveStatsPanel
              stats={liveStats}
              loading={statsLoading}
              error={statsError}
              onRefresh={loadStats}
            />
          )}
          <div className="qs__heroGrid">
            <div>
              <p className="kicker">
                {t('q.kicker')} · {t('q.issue', { n: issue.number })}
              </p>
              <h1 className="h1 qs__title"><bdi dir="ltr"><RevealWords text="Qscience" immediate /></bdi></h1>
              <p className="qs__theme">{pick(issue.theme)} · {pick(issue.date)}</p>
              <p className="qs__lead">{pick(issue.headline)}</p>
              <div className="qs__heroActions">
                <Magnetic>
                  <a
                    href={issue.pdfUrl}
                    className="btn btn--glow btn--big"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={scheduleStatsRefresh}
                  >
                    <span>{t('q.read')}</span>
                    <ArrowUpRight className="ext-arrow" size={17} strokeWidth={1.8} aria-hidden="true" />
                  </a>
                </Magnetic>
                <a
                  href={`${issue.pdfUrl}?mode=download`}
                  download="Qscience_Issue_01_Quanta.pdf"
                  className="btn btn--glass btn--big"
                  onClick={scheduleStatsRefresh}
                >
                  <Download size={16} strokeWidth={1.8} aria-hidden="true" />
                  <span>{t('q.download')}</span>
                </a>
                <a href={QSCIENCE_ISSUE02_FORM_URL} className="btn btn--glass btn--big" target="_blank" rel="noopener noreferrer">
                  <span>{t('q.write')}</span>
                  <ArrowUpRight className="ext-arrow" size={16} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>
              <div className="qs__livebar" aria-live="polite">
                <span className="qs__livedot" aria-hidden="true" />
                {liveStats ? (
                  <>
                    <span>
                      <strong><bdi dir="ltr">{liveStats.total.toLocaleString()}</bdi></strong> {t('q.publicOpens')}
                    </span>
                    <span className="qs__livesep" aria-hidden="true">·</span>
                    <span>
                      <strong><bdi dir="ltr">{liveStats.downloads.toLocaleString()}</bdi></strong> {t('q.publicDownloads')}
                    </span>
                  </>
                ) : (
                  <span className="qs__livemuted">{t('q.statsLoading')}</span>
                )}
              </div>
            </div>
            <div className="qs__cover">
              <QscienceSoonFolio
                size="lg"
                interactive
                sealed={false}
                onInspect={openCoverZoom}
              />
            </div>
          </div>

          <dl className="stat-bento" style={{ marginTop: '3rem' }}>
            {issue.metrics.map((m) => (
              <SpotlightCard key={m.key} className="stat-tile">
                <dt><bdi dir="ltr">{m.val}</bdi></dt>
                <dd>{t(`q.${m.key}`)}</dd>
              </SpotlightCard>
            ))}
          </dl>
        </div>
      </section>

      <section className="proj__section" aria-labelledby="ed-h">
        <div className="wrap proj__split">
          <h2 id="ed-h" className="proj__h">{t('q.editorial')}</h2>
          <div>
            <p className="qs__editorial">{pick(issue.editorial)}</p>
            <p className="qs__sign" lang="fr">— {issue.editorialBy}</p>
            <p className="qs__about">{pick(issue.about)}</p>
          </div>
        </div>
      </section>

      <section className="proj__section" aria-labelledby="sp-h">
        <div className="wrap">
          <div className="qs__spread-head">
            <h2 id="sp-h" className="h3">{t('q.spreads')}</h2>
            <div className="qs__spread-ctrls">
              <button
                type="button"
                className="qs__icon-btn"
                aria-label={t('q.prevSpread')}
                onClick={() => setSpread((i) => (i - 1 + totalSpreads) % totalSpreads)}
              >
                <PrevIcon size={18} strokeWidth={1.7} aria-hidden="true" />
              </button>
              <span className="qs__spread-count" dir="ltr">{spread + 1} / {totalSpreads}</span>
              <button
                type="button"
                className="qs__icon-btn"
                aria-label={t('q.nextSpread')}
                onClick={() => setSpread((i) => (i + 1) % totalSpreads)}
              >
                <NextIcon size={18} strokeWidth={1.7} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="qs__icon-btn"
                aria-label={t('q.zoomSpread')}
                onClick={() => openSpreadZoom(sp)}
              >
                <Maximize2 size={16} strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>
          </div>

          <figure>
            <SpotlightCard className="qs__spread-box">
              <button type="button" className="qs__spread-btn" onClick={() => openSpreadZoom(sp)} aria-label={t('q.zoomSpread')}>
                <motion.img
                  key={sp.src}
                  src={sp.src}
                  srcSet={getSrcSet(sp.src)}
                  sizes="(max-width: 720px) 92vw, 1080px"
                  alt={pick(sp.label)}
                  width="1800"
                  height="1273"
                  decoding="async"
                  initial={shouldReduce ? false : { opacity: 0.35 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.14, ease: EASE_OUT_EXPO }}
                />
              </button>
            </SpotlightCard>
            <figcaption className="qs__spread-cap">{pick(sp.label)}</figcaption>
          </figure>

          <div className="qs__thumbs" role="tablist" aria-label={t('q.spreads')}>
            {issue.previewSpreads.map((s, i) => (
              <button
                key={s.src}
                type="button"
                role="tab"
                aria-selected={i === spread}
                aria-label={pick(s.label)}
                className={i === spread ? 'is-on' : ''}
                onClick={() => setSpread(i)}
              >
                <img src={getMobileThumbSrc(s.src)} alt="" width="480" height="339" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="proj__section" aria-labelledby="toc-h">
        <div className="wrap">
          <h2 id="toc-h" className="h3" style={{ marginBottom: '1.5rem' }}>{t('q.contents')}</h2>
          <div className="chips" role="tablist" aria-label={t('q.contents')} style={{ marginBottom: '2rem' }}>
            <button
              type="button"
              role="tab"
              aria-selected={sectionFilter === 'all'}
              className={`chip ${sectionFilter === 'all' ? 'is-on' : ''}`}
              onClick={() => setSectionFilter('all')}
            >
              {t('q.allSections')}
            </button>
            {issue.sections.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={sectionFilter === s.id}
                className={`chip ${sectionFilter === s.id ? 'is-on' : ''}`}
                onClick={() => setSectionFilter(s.id)}
              >
                {pick(s.label)}
              </button>
            ))}
          </div>

          <ol className="qs__tocList">
            {visibleArticles.map((a) => (
              <li key={a.page + a.author} className="qs__tocItem">
                <span className="qs__pg"><bdi dir="ltr">{a.page}</bdi></span>
                <span>
                  <span className="qs__atitle">{pick(a.title)}</span>
                  <span className="qs__author" lang="fr">{a.author}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="proj__section" aria-labelledby="iv-h">
        <div className="wrap">
          <h2 id="iv-h" className="h3" style={{ marginBottom: '1.5rem' }}>{t('q.interviewsTitle')}</h2>
          <div className="proj__feat-grid">
            {issue.interviews.map((iv) => (
              <SpotlightCard as="article" key={iv.id} className="qs__ivCard">
                <span className="qs__ivPage">{t('q.page', { n: iv.page })}</span>
                <h3 lang="fr">{iv.guest}</h3>
                <p className="qs__ivAff">{pick(iv.affiliation)}</p>
                <p className="qs__ivTopic">{pick(iv.topic)}</p>
                <p className="qs__ivBy">{t('q.by', { name: iv.interviewer })}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section className="proj__section" aria-labelledby="bd-h">
        <div className="wrap qs__boardGrid">
          <div>
            <h2 id="bd-h" className="h3" style={{ marginBottom: '1.5rem' }}>{t('q.team')}</h2>
            <dl className="qs__boardList">
              {issue.editorialBoard.map((m, i) => (
                <div key={i}>
                  <dt>{pick(m.role)}</dt>
                  <dd lang="fr">{m.name}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <SpotlightCard className="qs__write">
              <div className="qs__write-head">
                <img src="/images/quanto/quanto-tablet.webp" alt="Quanto" width="56" height="52" loading="lazy" />
                <h2 className="h3">{t('q.write')}</h2>
              </div>
              <p>{t('q.writeText')}</p>
              <div className="qs__write-actions">
                <Magnetic>
                  <a className="btn btn--glow" href={QSCIENCE_ISSUE02_FORM_URL} target="_blank" rel="noopener noreferrer">
                    <span>{t('q.writeCta')}</span>
                    <ArrowUpRight className="ext-arrow" size={16} strokeWidth={1.8} aria-hidden="true" />
                  </a>
                </Magnetic>
                <a className="qs__write-mail" href={`mailto:${CLUB_INFO.email}?subject=Qscience%2002`}>
                  <bdi dir="ltr">{CLUB_INFO.email}</bdi>
                </a>
              </div>
            </SpotlightCard>
            <p className="qs__thanks"><strong>{t('q.thanks')}.</strong> {pick(issue.thanks)}</p>
            <p className="qs__issn">{t('q.issn')}</p>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {zoomItem && (
          <motion.div
            className="zoom"
            role="dialog"
            aria-modal="true"
            aria-label={pick(zoomItem.label)}
            initial={shouldReduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            onClick={closeModal}
          >
            <img src={zoomItem.src} alt={pick(zoomItem.label)} onClick={(e) => e.stopPropagation()} />
            <button type="button" className="zoom__close" autoFocus onClick={closeModal}>
              <X size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>{t('nav.close')}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {inspectCoverSide && (
          <motion.div
            className="zoom zoom--cover"
            role="dialog"
            aria-modal="true"
            aria-label={t('q.zoomCover')}
            initial={shouldReduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            onClick={closeModal}
          >
            <img
              src={inspectCoverSide === 'back' ? issue.backCoverImage : issue.coverImage}
              alt={`Qscience Issue ${issue.number} ${inspectCoverSide === 'back' ? t('q.flipBack') : t('q.flipFront')}`}
              onClick={(e) => e.stopPropagation()}
            />
            <div className="zoom__bar" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className={`zoom__tab ${inspectCoverSide === 'front' ? 'is-on' : ''}`}
                onClick={() => setInspectCoverSide('front')}
              >
                {t('q.flipFront')}
              </button>
              <button
                type="button"
                className={`zoom__tab ${inspectCoverSide === 'back' ? 'is-on' : ''}`}
                onClick={() => setInspectCoverSide('back')}
              >
                {t('q.flipBack')}
              </button>
            </div>
            <button type="button" className="zoom__close" autoFocus onClick={closeModal}>
              <X size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>{t('nav.close')}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function QsciencePage() {
  return MAGAZINE_PUBLISHED ? <QscienceFullPage /> : <QscienceComingSoon />;
}

/* ==========================================================================
   TEAM & MEMBER PAGES
   ========================================================================== */
const initials = (n) => n.split(' ').map((w) => w[0]).slice(0, 2).join('');

function PersonCard({ m }) {
  const { pick, lp } = useLang();
  return (
    <SpotlightCard className="pcard-wrap">
      <Link to={lp(`/team/${m.id}`)} className="pcard">
        <Frame src={m.image} alt={m.name} ratio="4 / 5" label={initials(m.name)} />
        <div className="pcard__info">
          <span className="pcard__name" lang="fr">{m.name}</span>
          <span className="pcard__role">{pick(m.role)}</span>
        </div>
      </Link>
    </SpotlightCard>
  );
}

export function TeamPage() {
  const { t, pick } = useLang();
  return (
    <>
      <section className="phead">
        <div className="phead__glow" aria-hidden="true" />
        <div className="wrap phead__grid">
          <p className="kicker">{t('home.teamKicker')}</p>
          <h1 className="h1"><RevealWords text={t('team.title')} immediate /></h1>
          <FadeLift immediate delay={0.14}>
            <p className="lead">{t('team.lead')}</p>
          </FadeLift>
        </div>
      </section>

      <section className="band" aria-labelledby="bd-h">
        <div className="wrap">
          <div className="band-head">
            <h2 id="bd-h" className="h2"><RevealWords text={t('team.board')} /></h2>
          </div>
          <ul className="board-grid">
            {EXECUTIVE_BOARD.map((m, i) => (
              <FadeLift as="li" key={m.id} delay={(i % 4) * 0.05}><PersonCard m={m} /></FadeLift>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="dp-h">
        <div className="wrap">
          <div className="band-head">
            <div className="band-head__text">
              <h2 id="dp-h" className="h2"><RevealWords text={t('team.depts')} /></h2>
              <p className="lead">{t('team.deptsLead')}</p>
            </div>
          </div>
          <ul className="depts">
            {DEPARTMENTS.map((d, i) => (
              <FadeLift as="li" key={d.id} delay={(i % 3) * 0.05}>
                <SpotlightCard className="dept">
                  <span className="dept__code" dir="ltr">{d.code}</span>
                  <h3>{pick(d.title)}</h3>
                  <p>{pick(d.role)}</p>
                  <span className="dept__lead">{t('team.leadBy', { name: d.lead })}</span>
                </SpotlightCard>
              </FadeLift>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="tm-h">
        <div className="wrap">
          <div className="band-head">
            <div className="band-head__text">
              <h2 id="tm-h" className="h2"><RevealWords text={t('team.teams')} /></h2>
              <p className="lead">{t('team.teamsLead')}</p>
            </div>
          </div>
          <ul className="sciteams">
            {SCIENTIFIC_TEAMS.map((s) => (
              <SpotlightCard as="li" key={s.id} className="sciteams__item">
                <span className="sciteams__dot" aria-hidden="true" />
                <span>{pick(s)}</span>
              </SpotlightCard>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export function MemberPage() {
  const { id } = useParams();
  const { t, pick, isRTL, lp } = useLang();
  const m = EXECUTIVE_BOARD.find((x) => x.id === id);
  if (!m) return <NotFound />;

  const others = EXECUTIVE_BOARD.filter((x) => x.id !== m.id);
  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  return (
    <>
      <section className="wrap member">
        <Link to={lp('/team')} className="back">
          <BackIcon size={15} strokeWidth={1.7} aria-hidden="true" />
          <span>{t('team.back')}</span>
        </Link>
        <div className="member__grid">
          <SpotlightCard className="pcard-wrap">
            <Frame src={m.image} alt={m.name} ratio="4 / 5" label={initials(m.name)} eager />
          </SpotlightCard>
          <div>
            <p className="member__role">{pick(m.role)}</p>
            <h1 className="h1 member__name" lang="fr">{m.name}</h1>
            <dl className="member__facts">
              <div><dt>{t('team.dept')}</dt><dd>{pick(m.department)}</dd></div>
              {m.field && <div><dt>{t('team.study')}</dt><dd dir="ltr">{m.field}</dd></div>}
            </dl>
            {m.bio ? <p className="member__bio">{pick(m.bio)}</p> : <p className="member__soon">{t('team.bioSoon')}</p>}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="ot-h">
        <div className="wrap">
          <h2 id="ot-h" className="h3" style={{ marginBottom: '1.75rem' }}>{t('team.others')}</h2>
          <ul className="board-grid">
            {others.map((o) => <li key={o.id}><PersonCard m={o} /></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}

/* ==========================================================================
   JOIN PAGE
   ========================================================================== */
export function JoinPage() {
  const { t, pick, lang } = useLang();
  const steps = t('join.steps');

  return (
    <>
      <section className="phead">
        <div className="phead__glow" aria-hidden="true" />
        <div className="wrap phead__grid">
          <div><StatusPill /></div>
          <h1 className="h1"><RevealWords text={t('join.title')} immediate /></h1>
          <FadeLift immediate delay={0.14}>
            <p className="lead">{t('join.lead')}</p>
          </FadeLift>
          <FadeLift immediate delay={0.22} className="phead__cta">
            <Magnetic>
              <a className="btn btn--glow btn--big" href={CLUB_INFO.portalUrl} target="_blank" rel="noopener noreferrer">
                <span>{t('join.portal')}</span>
                <ArrowUpRight size={17} strokeWidth={1.8} className="ext-arrow" aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn--glass btn--big" href={CLUB_INFO.quantersUrl} target="_blank" rel="noopener noreferrer">
                <span>{t('join.platform')}</span>
              </a>
            </Magnetic>
          </FadeLift>
        </div>
      </section>

      <section className="band" aria-labelledby="st-h">
        <div className="wrap">
          <div className="band-head">
            <h2 id="st-h" className="h2"><RevealWords text={t('join.stepsTitle')} /></h2>
          </div>
          <ol className="steps">
            {steps.map(([h, p], i) => (
              <FadeLift as="li" key={i} delay={i * 0.05}>
                <SpotlightCard className="steps__card">
                  <span className="step-num" aria-hidden="true"><bdi dir="ltr">0{i + 1}</bdi></span>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </SpotlightCard>
              </FadeLift>
            ))}
          </ol>
        </div>
      </section>

      <section className="band" aria-labelledby="cm-h">
        <div className="wrap">
          <div className="band-head">
            <h2 id="cm-h" className="h2"><RevealWords text={t('join.values')} /></h2>
          </div>
          <ul className="depts">
            {COMMITMENTS.map((c, i) => {
              const [h, p] = c[lang] || c.en;
              return (
                <FadeLift as="li" key={i} delay={(i % 3) * 0.05}>
                  <SpotlightCard className="dept">
                    <h3>{h}</h3>
                    <p>{p}</p>
                  </SpotlightCard>
                </FadeLift>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="rl-h">
        <div className="wrap">
          <div className="band-head">
            <h2 id="rl-h" className="h2"><RevealWords text={t('join.rules')} /></h2>
          </div>
          <ul className="rules">
            {CLUB_CHARTER_RULES.map((r) => (
              <SpotlightCard as="li" key={r.code} className="rules__card">
                <span className="rules__code" dir="ltr">{r.code}</span>
                <span>{pick(r)}</span>
              </SpotlightCard>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

/* ==========================================================================
   404
   ========================================================================== */
export function NotFound() {
  const { t, lp } = useLang();
  return (
    <section className="nf">
      <h1 className="h2">{t('nf.title')}</h1>
      <p>{t('nf.lead')}</p>
      <Magnetic>
        <Link to={lp('/')} className="btn btn--glow">
          <span>{t('nf.back')}</span>
          <DirArrow size={15} />
        </Link>
      </Magnetic>
    </section>
  );
}
