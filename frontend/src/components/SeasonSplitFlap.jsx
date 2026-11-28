import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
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
 * Physical Solari split-flap character plate with 2-stage hinged drop animation.
 */
function FlapDigit({ char, shouldReduce }) {
  const [shown, setShown] = useState(char);
  const [prev, setPrev] = useState(char);
  const [flipKey, setFlipKey] = useState(0);
  const shownRef = useRef(char);

  useEffect(() => {
    if (char === shownRef.current) return undefined;
    const oldChar = shownRef.current;
    shownRef.current = char;

    if (shouldReduce) {
      setShown(char);
      setPrev(char);
      return undefined;
    }

    setPrev(oldChar);
    setShown(char);
    setFlipKey((k) => k + 1);

    const timer = setTimeout(() => {
      setPrev(char);
    }, 340);
    return () => clearTimeout(timer);
  }, [char, shouldReduce]);

  const isFlipping = !shouldReduce && prev !== shown;

  return (
    <span className="flap-unit" aria-hidden="true">
      <span className="flap-half flap-half--top">
        <span className="flap-glyph">{shown}</span>
      </span>

      <span className="flap-half flap-half--bot">
        <span className="flap-glyph">{isFlipping ? prev : shown}</span>
      </span>

      {isFlipping && (
        <motion.span
          key={`top-${flipKey}`}
          className="flap-half flap-half--top flap-leaf--top"
          initial={{ rotateX: 0 }}
          animate={{ rotateX: -90 }}
          transition={{ duration: 0.16, ease: 'easeIn' }}
        >
          <span className="flap-glyph">{prev}</span>
        </motion.span>
      )}

      {isFlipping && (
        <motion.span
          key={`bot-${flipKey}`}
          className="flap-half flap-half--bot flap-leaf--bot"
          initial={{ rotateX: 90 }}
          animate={{ rotateX: 0 }}
          transition={{ duration: 0.17, delay: 0.15, ease: 'easeOut' }}
        >
          <span className="flap-glyph">{shown}</span>
        </motion.span>
      )}

      <span className="flap-seam" />
    </span>
  );
}

export function SeasonSplitFlap() {
  const { t, pick, dir } = useLang();
  const shouldReduce = useReducedMotion();
  const runwayRef = useRef(null);
  const scaleRef = useRef(null);
  const scrubDownRef = useRef(false);
  const didSwipeRef = useRef(false);
  const lockTimerRef = useRef(0);
  const jumpUntilRef = useRef(0);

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
        behavior: shouldReduce ? 'auto' : 'smooth',
      });
    },
    [shouldReduce, total],
  );

  // Desktop discrete wheel stepping through years — cleanly releases at bookends
  useEffect(() => {
    const onWheel = (e) => {
      if (window.innerWidth < 900 || shouldReduce) return;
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

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [active, selectSeason, shouldReduce, total]);

  const scrubFromClientX = (clientX) => {
    const el = scaleRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    let ratio = (clientX - rect.left) / Math.max(1, rect.width);
    if (dir === 'rtl') ratio = 1 - ratio;
    const idx = Math.floor(Math.max(0, Math.min(0.999, ratio)) * total);
    if (idx !== active) selectSeason(idx, true);
  };

  const season = SEASONS[active];
  const cfg = FLAP_SEASONS[season.id] || FLAP_SEASONS['2022-2023'];
  const startDigits = season.id.slice(0, 4).split('');
  const endTwo = season.id.slice(7, 9);
  const archiveUrl = season.id === '2022-2023' ? '/activities' : `/activities?season=${season.id}`;
  const isFirst = active === 0;
  const isLast = active === total - 1;
  const rtlMul = dir === 'rtl' ? -1 : 1;

  const onFlapSwipeEnd = (_, info) => {
    if (Math.abs(info.offset.x) > 12) didSwipeRef.current = true;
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
      className="flap-runway"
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

            <Link to="/activities" className="text-link">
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
                        animate={shouldReduce ? undefined : cfg.anim}
                        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                      />
                    </motion.div>
                  </AnimatePresence>
                  <div className="flap-actor-shadow" />
                </div>

                {/* Swipeable & Clickable Floating Aluminum Flap Plates */}
                <motion.div
                  className="flap-bank"
                  dir="ltr"
                  role="button"
                  tabIndex={0}
                  aria-label={`${season.id.replace('-', '–')} · ${pick(season.name)}`}
                  drag={shouldReduce ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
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
                  {startDigits.map((ch, idx) => (
                    <FlapDigit key={idx} char={ch} shouldReduce={shouldReduce} />
                  ))}
                  <span className="flap-suffix" aria-hidden="true">
                    –{endTwo}
                  </span>
                </motion.div>
              </div>

              {/* Tactile Scrubber Ruler + Progress Bar + Controls */}
              <div className="flap-controls">
                <div
                  ref={scaleRef}
                  className="flap-ruler"
                  role="tablist"
                  aria-label={t('seasons.title')}
                  onPointerDown={(e) => {
                    scrubDownRef.current = true;
                    scrubFromClientX(e.clientX);
                  }}
                  onPointerMove={(e) => {
                    if (scrubDownRef.current) scrubFromClientX(e.clientX);
                  }}
                  onPointerUp={() => {
                    scrubDownRef.current = false;
                  }}
                  onPointerCancel={() => {
                    scrubDownRef.current = false;
                  }}
                  onPointerLeave={() => {
                    scrubDownRef.current = false;
                  }}
                >
                  {SEASONS.map((s, i) => {
                    const on = i === active;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={on}
                        className={`flap-tick ${on ? 'is-on' : ''}`}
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

                <div className="flap-arrows" dir="ltr">
                  <button
                    type="button"
                    className="icon-sq icon-sq--sm"
                    disabled={isFirst}
                    aria-label={t('home.seasonsPrev')}
                    onClick={() => selectSeason(active - 1, true)}
                  >
                    <ChevronLeft size={15} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="icon-sq icon-sq--sm"
                    disabled={isLast}
                    aria-label={t('home.seasonsNext')}
                    onClick={() => selectSeason(active + 1, true)}
                  >
                    <ChevronRight size={15} aria-hidden="true" />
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
                <Link to={archiveUrl} className="text-link">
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
