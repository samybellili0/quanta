import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useLang } from '../i18n.jsx';
import { PARTNERS } from '../data/club.js';
import { useAutoRail } from '../hooks/useAutoRail.js';

// Interleave partners so logos and collaborator chips distribute evenly across both rails
const ROW_A = PARTNERS.filter((_, idx) => idx % 2 === 0);
const ROW_B = PARTNERS.filter((_, idx) => idx % 2 === 1);

/**
 * Dual Infinite Partner Rails:
 * - Auto-scroll smoothly in opposite directions whenever visible.
 * - Interactive horizontal drag, touch swipe, trackpad scroll, and step arrows
 *   let visitors browse collaborators left or right freely.
 */
export function Partners() {
  const { t, dir } = useLang();
  const shouldReduce = useReducedMotion();
  const [paused, setPaused] = useState(false);

  const railA = useAutoRail({ speed: 0.55, shouldReduce, paused });
  const railB = useAutoRail({ speed: -0.48, shouldReduce, paused });

  const nudgeBoth = (delta) => {
    railA.nudge(delta);
    railB.nudge(delta);
  };

  const renderRail = (items, rail, label) => (
    <div
      ref={rail.trackRef}
      className="pmarquee__rail"
      dir="ltr"
      role="region"
      aria-label={label}
      {...rail.handlers}
    >
      <div className="pmarquee__row">
        {[0, 1, 2].map((copy) => (
          <ul key={copy} className="pmarquee__track" aria-hidden={copy !== 0}>
            {items.map((p) => (
              <li key={`${copy}-${p.id}`} className="pmarquee__chip" dir={dir} title={p.name}>
                {p.logo && (
                  <img
                    src={p.logo}
                    alt={p.logoOnly && copy === 0 ? p.name : ''}
                    aria-hidden={!p.logoOnly ? 'true' : undefined}
                    width="56"
                    height="26"
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                )}
                {(!p.logoOnly || !p.logo) && <span>{p.short}</span>}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );

  return (
    <div className="eco" aria-labelledby="pt-h">
      <div className="eco__top">
        <p id="pt-h" className="eco__kicker">{t('home.partnersTitle')}</p>
        <div className="board-arrows" dir="ltr">
          <button
            type="button"
            className="icon-sq icon-sq--sm"
            aria-label={t('nav.scrollLeft')}
            onClick={() => nudgeBoth(-280)}
          >
            <ChevronLeft size={15} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-sq icon-sq--sm"
            aria-label={paused ? t('nav.resume') : t('nav.pause')}
            onClick={() => setPaused((v) => !v)}
          >
            {paused ? <Play size={13} strokeWidth={1.8} aria-hidden="true" /> : <Pause size={13} strokeWidth={1.8} aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="icon-sq icon-sq--sm"
            aria-label={t('nav.scrollRight')}
            onClick={() => nudgeBoth(280)}
          >
            <ChevronRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="pmarquee">
        {renderRail(ROW_A, railA, t('home.partnersTitle'))}
        {renderRail(ROW_B, railB, t('home.partnersTitle'))}
      </div>
    </div>
  );
}
