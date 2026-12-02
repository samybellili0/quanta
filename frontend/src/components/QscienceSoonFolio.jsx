import { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Lock, Maximize2, RotateCw } from 'lucide-react';
import { MAGAZINE_ISSUES } from '../data/magazine.js';
import { useLang } from '../i18n.jsx';

/**
 * Interactive closed 3D bound-magazine mockup revealing the updated Issue 01
 * front and back covers while keeping internal pages sealed until publication.
 */
export function QscienceSoonFolio({
  size = 'md',
  interactive = false,
  onInspect = null,
}) {
  const { t } = useLang();
  const shouldReduce = useReducedMotion();
  const issue = MAGAZINE_ISSUES[0];
  const stageRef = useRef(null);
  const [side, setSide] = useState('front');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, lx: 50, ly: 32, active: false });

  const isBack = side === 'back';

  const onPointerMove = (e) => {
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
            <BookVolume issue={issue} />
          </button>
        ) : (
          <BookVolume issue={issue} />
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
                onClick={() => setSide('back')}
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
              <Lock size={11} strokeWidth={2} aria-hidden="true" />
              <span>{t('q.coverTag')} · {t('q.sealedBadge')}</span>
            </span>
          </div>
          <p className="qfolio__hint">{t('q.tiltHint')}</p>
        </div>
      ) : (
        <div className="qfolio__miniTag">
          <Lock size={11} strokeWidth={2} aria-hidden="true" />
          <span>{t('q.coverTag')}</span>
        </div>
      )}
    </div>
  );
}

function BookVolume({ issue }) {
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
            alt={`Qscience Issue ${issue.number} cover`}
            width="1240"
            height="1754"
            decoding="async"
          />
          <span className="qfolio__crease" aria-hidden="true" />
          <span className="qfolio__sheen" aria-hidden="true" />
        </div>

        <div className="qfolio__face qfolio__face--back">
          <img
            src={issue.backCoverImage || issue.coverImage}
            alt={`Qscience Issue ${issue.number} back cover`}
            width="1240"
            height="1754"
            loading="lazy"
            decoding="async"
          />
          <span className="qfolio__crease qfolio__crease--back" aria-hidden="true" />
          <span className="qfolio__sheen" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
