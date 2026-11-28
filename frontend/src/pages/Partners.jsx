import { useLang } from '../i18n.jsx';
import { PARTNERS } from '../data/club.js';

/**
 * Dual Infinite Smoked-Glass Partner Marquee Ribbons (Institutions & Student Ecosystem)
 * with smooth edge-fade masks and pause-on-hover.
 */
export function Partners() {
  const { t } = useLang();
  const rowA = PARTNERS.slice(0, 13);
  const rowB = PARTNERS.slice(13);

  const renderTrack = (items, reverse = false) => (
    <div className={`pmarquee__row ${reverse ? 'pmarquee__row--rev' : ''}`}>
      {[0, 1].map((dup) => (
        <ul key={dup} className="pmarquee__track" aria-hidden={dup === 1}>
          {items.map((p) => (
            <li key={`${dup}-${p.id}`} className="pmarquee__chip" title={p.name}>
              {p.logo && (
                <img
                  src={p.logo}
                  alt={p.logoOnly && dup === 0 ? p.name : ''}
                  aria-hidden={!p.logoOnly ? 'true' : undefined}
                  loading="lazy"
                />
              )}
              {(!p.logoOnly || !p.logo) && <span>{p.short}</span>}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );

  return (
    <div className="eco" aria-labelledby="pt-h">
      <p id="pt-h" className="eco__kicker">{t('home.partnersTitle')}</p>
      <div className="pmarquee" dir="ltr">
        {renderTrack(rowA, false)}
        {renderTrack(rowB, true)}
      </div>
    </div>
  );
}
