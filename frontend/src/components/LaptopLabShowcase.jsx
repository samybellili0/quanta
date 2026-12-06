import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Hand } from 'lucide-react';
import { useLang } from '../i18n.jsx';
import { PROJECTS } from '../data/projects.js';
import { getSrcSet } from '../data/mediaVariants.js';
import { DirArrow } from './ui.jsx';
import { EASE_OUT_EXPO, RevealWords } from './MotionPrimitives.jsx';

const KB_ROWS = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
  [1.4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.1],
  [1.7, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.8],
  [2.1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.4],
  [1.2, 1.2, 1.4, 5.4, 1.4, 1.2, 1.2, 1.5],
];

/**
 * Authentic 3D Machined Space-Black Laptop (Desktop >= 900px) + Clean Mobile Showcase (< 900px):
 * - True 16:10 chamfered aluminum screen bezel + metallic barrel hinge + 3D perspective backlit
 *   keyboard deck + machined glass Force-Touch trackpad + front thumb-notch lip.
 * - Lid hinges smoothly open from closed (-78deg -> 0deg) on scroll or click.
 * - Locked discrete wheel-stepping advances cleanly 1 desktop tab per scroll flick on desktop,
 *   while letting native scroll exit cleanly at the top and bottom boundaries.
 * - Screen shows 100% unobstructed project UI with direct swipe/drag hand, arrows & keyboard nav.
 */
