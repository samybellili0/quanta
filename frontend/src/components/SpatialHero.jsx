import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { useLang } from '../i18n.jsx';
import { HERO_CONTACT_SHEET } from '../data/homeSummary.js';
import { getSrcSet } from '../data/mediaVariants.js';
import { CLUB_INFO } from '../data/club.js';
import { DirArrow } from './ui.jsx';

const [FOUNDED_Y, FOUNDED_M, FOUNDED_D] = CLUB_INFO.foundedIso.split('-').map(Number);
const FOUNDED_UTC_MS = Date.UTC(FOUNDED_Y, FOUNDED_M - 1, FOUNDED_D); // 2022-04-16 Science Day
const MASTHEAD_LETTERS = ['Q', 'U', 'A', 'N', 'T', 'A'];
const EASE_OUT = [0.16, 1, 0.3, 1];

// Thin decorative magazine barcode pattern (pure cream bars, zero ink bleed)
const BARCODE_BARS = [
  2, 1, 3, 1, 1, 2, 1, 2, 3, 1, 2, 1, 1, 2, 1, 3, 1, 2,
];

function computeDaysSinceFoundation() {
  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.round((todayUtc - FOUNDED_UTC_MS) / 86400000));
}

function msUntilNextLocalMidnight() {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 150);
  return Math.max(1000, next.getTime() - now.getTime());
}

/**
 * Live day counter anchored to CLUB_INFO.foundedIso (2022-04-16).
 * Updates automatically at each local midnight and whenever the tab regains focus.
 */
function useDaysSinceFoundation() {
  const [days, setDays] = useState(computeDaysSinceFoundation);

  useEffect(() => {
    let active = true;
    let timerId = null;

    const sync = () => {
      if (!active) return;
      const nextDays = computeDaysSinceFoundation();
      setDays((prev) => (prev === nextDays ? prev : nextDays));
    };

    const scheduleMidnightTick = () => {
      if (!active) return;
      clearTimeout(timerId);
      timerId = setTimeout(() => {
        if (!active) return;
        sync();
        scheduleMidnightTick();
      }, msUntilNextLocalMidnight());
    };

    const onWake = () => {
      if (document.visibilityState !== 'hidden') {
        sync();
        scheduleMidnightTick();
      }
    };

    sync();
    scheduleMidnightTick();
    // Guard against sleep/wake or clock jumps that skip a single timeout
    const intervalId = setInterval(sync, 60000);
    document.addEventListener('visibilitychange', onWake);
    window.addEventListener('focus', onWake);

    return () => {
      active = false;
      clearTimeout(timerId);
      clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onWake);
      window.removeEventListener('focus', onWake);
    };
  }, []);

  return days;
}

function SheetFrame({ frame, index, total, scrollYProgress, reduced, ready, toHref }) {
  const start = 0.45 + (index / Math.max(1, total - 1)) * 0.25;
  const end = Math.min(0.86, start + 0.08);
  const frameOpacity = useTransform(scrollYProgress, [start, end], [0.38, 1]);

  return (
    <figure className="hero-sheet__item">
      <Link to={toHref} className="hero-sheet__link" aria-label={frame.alt}>
        <div className="hero-sheet__frame">
          {ready && (
            <motion.img
              className="hero-sheet__img"
              src={frame.src}
              srcSet={getSrcSet(frame.src)}
              sizes="(max-width: 767px) 31vw, 16vw"
              alt={frame.alt}
              loading="lazy"
              decoding="async"
              style={reduced ? undefined : { opacity: frameOpacity }}
            />
          )}
        </div>
        <figcaption className="hero-sheet__cap" dir="ltr">
          {frame.code}
        </figcaption>
      </Link>
    </figure>
  );
}

function CoverBarcode() {
  return (
    <div className="hero-cover__barcode" aria-hidden="true" dir="ltr">
      <div className="hero-cover__barcode-bars">
        {BARCODE_BARS.map((w, idx) => (
          <span
            key={idx}
            className="hero-cover__barcode-bar"
            style={{ width: `${w}px` }}
          />
        ))}
      </div>
      <span className="hero-cover__barcode-num">ISSN Q-05</span>
    </div>
  );
}

