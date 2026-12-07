import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers, Pause, Play, X } from 'lucide-react';
import { useLang } from '../i18n.jsx';
import { SpatialHero } from '../components/SpatialHero.jsx';
import { LaptopLabShowcase } from '../components/LaptopLabShowcase.jsx';
import { SeasonSplitFlap } from '../components/SeasonSplitFlap.jsx';
import { QscienceSoonFolio } from '../components/QscienceSoonFolio.jsx';
import { DirArrow, Frame } from '../components/ui.jsx';
import { useAutoRail } from '../hooks/useAutoRail.js';
import {
  CountUp,
  EASE_OUT_EXPO,
  FadeLift,
  RevealWords,
  SPRING_SMOOTH,
  SPRING_SNAPPY,
  ScrollLitManifesto,
} from '../components/MotionPrimitives.jsx';
import { FEATURED_SERIES_COUNTS } from '../data/homeSummary.js';
import { getMobileThumbSrc, getSrcSet } from '../data/mediaVariants.js';
import { MAGAZINE_ISSUES, MAGAZINE_PUBLISHED, QSCIENCE_ISSUE02_FORM_URL } from '../data/magazine.js';
import { trackQscienceEvent } from '../lib/qscienceMetrics.js';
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
              <span aria-live="polite" style={{ display: 'contents' }}>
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
              </span>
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
  const { t, pick, lp } = useLang();

  const items = useMemo(() => (
    FEATURED_SERIES_IDS.map((id) => {
      const s = SERIES.find((x) => x.id === id);
      if (!s) return null;
      const summary = FEATURED_SERIES_COUNTS[id];
      const img = s.image || summary?.image || '';
      return { ...s, n: summary?.count || 0, img };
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
          <Link to={lp('/activities')} className="text-link">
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
                <Link to={lp(`/activities?series=${s.id}`)} className="mcard">
                  <Frame
                    src={s.img}
                    alt={s.name}
                    ratio={wide ? '16 / 10' : '3 / 2'}
                    sizes={wide ? '(max-width: 640px) 92vw, 46vw' : '(max-width: 640px) 92vw, 31vw'}
                  />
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
  const { t, lp } = useLang();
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
                <Link to={lp('/qscience')} className="btn btn--glass btn--small">
                  <span>{t('q.comingBtnHome')}</span>
                  <DirArrow size={14} />
                </Link>
              </div>
            </div>

            <div className="qcompact__visual">
              <Link to={lp('/qscience')} className="qfolio-link" aria-label={t('q.comingBtnHome')}>
                <QscienceSoonFolio />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CompactQscienceFull() {
  const { t, pick, lp } = useLang();
  const issue = MAGAZINE_ISSUES[0];
  const shouldReduce = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const [zoomItem, setZoomItem] = useState(null);
  const stripRef = useRef(null);
  const zoomTriggerRef = useRef(null);

  const spreads = useMemo(() => [
    issue.previewSpreads[1],
    issue.previewSpreads[2],
    issue.previewSpreads[3],
    issue.previewSpreads[5],
    issue.previewSpreads[7],
  ].filter(Boolean), [issue]);

  const openZoom = (sp) => {
    zoomTriggerRef.current = document.activeElement;
    setZoomItem(sp);
  };

  const closeZoom = () => {
    setZoomItem(null);
    requestAnimationFrame(() => zoomTriggerRef.current?.focus?.());
  };

  useEffect(() => {
    if (!zoomItem) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') closeZoom(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [zoomItem]);

  useEffect(() => {
    const el = stripRef.current;
    if (!expanded || !el) return undefined;
    const onStripWheel = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && el.scrollWidth > el.clientWidth + 4) {
        const atStart = el.scrollLeft <= 2 && e.deltaY < 0;
        const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 && e.deltaY > 0;
        if (!atStart && !atEnd) {
          e.preventDefault();
          el.scrollLeft += e.deltaY;
        }
      }
    };
    el.addEventListener('wheel', onStripWheel, { passive: false });
    return () => el.removeEventListener('wheel', onStripWheel);
  }, [expanded]);

  return (
    <section className="band band--compact" aria-labelledby="q-h">
      <div className="wrap">
        <div className={`qcompact ${expanded ? 'is-expanded' : ''}`}>
          <div className="qcompact__layout">
            <div className="qcompact__copy">
              <p className="kicker">{t('home.paperKicker')}</p>
              <h2 id="q-h" className="qcompact__title">{t('home.paperTitle')}</h2>
              <p className="qcompact__meta">
                <span>{pick(issue.theme)}</span>
                <span aria-hidden="true">·</span>
                <span><bdi dir="ltr">{issue.metrics[0].val}</bdi> {t('q.pages')}</span>
                <span aria-hidden="true">·</span>
                <span><bdi dir="ltr">{issue.metrics[3].val}</bdi> {t('q.writers')}</span>
              </p>
              <p className="qcompact__lead">{pick(issue.headline)}</p>

              <div className="qcompact__actions">
                <Link to={lp('/qscience')} className="btn btn--glow btn--small">
                  <span>{t('q.open')}</span>
                  <DirArrow size={14} />
                </Link>
                <a
                  href={issue.pdfUrl}
                  className="btn btn--glass btn--small"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackQscienceEvent('read')}
                >
                  <span>{t('q.read')}</span>
                </a>
                <a href={QSCIENCE_ISSUE02_FORM_URL} className="btn btn--glass btn--small" target="_blank" rel="noopener noreferrer">
                  <span>{t('q.write')}</span>
                  <ArrowUpRight className="ext-arrow" size={13} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="btn btn--glass btn--small"
                  onClick={() => setExpanded((v) => !v)}
                  aria-expanded={expanded}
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
                      <img src={getMobileThumbSrc(sp.src)} alt="" width="480" height="339" loading="lazy" decoding="async" />
                    </span>
                  ))}
                  <span className="qstack__cover">
                    <img
                      src={issue.coverImage}
                      srcSet={getSrcSet(issue.coverImage)}
                      sizes="(max-width: 640px) 160px, 200px"
                      alt={`Qscience ${issue.number}`}
                      width="1240"
                      height="1754"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                </button>
              ) : (
                <div ref={stripRef} className="qstrip" dir="ltr">
                  <motion.button
                    type="button"
                    className="qstrip__item qstrip__item--cover"
                    initial={shouldReduce ? false : { opacity: 0.6, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={SPRING_SMOOTH}
                    onClick={() => setExpanded(false)}
                    title={t('home.paperClose')}
                    aria-label={t('home.paperClose')}
                  >
                    <img
                      src={issue.coverImage}
                      srcSet={getSrcSet(issue.coverImage)}
                      sizes="180px"
                      alt={`Qscience ${issue.number}`}
                      width="1240"
                      height="1754"
                      decoding="async"
                    />
                  </motion.button>

                  {spreads.map((sp, i) => (
                    <motion.button
                      key={sp.src}
                      type="button"
                      className="qstrip__item qstrip__item--spread"
                      initial={shouldReduce ? false : { opacity: 0, x: -28 * (i + 1) }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ ...SPRING_SMOOTH, delay: i * 0.04 }}
                      onClick={() => openZoom(sp)}
                      aria-label={pick(sp.label)}
                    >
                      <img
                        src={sp.src}
                        srcSet={getSrcSet(sp.src)}
                        sizes="(max-width: 640px) 300px, 340px"
                        alt={pick(sp.label)}
                        width="1800"
                        height="1273"
                        loading="lazy"
                        decoding="async"
                      />
                    </motion.button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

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
            onClick={closeZoom}
          >
            <img src={zoomItem.src} alt={pick(zoomItem.label)} onClick={(e) => e.stopPropagation()} />
            <button type="button" className="zoom__close" autoFocus onClick={closeZoom}>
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
  const { t, pick, dir, lp } = useLang();
  const shouldReduce = useReducedMotion();
  const [userPaused, setUserPaused] = useState(false);

  const loopedMembers = useMemo(
    () => [0, 1, 2].flatMap((copy) => EXECUTIVE_BOARD.map((m) => ({ m, copy }))),
    [],
  );

  const { trackRef, dragRef, nudge, handlers } = useAutoRail({
    speed: 0.75,
    shouldReduce,
    paused: userPaused,
  });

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
              <button type="button" className="icon-sq" aria-label={t('nav.scrollLeft')} onClick={() => nudge(-300)}>
                <ChevronLeft size={16} strokeWidth={1.8} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-sq"
                aria-label={userPaused ? t('nav.resume') : t('nav.pause')}
                onClick={() => setUserPaused((v) => !v)}
              >
                {userPaused ? <Play size={14} strokeWidth={1.8} aria-hidden="true" /> : <Pause size={14} strokeWidth={1.8} aria-hidden="true" />}
              </button>
              <button type="button" className="icon-sq" aria-label={t('nav.scrollRight')} onClick={() => nudge(300)}>
                <ChevronRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            <Link to={lp('/team')} className="text-link">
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
        {...handlers}
      >
        <ul className="board-track">
          {loopedMembers.map(({ m, copy }, i) => {
            const cloned = copy !== 0;
            return (
              <li key={`${copy}-${m.id}-${i}`} className="board-slide" dir={dir} aria-hidden={cloned || undefined}>
                <Link
                  to={lp(`/team/${m.id}`)}
                  className="pcard"
                  draggable={false}
                  tabIndex={cloned ? -1 : undefined}
                  onClick={(e) => {
                    if (dragRef.current.moved) e.preventDefault();
                  }}
                >
                  <Frame src={m.image} alt={cloned ? '' : m.name} ratio="4 / 5" sizes="(max-width: 640px) 185px, 240px" />
                  <div className="pcard__info">
                    <span className="pcard__name" lang="fr">{m.name}</span>
                    <span className="pcard__role">{pick(m.role)}</span>
                  </div>
                </Link>
              </li>
            );
          })}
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
