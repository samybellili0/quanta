import { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { BookOpen, Lock, Maximize2, RotateCw } from 'lucide-react';
import { MAGAZINE_ISSUES } from '../data/magazine.js';
import { getSrcSet } from '../data/mediaVariants.js';
import { useLang } from '../i18n.jsx';

/**
 * Interactive closed 3D bound-magazine mockup revealing the updated Issue 01
 * front and back covers while keeping internal pages sealed until publication.
 */
export function QscienceSoonFolio({
  size = 'md',
  interactive = false,
  sealed = true,
  onInspect = null,
}) {
  const { t } = useLang();
  const shouldReduce = useReducedMotion();
  const issue = MAGAZINE_ISSUES[0];
  const stageRef = useRef(null);
  const [side, setSide] = useState('front');
  const [backMounted, setBackMounted] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, lx: 50, ly: 32, active: false });

  const isBack = side === 'back';
  const revealBack = () => setBackMounted(true);

  const onPointerMove = (e) => {
    if (e.pointerType !== 'touch') revealBack();
    if (shouldReduce || e.pointerType === 'touch' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    setTilt({
      rx: Number(((0.5 - py) * 11).toFixed(2)),
      ry: Number(((px - 0.5) * 15).toFixed(2)),
      lx: Number((px * 100).toFixed(1)),
      ly: Number((py * 100).toFixed(1)),
      active: true,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, lx: 50, ly: 32, active: false });
  };

  const toggleSide = () => {
    revealBack();
    setSide((prev) => (prev === 'front' ? 'back' : 'front'));
  };

  const bookStyle = {
    '--rx': `${tilt.rx}deg`,
    '--ry': `${tilt.ry}deg`,
    '--lx': `${tilt.lx}%`,
    '--ly': `${tilt.ly}%`,
  };

  return (
    <div className={`qfolio-wrap ${size === 'lg' ? 'qfolio-wrap--lg' : ''}`}>
      <div
        ref={stageRef}
        className={`qfolio ${size === 'lg' ? 'qfolio--lg' : ''} ${isBack ? 'is-back' : ''} ${tilt.active ? 'is-tilting' : ''}`}
        dir="ltr"
        style={bookStyle}
        onPointerMove={onPointerMove}
        onPointerLeave={resetTilt}
      >
        <div className="qfolio__aura" aria-hidden="true" />
        <div className="qfolio__pedestal" aria-hidden="true" />

        {interactive ? (
          <button
            type="button"
            className="qfolio__book-btn"
            onClick={toggleSide}
            aria-label={`${t('q.flipFront')} / ${t('q.flipBack')}`}
            aria-pressed={isBack}
          >
            <BookVolume issue={issue} eager={interactive} showBack={backMounted || isBack} />
          </button>
        ) : (
          <BookVolume issue={issue} eager={false} showBack={false} />
        )}
      </div>

      {interactive ? (
        <div className="qfolio__studio">
          <div className="qfolio__dock" role="group" aria-label={t('q.title')}>
            <div className="qfolio__seg">
              <button
                type="button"
                className={!isBack ? 'is-on' : ''}
                onClick={() => setSide('front')}
              >
                {t('q.flipFront')}
              </button>
              <button
                type="button"
                className={isBack ? 'is-on' : ''}
                onPointerEnter={revealBack}
                onFocus={revealBack}
                onClick={() => {
                  revealBack();
                  setSide('back');
                }}
              >
                <RotateCw size={12} strokeWidth={1.8} aria-hidden="true" />
                <span>{t('q.flipBack')}</span>
              </button>
            </div>

            {onInspect && (
              <button
                type="button"
                className="qfolio__zoomBtn"
                onClick={() => onInspect(side)}
                aria-label={t('q.zoomCover')}
                title={t('q.zoomCover')}
              >
                <Maximize2 size={14} strokeWidth={1.8} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="qfolio__sealLine">
            <span className="qfolio__sealPill">
              {sealed ? (
                <Lock size={11} strokeWidth={2} aria-hidden="true" />
              ) : (
                <BookOpen size={11} strokeWidth={2} aria-hidden="true" />
              )}
              <span>{t('q.coverTag')} · {sealed ? t('q.sealedBadge') : t('q.availableBadge')}</span>
            </span>
          </div>
          <p className="qfolio__hint qfolio__hint--hover">{t('q.tiltHint')}</p>
          <p className="qfolio__hint qfolio__hint--touch">{t('q.tapHint')}</p>
        </div>
      ) : (
        <div className="qfolio__miniTag">
          {sealed ? (
            <Lock size={11} strokeWidth={2} aria-hidden="true" />
          ) : (
            <BookOpen size={11} strokeWidth={2} aria-hidden="true" />
          )}
          <span>{t('q.coverTag')}</span>
        </div>
      )}
    </div>
  );
}

function BookVolume({ issue, eager = false, showBack = false }) {
  return (
    <div className="qfolio__tilt">
      <div className="qfolio__rotator">
        <div className="qfolio__spineWall" aria-hidden="true">
          <span>QSCIENCE · N° 01</span>
        </div>

        <div className="qfolio__foreEdge" aria-hidden="true" />
        <div className="qfolio__topEdge" aria-hidden="true" />
        <div className="qfolio__bottomEdge" aria-hidden="true" />

        <div className="qfolio__face qfolio__face--front">
          <img
            src={issue.coverImage}
            srcSet={getSrcSet(issue.coverImage)}
            sizes="(max-width: 640px) 232px, 320px"
            alt={`Qscience Issue ${issue.number} cover`}
            width="1240"
            height="1754"
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
          />
          <span className="qfolio__crease" aria-hidden="true" />
          <span className="qfolio__sheen" aria-hidden="true" />
        </div>

        <div className="qfolio__face qfolio__face--back">
          {showBack && (
            <img
              src={issue.backCoverImage || issue.coverImage}
              srcSet={getSrcSet(issue.backCoverImage || issue.coverImage)}
              sizes="(max-width: 640px) 232px, 320px"
              alt={`Qscience Issue ${issue.number} back cover`}
              width="1240"
              height="1754"
              loading="lazy"
              decoding="async"
            />
          )}
          <span className="qfolio__crease qfolio__crease--back" aria-hidden="true" />
          <span className="qfolio__sheen" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