export function SpatialHero() {
  const { t, lang, isRTL, pick, lp } = useLang();
  const reduced = useReducedMotion();
  const runwayRef = useRef(null);
  const [coverCleared, setCoverCleared] = useState(false);
  const [sheetReady, setSheetReady] = useState(() => Boolean(reduced));

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  // 1) Immediate cover drift & fade (0 -> 0.26)
  const photoScale = useTransform(scrollYProgress, [0, 0.28], [1, 1.06]);
  const mastheadY = useTransform(scrollYProgress, [0, 0.26], ['0%', '-6%']);
  const coverLinesOpacity = useTransform(scrollYProgress, [0.02, 0.24], [1, 0]);

  // 2) Synchronized 3D page turn (0.24 -> 0.62) + crisp clearance (0.34 -> 0.60)
  const pageRotateY = useTransform(scrollYProgress, [0.24, 0.62], [0, isRTL ? 16 : -16]);
  const pageX = useTransform(scrollYProgress, [0.24, 0.62], ['0%', isRTL ? '10%' : '-10%']);
  const pageScale = useTransform(scrollYProgress, [0.24, 0.62], [1, 0.97]);
  const pageOpacity = useTransform(scrollYProgress, [0.34, 0.6], [1, 0]);
  const edgeShadowOpacity = useTransform(scrollYProgress, [0.24, 0.44, 0.6], [0, 0.85, 0]);

  // 3) Contact sheet depth entrance (0.32 -> 0.60) -> frames color (0.60 -> 0.90) -> settle dwell
  const sheetOpacity = useTransform(scrollYProgress, [0.32, 0.58], [0, 1]);
  const sheetScale = useTransform(scrollYProgress, [0.32, 0.6], [0.975, 1]);
  const railScaleX = useTransform(scrollYProgress, [0, 0.95], [0, 1]);
  const railOpacity = useTransform(scrollYProgress, [0.02, 0.08, 0.9, 1], [0, 1, 1, 0]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (v > 0.04) setSheetReady(true);
    const cleared = v >= 0.5;
    setCoverCleared((prev) => (prev === cleared ? prev : cleared));
  });

  const daysSinceFoundation = useDaysSinceFoundation();
  const formattedDays = useMemo(
    () => new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US').format(daysSinceFoundation),
    [daysSinceFoundation, lang],
  );

  const frames = useMemo(
    () => HERO_CONTACT_SHEET.map((act, idx) => {
      const [yyyy = '', mm = ''] = (act.date || '').split('-');
      return {
        id: act.id,
        src: act.image,
        code: `${String(idx + 1).padStart(2, '0')} · ${mm}.${yyyy}`,
        alt: pick(act.title),
      };
    }),
    [pick],
  );

  const scrollToLab = (e) => {
    e.preventDefault();
    const target = document.getElementById('quanta-lab-laptop');
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY + 8;
      window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  const coverContent = (
    <>
      {/* Full-bleed cover photo (portrait < 1 aspect vs landscape >= 1) */}
      <div className="hero-cover__media-clip" aria-hidden="true">
        <motion.div
          className="hero-cover__media-zoom"
          style={reduced ? undefined : { scale: photoScale }}
        >
          <motion.div
            className="hero-cover__media-enter"
            initial={reduced ? false : { scale: 1.04 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
          >
            <picture className="hero-cover__picture">
              <source
                srcSet={getSrcSet('/images/sidifredj.webp') || '/images/sidifredj.webp'}
                sizes="100vw"
                type="image/webp"
              />
              <img
                src="/images/sidifredj.jpg"
                alt=""
                className="hero-cover__img"
                loading="eager"
                decoding="async"
                {...{ fetchpriority: 'high' }}
              />
            </picture>
          </motion.div>
        </motion.div>
        <div className="hero-cover__grade" />
      </div>

      {/* Magazine cover foreground */}
      <div className="hero-cover__foreground">
        <header className="hero-cover__top">
          <motion.div
            className="hero-cover__masthead-wrap"
            style={reduced ? undefined : { y: mastheadY }}
          >
            <h1 className="hero-cover__masthead" dir="ltr" aria-label="QUANTA">
              {MASTHEAD_LETTERS.map((ch, idx) => (
                <motion.span
                  key={`${ch}-${idx}`}
                  className="hero-cover__glyph"
                  aria-hidden="true"
                  initial={reduced ? false : { opacity: 0, y: '12%' }}
                  animate={{ opacity: 1, y: '0%' }}
                  transition={{
                    duration: 0.48,
                    delay: reduced ? 0 : idx * 0.04,
                    ease: EASE_OUT,
                  }}
                >
                  {ch}
                </motion.span>
              ))}
            </h1>
          </motion.div>

          <motion.div
            className="wrap hero-cover__dateline"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: reduced ? 0 : 0.14, ease: EASE_OUT }}
          >
            <span className="hero-cover__dateline-season">{t('hero.datelineSeason')}</span>
            <span className="hero-cover__dateline-place">{t('hero.datelinePlace')}</span>
          </motion.div>
        </header>

        <motion.div
          className="wrap hero-cover__lead-sky"
          style={reduced ? undefined : { opacity: coverLinesOpacity }}
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, delay: reduced ? 0 : 0.16, ease: EASE_OUT }}
          aria-hidden="false"
        >
          <p className="hero-cover__sky-kicker">{t('hero.coverEstDate')} · {t('hero.coverEstPlace')}</p>
          <p className="hero-cover__sky-title">
            <bdi className="hero-cover__sky-num" dir="ltr">{t('hero.coverLine1Num')}</bdi>
            <span>{t('hero.coverLine1Text')}</span>
          </p>
          <p className="hero-cover__sky-sub">{t('hero.coverLine1Sub')}</p>
          <span className="hero-cover__sky-rule" aria-hidden="true" />
        </motion.div>

        <div className="wrap hero-cover__bottom">
          <div className="hero-cover__meta-row">
            <motion.div
              className="hero-cover__lines"
              style={reduced ? undefined : { opacity: coverLinesOpacity }}
            >
              <motion.div
                className="hero-cover__coverlines"
                initial={reduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, delay: reduced ? 0 : 0.18, ease: EASE_OUT }}
              >
                <div className="hero-cover__item hero-cover__item--primary">
                  <p className="hero-cover__line">
                    <bdi className="hero-cover__num" dir="ltr">{t('hero.coverLine1Num')}</bdi>
                    {t('hero.coverLine1Text')}
                  </p>
                  <p className="hero-cover__sub">{t('hero.coverLine1Sub')}</p>
                </div>

                <div className="hero-cover__item">
                  <p className="hero-cover__line">{t('hero.coverLine2')}</p>
                  <p className="hero-cover__sub">{t('hero.coverLine2Sub')}</p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className="hero-cover__est"
              style={reduced ? undefined : { opacity: coverLinesOpacity }}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34, delay: reduced ? 0 : 0.22, ease: EASE_OUT }}
            >
              <span>{t('hero.coverEstDate')}</span>
              <span>{t('hero.coverEstPlace')}</span>
            </motion.div>
          </div>

          <motion.div
            className="hero-cover__foot"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: reduced ? 0 : 0.26, ease: EASE_OUT }}
          >
            <a href="#quanta-lab-laptop" onClick={scrollToLab} className="hero-cover__cta">
              <span>{t('hero.ctaMain')}</span>
              <DirArrow size={17} />
            </a>
            <CoverBarcode />
          </motion.div>
        </div>
      </div>
    </>
  );

  const sheetContent = (
    <div className="hero-sheet__inner wrap">
      <div className="hero-sheet__head">
        <div>
          <p className="hero-sheet__kicker">{t('hero.sheetKicker')}</p>
          <h2 className="hero-sheet__headline">
            {t('hero.sheetHeadline', { n: formattedDays })}
          </h2>
        </div>

        <Link to={lp('/activities')} className="text-link hero-sheet__more">
          <span>{t('recent.all')}</span>
          <DirArrow size={15} />
        </Link>
      </div>

      <div className="hero-sheet__grid">
        {frames.map((frame, index) => (
          <SheetFrame
            key={frame.id}
            frame={frame}
            index={index}
            total={frames.length}
            scrollYProgress={scrollYProgress}
            reduced={reduced}
            ready={sheetReady}
            toHref={lp(`/activities/${frame.id}`)}
          />
        ))}
      </div>
    </div>
  );

  return (
    <section
      ref={runwayRef}
      className={`hero-cover-runway${reduced ? ' is-reduced' : ''}`}
      aria-label={`Quanta · ${t('hero.datelineSeason')}`}
    >
      {reduced ? (
        <>
          <div className="hero-cover-page is-static">{coverContent}</div>
          <div className="hero-sheet is-static">{sheetContent}</div>
        </>
      ) : (
        <div className="hero-cover-sticky">
          <motion.div
            className="hero-sheet"
            style={{
              opacity: sheetOpacity,
              scale: sheetScale,
              pointerEvents: coverCleared ? 'auto' : 'none',
            }}
          >
            {sheetContent}
          </motion.div>

          <motion.div
            className="hero-cover-page"
            style={{
              transformOrigin: isRTL ? '100% 50%' : '0% 50%',
              rotateY: pageRotateY,
              x: pageX,
              scale: pageScale,
              opacity: pageOpacity,
              pointerEvents: coverCleared ? 'none' : 'auto',
            }}
          >
            {coverContent}
            <motion.div
              className="hero-cover-page__shadow"
              aria-hidden="true"
              style={{ opacity: edgeShadowOpacity }}
            />
          </motion.div>

          <motion.div
            className="hero-cover-rail"
            aria-hidden="true"
            style={{
              transformOrigin: isRTL ? '100% 50%' : '0% 50%',
              scaleX: railScaleX,
              opacity: railOpacity,
            }}
          />
        </div>
      )}
    </section>
  );
}
