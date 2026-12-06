import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLang } from '../i18n.jsx';
import { SEASONS } from '../data/club.js';
import { DirArrow } from './ui.jsx';
import { EASE_OUT_EXPO, RevealWords } from './MotionPrimitives.jsx';

const FLAP_SEASONS = {
  '2022-2023': {
    accent: '#7FDCEA',
    quanto: '/images/quanto/pose-1-founding.webp',
    anim: { rotate: [-2, 2, -2], y: [0, -3, 0] },
  },
  '2023-2024': {
    accent: '#38BDF8',
    quanto: '/images/quanto/pose-2-wave.webp',
    anim: { y: [0, -7, 0], rotate: [-1.5, 2.5, -1.5] },
  },
  '2024-2025': {
    accent: '#22B8CF',
    quanto: '/images/quanto/pose-3-chart.webp',
    anim: { y: [0, -4, 0], scale: [1, 1.025, 1] },
  },
  '2025-2026': {
    accent: '#F2994A',
    quanto: '/images/quanto/pose-4-tablet.webp',
    anim: { y: [0, -5, 0], rotate: [1, -1.5, 1] },
  },
  '2026-2027': {
    accent: '#2FB36D',
    quanto: '/images/quanto/pose-5-celebrate.webp',
    anim: { y: [0, -9, 0], rotate: [-3, 3, -3] },
  },
};

/**
 * Clean optical odometer digit slot: rolls vertically only when the digit changes,
 * keeping steady numerals rock-solid with zero seam cuts across digits.
 */
