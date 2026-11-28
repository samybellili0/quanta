import { useLang } from '../i18n.jsx';

const BARCODE_BARS = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2];

/**
 * Architectural 3D bound-journal preview teaser used whenever Qscience is coming soon.
 * Renders stacked print pages, left binding groove, orbital blueprint geometry,
 * and glowing in-press badge without exposing confidential issue pages.
 */
export function QscienceSoonFolio({ size = 'md' }) {
  const { t } = useLang();

  return (
    <div className={`qfolio ${size === 'lg' ? 'qfolio--lg' : ''}`} aria-hidden="true">
      <div className="qfolio__pages" />
      <div className="qfolio__cover" dir="ltr">
        <span className="qfolio__spine" />
        <span className="qfolio__sheen" />

        <div className="qfolio__head">
          <span>ISSUE 01</span>
          <span>ALGIERS 1 · EST. 2022</span>
        </div>

        <div className="qfolio__center">
          <div className="qfolio__reticle">
            <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="60" cy="60" r="52" stroke="rgba(127,220,234,0.18)" strokeWidth="1" strokeDasharray="3 5" />
              <ellipse cx="60" cy="60" rx="44" ry="18" transform="rotate(-26 60 60)" stroke="rgba(127,220,234,0.34)" strokeWidth="1.1" />
              <ellipse cx="60" cy="60" rx="44" ry="18" transform="rotate(32 60 60)" stroke="rgba(244,247,250,0.18)" strokeWidth="1" />
              <circle cx="60" cy="60" r="14" stroke="rgba(34,184,207,0.55)" strokeWidth="1.2" />
            </svg>
            <img src="/logo/quanta-atom-white.svg" alt="" width="30" height="30" />
          </div>

          <span className="qfolio__brand">QSCIENCE</span>
          <span className="qfolio__disciplines">PHYSICS · CODE · BIO · CHEM · MATH</span>

          <div className="qfolio__status" dir="auto">
            <span className="qfolio__dot" />
            <span>{t('q.comingBadge')}</span>
          </div>
        </div>

        <div className="qfolio__foot">
          <span className="qfolio__meta">QUANTA SCIENTIFIC CLUB</span>
          <span className="qfolio__bars">
            {BARCODE_BARS.map((w, i) => (
              <i key={i} style={{ width: `${w}px` }} />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
