import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Layers, Pause, Play, X } from 'lucide-react';
import { useLang } from '../i18n.jsx';
import { SpatialHero } from '../components/SpatialHero.jsx';
import { LaptopLabShowcase } from '../components/LaptopLabShowcase.jsx';
import { SeasonSplitFlap } from '../components/SeasonSplitFlap.jsx';
import { DirArrow, Frame } from '../components/ui.jsx';
import {
  CountUp,
  EASE_OUT_EXPO,
  FadeLift,
  RevealWords,
  SPRING_SMOOTH,
  SPRING_SNAPPY,
  ScrollLitManifesto,
} from '../components/MotionPrimitives.jsx';
import { ACTIVITIES } from '../data/activities.js';
import { MAGAZINE_ISSUES, MAGAZINE_PUBLISHED } from '../data/magazine.js';
import { CLUB_STATS, EXECUTIVE_BOARD, SERIES } from '../data/club.js';
import { Partners } from './Partners.jsx';

const FEATURED_SERIES_IDS = ['race-to-space', 'quanta-talks', 'summer-camp', 'quanta-ctf', 'iftar'];

/* ==========================================================================
   MANIFESTO + INTERACTIVE FREE-STANDING QUANTO COMPANION + OPEN STAT LEDGER
   ========================================================================== */