function YearDigit({ char, shouldReduce }) {
  return (
    <span className="year-slot" aria-hidden="true">
      <AnimatePresence initial={false}>
        <motion.span
          key={char}
          className="year-slot__glyph"
          initial={shouldReduce ? false : { y: '0.52em', opacity: 0 }}
          animate={{ y: '0em', opacity: 1 }}
          exit={shouldReduce ? { opacity: 0 } : { y: '-0.52em', opacity: 0, position: 'absolute', insetInline: 0 }}
          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
        >
          {char}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function SeasonSplitFlap() {
  const { t, pick, dir, lp } = useLang();
  const shouldReduce = useReducedMotion();
  const runwayRef = useRef(null);
  const scaleRef = useRef(null);
  const scrubDownRef = useRef(false);
  const didSwipeRef = useRef(false);
  const lockTimerRef = useRef(0);
  const jumpUntilRef = useRef(0);
  const inView = useInView(runwayRef, { margin: '100px 0px' });

  const [active, setActive] = useState(0);
  const total = SEASONS.length;

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  // Sticky locked scroll works across BOTH Desktop AND Mobile!
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (performance.now() < jumpUntilRef.current) return;
    const nextIdx = Math.min(total - 1, Math.max(0, Math.floor(v * total * 0.999)));
    setActive((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const selectSeason = useCallback(
    (targetIdx, syncScroll = true) => {
      const clamped = ((targetIdx % total) + total) % total;
      setActive(clamped);

      if (!syncScroll) return;
      const el = runwayRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const isPinned = rect.top <= 48 && rect.bottom >= window.innerHeight - 48;
      if (!isPinned && syncScroll !== 'force') return;

      jumpUntilRef.current = performance.now() + 680;
      const topAbs = rect.top + window.scrollY;
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const frac = total > 1 ? (clamped + 0.35) / total : 0;
      window.scrollTo({
        top: topAbs + frac * scrollable,
        behavior: shouldReduce || syncScroll === 'instant' ? 'auto' : 'smooth',
      });
    },
    [shouldReduce, total],
  );

  // Desktop discrete wheel stepping through years — >= 900px only
  useEffect(() => {
    if (shouldReduce || typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(min-width: 900px)');

    const onWheel = (e) => {
      const el = runwayRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const isPinned = rect.top <= 16 && rect.bottom >= window.innerHeight - 16;
      if (!isPinned || Math.abs(e.deltaY) < 12) return;

      const dirY = e.deltaY > 0 ? 1 : -1;
      if (dirY < 0 && active <= 0) return;
      if (dirY > 0 && active >= total - 1) return;

      e.preventDefault();
      const now = performance.now();
      if (now - lockTimerRef.current < 400) return;
      lockTimerRef.current = now;
      selectSeason(active + dirY, 'force');
    };

    const syncListener = () => {
      window.removeEventListener('wheel', onWheel);
      if (mq.matches) window.addEventListener('wheel', onWheel, { passive: false });
    };
    syncListener();
    mq.addEventListener('change', syncListener);
    return () => {
      mq.removeEventListener('change', syncListener);
      window.removeEventListener('wheel', onWheel);
    };
  }, [active, selectSeason, shouldReduce, total]);

  const scrubFromClientX = (clientX, mode = true) => {
    const el = scaleRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    let ratio = (clientX - rect.left) / Math.max(1, rect.width);
    if (dir === 'rtl') ratio = 1 - ratio;
    const idx = Math.floor(Math.max(0, Math.min(0.999, ratio)) * total);
    if (idx !== active) selectSeason(idx, mode);
  };

  const season = SEASONS[active];
  const cfg = FLAP_SEASONS[season.id] || FLAP_SEASONS['2022-2023'];
  const startDigits = season.id.slice(0, 4).split('');
  const endDigits = season.id.slice(5, 9).split('');
  const seasonBadge = t('home.seasonOrdinal', { n: String(active + 1).padStart(2, '0') });
  const archiveUrl = season.id === '2022-2023' ? '/activities' : `/activities?season=${season.id}`;
  const isFirst = active === 0;
  const isLast = active === total - 1;
  const rtlMul = dir === 'rtl' ? -1 : 1;
  const railPct = total > 1 ? (active / (total - 1)) * 100 : 0;

  const onFlapSwipeEnd = (_, info) => {
    if (Math.abs(info.offset.x) > 30) didSwipeRef.current = true;
    if (info.offset.x * rtlMul < -38) {
      selectSeason(Math.min(total - 1, active + 1), true);
    } else if (info.offset.x * rtlMul > 38) {
      selectSeason(Math.max(0, active - 1), true);
    }
  };

  return (
    <section
      id="season-flaps"
      ref={runwayRef}
      className={`flap-runway${shouldReduce ? ' is-reduced' : ''}`}
      aria-labelledby="seasons-h"
      style={{ '--era-c': cfg.accent }}
    >
      <div className="flap-sticky">
        <div className="wrap flap-stage">
          {/* Shared Clean Top Heading */}
          <div className="flap-head">
            <div>
              <p className="kicker">{t('home.seasonsLabel')}</p>
              <h2 id="seasons-h" className="h2">
                <RevealWords text={t('home.seasonsTitle')} />
              </h2>
            </div>

            <Link to={lp('/activities')} className="text-link">
              <span>{t('recent.all')}</span>
              <DirArrow size={15} />
            </Link>
          </div>

          <div className="flap-layout">
            {/* Hardware Showcase Duet: Custom Action Quanto + 3D Split-Flap Digits */}
            <div className="flap-hardware-col">
              <div className="flap-duet">
                {/* Spotlight Animated Quanto Actor Switching Across All 5 Season Poses */}
                <div className="flap-actor-stage" aria-hidden="true">
                  <div className="flap-actor-glow" />
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={cfg.quanto}
                      className="flap-actor-wrap"
                      initial={shouldReduce ? false : { opacity: 0, y: 18, scale: 0.86, rotate: -6 }}
                      animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                      exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -14, scale: 0.88, rotate: 6 }}
                      transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                    >
                      <motion.img
                        src={cfg.quanto}
                        alt=""
                        className="flap-actor-img"
                        animate={shouldReduce || !inView ? undefined : cfg.anim}
                        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                      />
                    </motion.div>
                  </AnimatePresence>
                  <div className="flap-actor-shadow" />
                </div>

                {/* Clean Luminous Typographic Year Stage */}
                <motion.div
                  className="season-year"
                  role="button"
                  tabIndex={0}
                  aria-label={`${season.id.replace('-', '–')} · ${pick(season.name)}`}
                  drag={shouldReduce ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  dragDirectionLock
                  onDragStart={() => {
                    didSwipeRef.current = false;
                  }}
                  onDragEnd={onFlapSwipeEnd}
                  onClick={() => {
                    if (didSwipeRef.current) {
                      didSwipeRef.current = false;
                      return;
                    }
                    selectSeason((active + 1) % total, true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight') selectSeason(Math.min(total - 1, active + 1), true);
                    if (e.key === 'ArrowLeft') selectSeason(Math.max(0, active - 1), true);
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      selectSeason((active + 1) % total, true);
                    }
                  }}
                >
                  <span className="season-year__badge">
                    <i aria-hidden="true" />
                    <span>{seasonBadge}</span>
                  </span>

                  <div className="season-year__digits" dir="ltr">
                    <span className="season-year__primary">
                      {startDigits.map((ch, idx) => (
                        <YearDigit key={`s-${idx}`} char={ch} shouldReduce={shouldReduce} />
                      ))}
                    </span>

                    <span className="season-year__end" aria-hidden="true">
                      <span className="season-year__sep">–</span>
                      {endDigits.map((ch, idx) => (
                        <YearDigit key={`e-${idx}`} char={ch} shouldReduce={shouldReduce} />
                      ))}
                    </span>
                  </div>

                  <span className="season-year__underline" aria-hidden="true" />
                </motion.div>
              </div>

              {/* Illuminated Timeline Progress Track + Year Ticks + Step Arrows */}
              <div className="flap-controls">
                <div
                  ref={scaleRef}
                  className="flap-ruler"
                  role="tablist"
                  aria-label={t('seasons.title')}
                  onPointerDown={(e) => {
                    scrubDownRef.current = true;
                    scrubFromClientX(e.clientX, false);
                  }}
                  onPointerMove={(e) => {
                    if (scrubDownRef.current) scrubFromClientX(e.clientX, false);
                  }}
                  onPointerUp={() => {
                    if (scrubDownRef.current) {
                      scrubDownRef.current = false;
                      selectSeason(active, 'instant');
                    }
                  }}
                  onPointerCancel={() => {
                    scrubDownRef.current = false;
                  }}
                  onPointerLeave={() => {
                    scrubDownRef.current = false;
                  }}
                >
                  <div className="flap-track" aria-hidden="true">
                    <div className="flap-track__fill" style={{ width: `${railPct}%` }} />
                  </div>
                  {SEASONS.map((s, i) => {
                    const on = i === active;
                    const passed = i <= active;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={on}
                        className={`flap-tick ${on ? 'is-on' : ''} ${passed ? 'is-passed' : ''}`}
                        onClick={() => selectSeason(i, true)}
                      >
                        <span className="flap-tick__pin" aria-hidden="true" />
                        <span className="flap-tick__yr" dir="ltr">
                          {s.id.slice(0, 4)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flap-arrows">
                  <button
                    type="button"
                    className="icon-sq icon-sq--sm"
                    disabled={isFirst}
                    aria-label={t('home.seasonsPrev')}
                    onClick={() => selectSeason(active - 1, true)}
                  >
                    {dir === 'rtl' ? <ChevronRight size={15} aria-hidden="true" /> : <ChevronLeft size={15} aria-hidden="true" />}
                  </button>
                  <button
                    type="button"
                    className="icon-sq icon-sq--sm"
                    disabled={isLast}
                    aria-label={t('home.seasonsNext')}
                    onClick={() => selectSeason(active + 1, true)}
                  >
                    {dir === 'rtl' ? <ChevronLeft size={15} aria-hidden="true" /> : <ChevronRight size={15} aria-hidden="true" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Clean Open Typography Copy */}
            <div className="flap-info-col">
              <AnimatePresence mode="wait">
                <motion.div
                  key={season.id}
                  className="flap-copy"
                  initial={shouldReduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -5 }}
                  transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                >
                  <div className="flap-era-row">
                    <h3 className="flap-era">{pick(season.name)}</h3>
                    <span className="flap-stat">{pick(season.countLabel)}</span>
                  </div>
                  <p className="flap-text">{pick(season.text)}</p>
                </motion.div>
              </AnimatePresence>

              <div className="flap-foot">
                <Link to={lp(archiveUrl)} className="text-link">
                  <span>
                    {season.id === '2022-2023'
                      ? t('home.seasonsExploreAll')
                      : t('home.seasonsExplore', { season: season.id.replace('-', '–') })}
                  </span>
                  <DirArrow size={14} />
                </Link>

                <span className="flap-hint">{t('home.seasonsHint')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