export function LaptopLabShowcase() {
  const { t, pick, isRTL, lp } = useLang();
  const isRtl = isRTL;
  const shouldReduce = useReducedMotion();
  const runwayRef = useRef(null);
  const tabsRef = useRef(null);
  const macTabsRef = useRef(null);
  const lockTimerRef = useRef(0);
  const jumpUntilRef = useRef(0);
  const [activeTab, setActiveTab] = useState(0);
  const [lidForcedOpen, setLidForcedOpen] = useState(false);
  const [hinted, setHinted] = useState(false);
  const inView = useInView(runwayRef, { margin: '100px 0px' });

  const total = PROJECTS.length;

  const { scrollYProgress: entryProgress } = useScroll({
    target: runwayRef,
    offset: ['start 85%', 'start 6%'],
  });

  const { scrollYProgress: pinnedProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  const rawLidAngle = useTransform(entryProgress, [0, 1], [-78, 0]);
  const lidAngle = useSpring(rawLidAngle, { stiffness: 165, damping: 25 });
  const [isAjar, setIsAjar] = useState(true);

  useMotionValueEvent(entryProgress, 'change', (v) => {
    if (v < 0.05) setLidForcedOpen(false);
    setIsAjar(v < 0.72 && !lidForcedOpen);
  });

  useMotionValueEvent(pinnedProgress, 'change', (v) => {
    if (performance.now() < jumpUntilRef.current) return;
    const idx = Math.min(total - 1, Math.max(0, Math.floor(v * total * 0.999)));
    setActiveTab(idx);
  });

  const jumpToStep = useCallback((targetIdx) => {
    const el = runwayRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(total - 1, targetIdx));
    setActiveTab(clamped);
    setLidForcedOpen(true);

    jumpUntilRef.current = performance.now() + 750;
    const rect = el.getBoundingClientRect();
    const runwayTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const frac = total > 1 ? (clamped + 0.35) / total : 0;
    window.scrollTo({ top: runwayTop + frac * scrollable, behavior: shouldReduce ? 'auto' : 'smooth' });
  }, [shouldReduce, total]);

  const goStep = useCallback((delta) => {
    setHinted(true);
    jumpToStep(activeTab + delta);
  }, [activeTab, jumpToStep]);

  // Center active tab horizontally inside whichever tab strip is visible (zero mobile/desktop double-reflow)
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const container = window.innerWidth < 900 ? tabsRef.current : macTabsRef.current;
      const el = container?.children[activeTab];
      if (container && el) {
        container.scrollTo({
          left: el.offsetLeft - (container.clientWidth - el.offsetWidth) / 2,
          behavior: shouldReduce ? 'auto' : 'smooth',
        });
      }
    });
    return () => cancelAnimationFrame(id);
  }, [activeTab, shouldReduce]);

  // Locked discrete scroll-stepping & trackpad swipe on desktop >= 900px only (zero touch/mobile listener overhead)
  useEffect(() => {
    if (shouldReduce || typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(min-width: 900px)');

    const onWheel = (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 18 && e.target.closest?.('.mac-viewport')) {
        e.preventDefault();
        const now = performance.now();
        if (now - lockTimerRef.current < 460) return;
        lockTimerRef.current = now;
        goStep(e.deltaX > 0 ? (isRtl ? -1 : 1) : (isRtl ? 1 : -1));
        return;
      }

      const el = runwayRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const isPinned = rect.top <= 16 && rect.bottom >= window.innerHeight - 16;
      if (!isPinned || Math.abs(e.deltaY) < 12) return;

      const dir = e.deltaY > 0 ? 1 : -1;
      if (dir < 0 && activeTab <= 0) return;
      if (dir > 0 && activeTab >= total - 1) return;

      e.preventDefault();
      const now = performance.now();
      if (now - lockTimerRef.current < 460) return;
      lockTimerRef.current = now;
      jumpToStep(activeTab + dir);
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
  }, [activeTab, goStep, isRtl, jumpToStep, shouldReduce, total]);

  const p = PROJECTS[activeTab] || PROJECTS[0];
  const rawTag = pick(p.tagline) || '';
  const shortSentence = rawTag.split(/(?<=[.!?؟])\s+/)[0] || rawTag;

  return (
    <section
      id="quanta-lab-laptop"
      ref={runwayRef}
      className={`lab-runway${shouldReduce ? ' is-reduced' : ''}`}
      aria-labelledby="lab-h"
      style={{ '--accent': p.accent }}
    >
      <div className="lab-sticky">
        <div className="wrap lab-stage">
          <div className="lab-head">
            <div>
              <p className="kicker">{t('home.labKicker')}</p>
              <h2 id="lab-h" className="h2"><RevealWords text={t('home.labTitle')} /></h2>
            </div>
            <Link to={lp('/lab')} className="text-link">
              <span>{t('lab.all')}</span>
              <DirArrow size={15} />
            </Link>
          </div>

          {/* Mobile-only clean horizontal project switcher (outside screen, never cramped!) */}
          <div ref={tabsRef} className="lab-mob-tabs" role="tablist" aria-label={t('lab.title')}>
            {PROJECTS.map((proj, i) => {
              const on = i === activeTab;
              return (
                <button
                  key={proj.slug}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  className={`lab-mob-tab ${on ? 'is-on' : ''}`}
                  style={{ '--tab-c': proj.accent }}
                  onClick={() => { setHinted(true); jumpToStep(i); }}
                >
                  <span className="lab-mob-tab__dot" aria-hidden="true" />
                  <span dir="ltr">{proj.name}</span>
                </button>
              );
            })}
          </div>

          {/* 3D Machined Space-Black Laptop Hardware Assembly */}
          <div className="mac-scene">
            <div className="mac-rig">
              <motion.div
                className="mac-lid"
                style={shouldReduce || lidForcedOpen ? undefined : { rotateX: lidAngle }}
                onClick={() => { if (isAjar) jumpToStep(activeTab); }}
              >
                {/* Outer brushed titanium back-shell visible as lid opens */}
                <div className="mac-lid__back" aria-hidden="true">
                  <img src="/logo/quanta-atom-white.svg" alt="" width="40" height="40" />
                </div>

                {/* Inner Retina Display Bezel */}
                <div className="mac-lid__front">
                  <div className="mac-notch" aria-hidden="true">
                    <span className="mac-cam" />
                  </div>

                  <div className="mac-screen">
                    {/* Desktop Browser OS Tabs inside screen (ltr browser bar) */}
                    <div className="mac-bar" dir="ltr">
                      <div className="mac-lights" aria-hidden="true">
                        <i /><i /><i />
                      </div>
                      <div ref={macTabsRef} className="mac-tabs" role="tablist" aria-label={t('lab.title')}>
                        {PROJECTS.map((proj, i) => {
                          const on = i === activeTab;
                          return (
                            <button
                              key={proj.slug}
                              type="button"
                              role="tab"
                              aria-selected={on}
                              className={`mac-tab ${on ? 'is-on' : ''}`}
                              style={{ '--tab-c': proj.accent }}
                              onClick={(e) => {
                                e.stopPropagation();
                                setHinted(true);
                                jumpToStep(i);
                              }}
                            >
                              <span className="mac-tab__dot" aria-hidden="true" />
                              <span className="mac-tab__txt" dir="ltr">{proj.name}</span>
                            </button>
                          );
                        })}
                      </div>
                      <Link
                        to={lp(`/lab/${p.slug}`)}
                        className="mac-url"
                        dir="ltr"
                        aria-label={t('lab.visit', { name: p.name })}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                    </div>

                    {/* 100% Unobstructed App Display Viewport + Horizontal Swipe */}
                    <div className="mac-viewport">
                      <motion.div
                        className="mac-swipe"
                        drag={shouldReduce ? false : 'x'}
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.18}
                        dragDirectionLock
                        dragMomentum={false}
                        onDragEnd={(_, info) => {
                          if (Math.abs(info.offset.x) > 12) setHinted(true);
                          const s = info.offset.x < -50 || info.velocity.x < -400
                            ? 1
                            : info.offset.x > 50 || info.velocity.x > 400
                              ? -1
                              : 0;
                          if (s) goStep(isRtl ? -s : s);
                        }}
                        aria-label={t('home.labSwipe')}
                      >
                        <AnimatePresence mode="wait">
                          <motion.img
                            key={p.slug}
                            src={p.cover}
                            srcSet={getSrcSet(p.cover)}
                            sizes="(max-width: 899px) 84vw, 680px"
                            alt={p.name}
                            className="mac-img"
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            initial={shouldReduce ? false : { opacity: 0.25, scale: 1.015 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={shouldReduce ? { opacity: 0 } : { opacity: 0.15 }}
                            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                          />
                        </AnimatePresence>
                      </motion.div>

                      {!hinted && (
                        <div className="lab-hand" aria-hidden="true">
                          <motion.span
                            className="lab-hand__icon"
                            animate={shouldReduce || !inView ? undefined : { x: [-3, 3, -3] }}
                            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                          >
                            <Hand size={16} />
                          </motion.span>
                          <span>{t('home.labSwipe')}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Metallic Barrel Hinge + Real 3D Perspective Keyboard Deck + Trackpad (Desktop) */}
              <div className="mac-lower" aria-hidden="true">
                <div className="mac-hinge" />
                <div className="mac-deck-persp">
                  <div className="mac-deck">
                    <div className="mac-deck__glow" />
                    <div className="mac-deck__top">
                      <div className="mac-speaker" />
                      <div className="mac-kb">
                        {KB_ROWS.map((row, ri) => (
                          <div key={ri} className="mac-kb__row">
                            {row.map((flex, ki) => (
                              <span key={ki} className="mac-key" style={{ flexGrow: flex }} />
                            ))}
                          </div>
                        ))}
                      </div>
                      <div className="mac-speaker" />
                    </div>
                    <div className="mac-trackpad" />
                  </div>
                </div>
                <div className="mac-lip">
                  <span className="mac-lip__notch" />
                </div>
                <div className="mac-shadow" />
              </div>
            </div>

            {/* Free-Standing Quanto Lab Engineer beside the Laptop (Desktop only, zero box!) */}
            <motion.div
              className="lab-quanto"
              key={p.slug}
              initial={shouldReduce ? false : { y: 4 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            >
              <img
                src="/images/quanto/quanto-tablet.webp"
                alt="Quanto mascot with tablet"
                width="138"
                height="128"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          </div>

          {/* Clean Breathable Project Readout BELOW the Laptop (Zero overlap with screen!) */}
          <div className="lab-meta">
            <div className="lab-meta__info">
              <div className="lab-meta__title">
                {p.logo && <img src={p.logo} alt="" width="32" height="32" loading="lazy" decoding="async" className="lab-meta__logo" />}
                <h3 dir="ltr">{p.name}</h3>
                <span className="lab-meta__kicker">{pick(p.kicker)}</span>
              </div>
              <p className="lab-meta__line">{shortSentence}</p>
            </div>

            <div className="lab-meta__end">
              <div className="lab-nav">
                <button
                  type="button"
                  className="lab-arrow"
                  aria-label={t('home.labPrev')}
                  disabled={activeTab === 0}
                  onClick={() => goStep(-1)}
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
                <div className="lab-pips" role="group" aria-label={t('lab.title')}>
                  {PROJECTS.map((proj, i) => (
                    <button
                      key={proj.slug}
                      type="button"
                      aria-label={proj.name}
                      className={`lab-pip ${i === activeTab ? 'is-on' : ''}`}
                      onClick={() => { setHinted(true); jumpToStep(i); }}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="lab-arrow"
                  aria-label={t('home.labNext')}
                  disabled={activeTab >= total - 1}
                  onClick={() => goStep(1)}
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
              <Link to={lp(`/lab/${p.slug}`)} className="btn btn--glow btn--small">
                <span>{t('lab.see')}</span>
                <DirArrow size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