function ManifestoSection() {
  const { t, pick } = useLang();
  const shouldReduce = useReducedMotion();
  const rawFacts = t('hero.quantoFacts');
  const facts = useMemo(
    () => (MAGAZINE_PUBLISHED ? rawFacts : rawFacts.map((f, idx) => (idx === 3 ? t('q.comingFact') : f))),
    [rawFacts, t],
  );
  const [factIdx, setFactIdx] = useState(0);
  const [pop, setPop] = useState(0);

  const cycleFact = () => {
    setFactIdx((n) => (n + 1) % facts.length);
    setPop((k) => k + 1);
  };

  return (
    <section className="band manifesto-band" aria-label={t('manifesto.kicker')}>
      <div className="wrap">
        <div className="manifesto-split">
          <div className="manifesto-copy">
            <p className="kicker">{t('manifesto.kicker')}</p>
            <ScrollLitManifesto
              text={t('manifesto.text')}
              highlightIndices={t('manifesto.highlights')}
            />
          </div>

          {/* Large Free-Standing Interactive Quanto — zero cramped badge box! */}
          <div className="quanto-stage">
            <motion.button
              type="button"
              className="quanto-actor"
              onClick={cycleFact}
              aria-label={t('hero.quantoHint')}
              whileHover={shouldReduce ? undefined : { y: -6, rotate: -2 }}
              whileTap={shouldReduce ? undefined : { scale: 0.96 }}
            >
              <motion.img
                key={pop}
                src="/images/quanto/quanto-obsidian.webp"
                alt="Quanto mascot"
                width="180"
                height="194"
                loading="lazy"
                decoding="async"
                initial={shouldReduce ? false : { rotate: -6, scale: 0.96 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={SPRING_SNAPPY}
              />
            </motion.button>

            <button type="button" className="quanto-bubble" onClick={cycleFact}>
              <span className="quanto-bubble__who">{t('hero.quantoName')}</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={factIdx}
                  className="quanto-bubble__txt"
                  initial={shouldReduce ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  {facts[factIdx]}
                </motion.span>
              </AnimatePresence>
              <span className="quanto-bubble__hint">{t('hero.quantoHint')}</span>
            </button>
          </div>
        </div>

        {/* Open Architectural Ledger (Clean hairlines, zero boxed-in cards) */}
        <dl className="stat-ledger">
          {CLUB_STATS.map((s, i) => (
            <div key={i} className="stat-ledger__item">
              <dt>
                <CountUp
                  value={s.value}
                  prefix={s.prefix}
                  format={s.value !== 2022}
                  animate={s.value !== 2022}
                />
              </dt>
              <dd>{pick(s.label)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ==========================================================================
   SIGNATURE MOMENTS — CLEAN UNOBSTRUCTED EDITORIAL PHOTO CARDS
   ========================================================================== */
function SpatialMomentsBento() {
  const { t, pick } = useLang();

  const items = useMemo(() => (
    FEATURED_SERIES_IDS.map((id) => {
      const s = SERIES.find((x) => x.id === id);
      if (!s) return null;
      const acts = ACTIVITIES.filter((a) => a.series === id);
      const img = s.image || acts.find((a) => a.image)?.image || '';
      return { ...s, n: acts.length, img };
    }).filter(Boolean)
  ), []);

  return (
    <section className="band" aria-labelledby="moments-h">
      <div className="wrap">
        <div className="band-head">
          <div className="band-head__text">
            <p className="kicker">{t('home.momentsKicker')}</p>
            <h2 id="moments-h" className="h2"><RevealWords text={t('home.momentsTitle')} /></h2>
            <p className="lead">{t('home.momentsLead')}</p>
          </div>
          <Link to="/activities" className="text-link">
            <span>{t('recent.all')}</span>
            <DirArrow size={15} />
          </Link>
        </div>

        {/* Clean Unobstructed Editorial Photo Cards — zero overlays on faces! */}
        <div className="moments-grid">
          {items.map((s, i) => {
            const wide = i < 2;
            return (
              <FadeLift key={s.id} delay={(i % 3) * 0.05} className={wide ? 'mcard-col--wide' : 'mcard-col'}>
                <Link to={`/activities?series=${s.id}`} className="mcard">
                  <Frame src={s.img} alt={s.name} ratio={wide ? '16 / 10' : '3 / 2'} />
                  <div className="mcard__body">
                    <div className="mcard__top">
                      <h3 className="mcard__title" dir="ltr">{s.name}</h3>
                      <span className="mcard__count">
                        <bdi>{s.editions ? t('series.editions', { n: s.editions }) : t('series.count', { n: s.n })}</bdi>
                      </span>
                    </div>
                    <p className="mcard__note">{pick(s.note)}</p>
                  </div>
                </Link>
              </FadeLift>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   COMPACT QSCIENCE ZONE — CLICKABLE & SCROLLABLE STACKED PAGES BEHIND COVER
   ========================================================================== */
function CompactQscienceSoon() {
  const { t } = useLang();
  return (
    <section className="band band--compact" aria-labelledby="q-h">
      <div className="wrap">
        <div className="qcompact qcompact--soon">
          <div className="qcompact__layout">
            <div className="qcompact__copy">
              <div className="qsoon-headrow">
                <p className="kicker">{t('home.paperKicker')}</p>
                <span className="qcompact__soon-pill">
                  <span className="status__dot" aria-hidden="true" />
                  <span>{t('q.comingBadge')}</span>
                </span>
              </div>
              <h2 id="q-h" className="qcompact__title"><bdi dir="ltr">Qscience</bdi></h2>
              <p className="qcompact__lead">{t('q.comingHomeText')}</p>
              <div className="qcompact__actions">
                <Link to="/qscience" className="btn btn--glass btn--small">
                  <span>{t('q.comingBtnHome')}</span>
                  <DirArrow size={14} />
                </Link>
              </div>
            </div>

            <div className="qcompact__visual" aria-hidden="true">
              <Link to="/qscience" className="qsoon-card" tabIndex={-1}>
                <span className="qsoon-card__orbit" />
                <img src="/logo/quanta-atom-white.svg" alt="" width="28" height="28" />
                <span className="qsoon-card__kicker">QSCIENCE</span>
                <span className="qsoon-card__title">{t('q.comingBadge')}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CompactQscienceFull() {
  const { t, pick } = useLang();
  const issue = MAGAZINE_ISSUES[0];
  const shouldReduce = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const [zoomSrc, setZoomSrc] = useState(null);
  const stripRef = useRef(null);

  const spreads = useMemo(() => [
    issue.previewSpreads[1],
    issue.previewSpreads[2],
    issue.previewSpreads[3],
    issue.previewSpreads[5],
    issue.previewSpreads[7],
  ].filter(Boolean), [issue]);

  useEffect(() => {
    if (!zoomSrc) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setZoomSrc(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomSrc]);

  const onStripWheel = (e) => {
    if (!expanded || !stripRef.current) return;
    const el = stripRef.current;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && el.scrollWidth > el.clientWidth + 4) {
      const atStart = el.scrollLeft <= 2 && e.deltaY < 0;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 && e.deltaY > 0;
      if (!atStart && !atEnd) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    }
  };

  return (
    <section className="band band--compact" aria-labelledby="q-h">
      <div className="wrap">
        <div className={`qcompact ${expanded ? 'is-expanded' : ''}`}>
          <div className="qcompact__layout">
            <div className="qcompact__copy">
              <p className="kicker">{t('home.paperKicker')}</p>
              <h2 id="q-h" className="qcompact__title"><bdi dir="ltr">{t('home.paperTitle')}</bdi></h2>
              <p className="qcompact__meta">
                <span>{pick(issue.theme)}</span>
                <span aria-hidden="true">·</span>
                <span><bdi dir="ltr">{issue.metrics[0].val}</bdi> {t('q.pages')}</span>
                <span aria-hidden="true">·</span>
                <span><bdi dir="ltr">{issue.metrics[3].val}</bdi> {t('q.writers')}</span>
              </p>
              <p className="qcompact__lead">{pick(issue.headline)}</p>

              <div className="qcompact__actions">
                <Link to="/qscience" className="btn btn--glow btn--small">
                  <span>{t('q.open')}</span>
                  <DirArrow size={14} />
                </Link>
                <a href={issue.pdfUrl} className="btn btn--glass btn--small" target="_blank" rel="noopener noreferrer">
                  <span>{t('q.read')}</span>
                </a>
                <button
                  type="button"
                  className="btn btn--glass btn--small"
                  onClick={() => setExpanded((v) => !v)}
                >
                  <Layers size={14} strokeWidth={1.7} aria-hidden="true" />
                  <span>{expanded ? t('home.paperClose') : t('home.paperFan')}</span>
                </button>
              </div>
            </div>

            <div className="qcompact__visual">
              {!expanded ? (
                <button
                  type="button"
                  className="qstack"
                  onClick={() => setExpanded(true)}
                  aria-label={t('home.paperFan')}
                >
                  {spreads.slice(0, 3).map((sp, i) => (
                    <span
                      key={sp.src}
                      className="qstack__behind"
                      style={{ '--si': i + 1 }}
                      aria-hidden="true"
                    >
                      <img src={sp.src} alt="" width="1800" height="1273" loading="lazy" />
                    </span>
                  ))}
                  <span className="qstack__cover">
                    <img
                      src={issue.coverImage}
                      alt={`Qscience ${issue.number}`}
                      width="1101"
                      height="1557"
                      loading="lazy"
                    />
                  </span>
                </button>
              ) : (
                <div ref={stripRef} className="qstrip" dir="ltr" onWheel={onStripWheel}>
                  <motion.button
                    type="button"
                    className="qstrip__item qstrip__item--cover"
                    initial={shouldReduce ? false : { opacity: 0.6, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={SPRING_SMOOTH}
                    onClick={() => setExpanded(false)}
                    title={t('home.paperClose')}
                  >
                    <img src={issue.coverImage} alt={`Qscience ${issue.number}`} width="1101" height="1557" />
                  </motion.button>

                  {spreads.map((sp, i) => (
                    <motion.button
                      key={sp.src}
                      type="button"
                      className="qstrip__item qstrip__item--spread"
                      initial={shouldReduce ? false : { opacity: 0, x: -28 * (i + 1) }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ ...SPRING_SMOOTH, delay: i * 0.04 }}
                      onClick={() => setZoomSrc(sp.src)}
                    >
                      <img src={sp.src} alt={pick(sp.label)} width="1800" height="1273" loading="lazy" />
                    </motion.button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {zoomSrc && (
          <motion.div
            className="zoom"
            role="dialog"
            aria-modal="true"
            initial={shouldReduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            onClick={() => setZoomSrc(null)}
          >
            <img src={zoomSrc} alt="" onClick={(e) => e.stopPropagation()} />
            <button type="button" className="zoom__close" autoFocus onClick={() => setZoomSrc(null)}>
              <X size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>{t('nav.close')}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function CompactQscienceDeck() {
  return MAGAZINE_PUBLISHED ? <CompactQscienceFull /> : <CompactQscienceSoon />;
}

/* ==========================================================================
   LEADERSHIP — INFINITE AUTO-LOOPING + LEFT/RIGHT SCROLLABLE RAIL
   ========================================================================== */
function BoardAutoCarousel() {
  const { t, pick, dir } = useLang();
  const shouldReduce = useReducedMotion();
  const trackRef = useRef(null);
  const hoverPausedRef = useRef(false);
  const [userPaused, setUserPaused] = useState(false);
  const userPausedRef = useRef(false);
  const dragRef = useRef({ active: false, startX: 0, startLeft: 0, moved: false });

  useEffect(() => { userPausedRef.current = userPaused; }, [userPaused]);

  const loopedMembers = useMemo(
    () => [...EXECUTIVE_BOARD, ...EXECUTIVE_BOARD, ...EXECUTIVE_BOARD],
    [],
  );

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;

    let setWidth = 0;
    const measureSetWidth = () => {
      const next = el.scrollWidth / 3;
      if (next > 0) setWidth = next;
      return setWidth;
    };

    const initCenter = () => {
      const w = setWidth || measureSetWidth();
      if (w > 0 && el.scrollLeft < 10) el.scrollLeft = w;
    };

    const normalizeLoop = () => {
      const w = setWidth || measureSetWidth();
      if (w <= 0) return;
      if (el.scrollLeft >= w * 2) el.scrollLeft -= w;
      else if (el.scrollLeft <= 2) el.scrollLeft += w;
    };

    measureSetWidth();
    initCenter();
    el.addEventListener('scroll', normalizeLoop, { passive: true });

    let rafId = 0;
    let subpx = 0;
    let inView = false;
    let pageVisible = typeof document === 'undefined' || document.visibilityState !== 'hidden';

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = () => {
      if (!inView || !pageVisible || shouldReduce) {
        rafId = 0;
        return;
      }
      if (!hoverPausedRef.current && !userPausedRef.current && !dragRef.current.active) {
        subpx += 0.75;
        if (subpx >= 1) {
          const step = Math.floor(subpx);
          el.scrollLeft += step;
          subpx -= step;
          normalizeLoop();
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (inView && pageVisible && !shouldReduce) {
        if (!rafId) rafId = requestAnimationFrame(tick);
      } else {
        stopLoop();
      }
    };

    const ro = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          measureSetWidth();
        })
      : null;
    if (ro) ro.observe(el);

    const io = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          (entries) => {
            inView = entries.some((entry) => entry.isIntersecting);
            if (inView) {
              measureSetWidth();
              initCenter();
            }
            syncLoop();
          },
          { rootMargin: '200px 0px' },
        )
      : null;

    if (io) {
      io.observe(el);
    } else {
      inView = true;
      syncLoop();
    }

    const onVisibilityChange = () => {
      pageVisible = document.visibilityState !== 'hidden';
      syncLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stopLoop();
      el.removeEventListener('scroll', normalizeLoop);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (ro) ro.disconnect();
      if (io) io.disconnect();
    };
  }, [shouldReduce]);

  const nudge = (delta) => {
    const el = trackRef.current;
    if (!el) return;
    hoverPausedRef.current = true;
    el.scrollBy({ left: delta, behavior: shouldReduce ? 'auto' : 'smooth' });
    setTimeout(() => { hoverPausedRef.current = false; }, 1100);
  };

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    dragRef.current = { active: true, startX: e.clientX, startLeft: el.scrollLeft, moved: false };
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active || !trackRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) dragRef.current.moved = true;
    trackRef.current.scrollLeft = dragRef.current.startLeft - dx;
  };

  const onPointerUp = () => { dragRef.current.active = false; };

  return (
    <section className="band" aria-labelledby="tm-h">
      <div className="wrap">
        <div className="band-head">
          <div className="band-head__text">
            <p className="kicker">{t('home.teamKicker')}</p>
            <h2 id="tm-h" className="h2"><RevealWords text={t('home.teamTitle')} /></h2>
            <p className="lead">{t('home.teamLead')}</p>
          </div>

          <div className="board-ctrls">
            <div className="board-arrows" dir="ltr">
              <button type="button" className="icon-sq" aria-label="Scroll left" onClick={() => nudge(-300)}>
                <ChevronLeft size={16} strokeWidth={1.8} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-sq"
                aria-label={userPaused ? 'Play auto scroll' : 'Pause auto scroll'}
                onClick={() => setUserPaused((v) => !v)}
              >
                {userPaused ? <Play size={14} strokeWidth={1.8} aria-hidden="true" /> : <Pause size={14} strokeWidth={1.8} aria-hidden="true" />}
              </button>
              <button type="button" className="icon-sq" aria-label="Scroll right" onClick={() => nudge(300)}>
                <ChevronRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            <Link to="/team" className="text-link">
              <span>{t('team.home')}</span>
              <DirArrow size={15} />
            </Link>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="board-rail"
        dir="ltr"
        onMouseEnter={() => { hoverPausedRef.current = true; }}
        onMouseLeave={() => { hoverPausedRef.current = false; onPointerUp(); }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <ul className="board-track">
          {loopedMembers.map((m, i) => (
            <li key={`${m.id}-${i}`} className="board-slide" dir={dir}>
              <Link
                to={`/team/${m.id}`}
                className="pcard"
                draggable={false}
                onClick={(e) => {
                  if (dragRef.current.moved) e.preventDefault();
                }}
              >
                <Frame src={m.image} alt={m.name} ratio="4 / 5" />
                <div className="pcard__info">
                  <span className="pcard__name" lang="fr">{m.name}</span>
                  <span className="pcard__role">{pick(m.role)}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="wrap">
        <Partners />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <SpatialHero />
      <ManifestoSection />
      <LaptopLabShowcase />
      <SpatialMomentsBento />
      <SeasonSplitFlap />
      <CompactQscienceDeck />
      <BoardAutoCarousel />
    </>
  );
}
