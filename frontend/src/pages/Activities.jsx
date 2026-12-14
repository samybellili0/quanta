import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react';
import { useLang } from '../i18n.jsx';
import { ACTIVITIES } from '../data/activities.js';
import { DEPARTMENTS, EXECUTIVE_BOARD, SCIENTIFIC_TEAMS, SERIES } from '../data/club.js';
import { PROJECTS } from '../data/projects.js';
import { DirArrow, Frame } from '../components/ui.jsx';
import {
  EASE_OUT_EXPO,
  FadeLift,
  RevealWords,
  SPRING_SNAPPY,
  SpotlightCard,
} from '../components/MotionPrimitives.jsx';
import { NotFound } from './Other.jsx';

const TYPES = ['flagship', 'talks', 'workshop', 'competition', 'conference', 'community'];
const SEASON_IDS = [...new Set(ACTIVITIES.map((a) => a.season))].sort().reverse();
const SERIES_NAME = Object.fromEntries(SERIES.map((s) => [s.id, s.name]));
const norm = (s) =>
  String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u064b-\u065f]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه');

const textBlob = (obj) => {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  if (Array.isArray(obj)) return obj.map(textBlob).join(' ');
  return Object.values(obj).map(textBlob).join(' ');
};

function Chip({ on, onClick, children }) {
  return (
    <button type="button" className={`chip ${on ? 'is-on' : ''}`} aria-pressed={on} onClick={onClick}>
      {children}
    </button>
  );
}

export function ActivitiesPage() {
  const { t, pick, fmtDate, lp } = useLang();
  const [params, setParams] = useSearchParams();
  const qParam = params.get('q') || '';
  const [q, setQ] = useState(qParam);
  const [view, setView] = useState('gallery');
  const type = params.get('type') || '';
  const season = params.get('season') || '';
  const series = params.get('series') || '';
  const [showFilters, setShowFilters] = useState(Boolean(type || season || series));

  useEffect(() => {
    setQ(qParam);
  }, [qParam]);

  const set = (k, v) => {
    const p = new URLSearchParams(params);
    if (v) p.set(k, v); else p.delete(k);
    setParams(p, { replace: true });
  };

  const onSearchChange = (val) => {
    setQ(val);
    set('q', val.trim() ? val : '');
  };

  const list = useMemo(() => {
    const nq = norm(q.trim());
    return ACTIVITIES.filter((a) => (!type || a.type === type)
      && (!season || a.season === season)
      && (!series || a.series === series)
      && (!nq || norm(
        textBlob([a.title, a.place, a.summary, a.highlights, a.type, a.season, SERIES_NAME[a.series]]),
      ).includes(nq)));
  }, [q, type, season, series]);

  const crossMatches = useMemo(() => {
    const nq = norm(q.trim());
    if (nq.length < 2) return [];
    const hits = [];
    for (const p of PROJECTS) {
      if (norm(textBlob([p.name, p.nameAr, p.kicker, p.tagline, p.goal, p.stack])).includes(nq)) {
        hits.push({ to: `/lab/${p.slug}`, title: p.name, sub: pick(p.kicker) });
      }
    }
    for (const m of EXECUTIVE_BOARD) {
      if (norm(textBlob([m.name, m.role, m.department, m.field])).includes(nq)) {
        hits.push({ to: `/team/${m.id}`, title: m.name, sub: pick(m.role) });
      }
    }
    for (const d of DEPARTMENTS) {
      if (norm(textBlob([d.title, d.lead, d.role, d.code])).includes(nq)) {
        hits.push({ to: '/team', title: pick(d.title), sub: `${d.code} · ${d.lead}` });
      }
    }
    for (const st of SCIENTIFIC_TEAMS) {
      if (norm(textBlob(st)).includes(nq)) {
        hits.push({ to: '/team', title: pick(st), sub: t('team.teams') });
      }
    }
    if (norm('qscience magazine مجلة revue articles science research').includes(nq)) {
      hits.push({ to: '/qscience', title: 'Qscience', sub: t('q.kicker') });
    }
    if (norm('join apply انضمام الترشح university algiers faculty sciences جامعة الجزائر كلية العلوم').includes(nq)) {
      hits.push({ to: '/join', title: t('join.title'), sub: t('home.closeKicker') });
    }
    return hits.slice(0, 6);
  }, [q, pick, t]);

  const filtered = Boolean(q || type || season || series);

  const groups = useMemo(() => {
    const m = new Map();
    list.forEach((a) => {
      if (!m.has(a.season)) m.set(a.season, []);
      m.get(a.season).push(a);
    });
    return [...m.entries()];
  }, [list]);

  return (
    <>
      <section className="phead">
        <div className="phead__glow" aria-hidden="true" />
        <div className="wrap phead__grid">
          <p className="kicker">{t('home.momentsKicker')}</p>
          <h1 className="h1"><RevealWords text={t('acts.title')} immediate /></h1>
          <FadeLift immediate delay={0.14}>
            <p className="lead">{t('acts.lead')}</p>
          </FadeLift>
        </div>
      </section>

      <div className="filters">
        <div className="wrap">
          <div className="filters__bar">
            <label className="search">
              <Search size={16} strokeWidth={1.7} aria-hidden="true" />
              <span className="sr">{t('acts.search')}</span>
              <input type="search" value={q} onChange={(e) => onSearchChange(e.target.value)} placeholder={t('acts.search')} />
              {q && (
                <button
                  type="button"
                  className="search__clear"
                  aria-label={t('acts.clear')}
                  onClick={() => onSearchChange('')}
                >
                  <X size={15} strokeWidth={1.8} aria-hidden="true" />
                </button>
              )}
            </label>

            <div className="filters__tools">
              <button
                type="button"
                className={`chip ${showFilters || type || season || series ? 'is-on' : ''}`}
                aria-expanded={showFilters}
                onClick={() => setShowFilters((v) => !v)}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <SlidersHorizontal size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>{t('acts.filtersToggle')}</span>
                </span>
              </button>

              <div className="view-toggle" role="group" aria-label={`${t('acts.viewGallery')} / ${t('acts.viewIndex')}`}>
                {['gallery', 'index'].map((m) => {
                  const on = view === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      className={on ? 'is-on' : ''}
                      aria-pressed={on}
                      onClick={() => setView(m)}
                    >
                      {on && <motion.span layoutId="acts-view-pill" className="view-toggle__pill" transition={SPRING_SNAPPY} />}
                      <span className="view-toggle__txt">
                        {m === 'gallery' ? <LayoutGrid size={14} strokeWidth={1.75} /> : <List size={14} strokeWidth={1.75} />}
                        <span>{t(m === 'gallery' ? 'acts.viewGallery' : 'acts.viewIndex')}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {showFilters && (
            <div className="filters__rows">
              <div className="filters__row" role="group" aria-label={t('acts.type')}>
                <span className="filters__label">{t('acts.type')}</span>
                <div className="chips">
                  <Chip on={!type} onClick={() => set('type', '')}>{t('acts.all')}</Chip>
                  {TYPES.map((k) => (
                    <Chip key={k} on={type === k} onClick={() => set('type', type === k ? '' : k)}>
                      {t(`acts.types.${k}`)}
                    </Chip>
                  ))}
                </div>
              </div>

              <div className="filters__row" role="group" aria-label={t('acts.season')}>
                <span className="filters__label">{t('acts.season')}</span>
                <div className="chips">
                  <Chip on={!season} onClick={() => set('season', '')}>{t('acts.allYears')}</Chip>
                  {SEASON_IDS.map((s) => (
                    <Chip key={s} on={season === s} onClick={() => set('season', season === s ? '' : s)}>
                      <bdi dir="ltr">{s.replace('-', '–')}</bdi>
                    </Chip>
                  ))}
                </div>
              </div>

              <div className="filters__row" role="group" aria-label={t('acts.seriesLabel')}>
                <span className="filters__label">{t('acts.seriesLabel')}</span>
                <div className="chips">
                  <Chip on={!series} onClick={() => set('series', '')}>{t('acts.all')}</Chip>
                  {SERIES.map((s) => (
                    <Chip key={s.id} on={series === s.id} onClick={() => set('series', series === s.id ? '' : s.id)}>
                      <bdi dir="ltr">{s.name}</bdi>
                    </Chip>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="filters__meta" aria-live="polite">
            <span>{filtered ? t(list.length === 1 ? 'acts.countOne' : 'acts.count', { n: list.length }) : t('acts.totalMag')}</span>
            {filtered && (
              <button type="button" className="text-link" onClick={() => { setQ(''); setParams({}, { replace: true }); }}>
                {t('acts.clear')}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="wrap acts">
        {crossMatches.length > 0 && (
          <section className="acts-cross" aria-label={t('acts.alsoFound')}>
            <h2 className="acts-cross__head">{t('acts.alsoFound')}</h2>
            <div className="acts-cross__list">
              {crossMatches.map((m, idx) => (
                <Link key={`${m.to}-${idx}`} to={lp(m.to)} className="acts-cross__item">
                  <span>
                    <span className="acts-cross__title">{m.title}</span>
                    <span className="acts-cross__sub">{m.sub}</span>
                  </span>
                  <DirArrow size={15} />
                </Link>
              ))}
            </div>
          </section>
        )}

        {list.length === 0 && crossMatches.length === 0 && (
          <div className="empty">
            <p>{t('acts.empty')}</p>
            <button type="button" className="btn btn--glass" onClick={() => { setQ(''); setParams({}, { replace: true }); }}>
              {t('acts.clear')}
            </button>
          </div>
        )}

        {groups.map(([s, items]) => (
          <section key={s} aria-labelledby={`s-${s}`}>
            <h2 id={`s-${s}`} className="acts__year">
              <bdi dir="ltr">{s.replace('-', '–')}</bdi>
              <span><bdi dir="ltr">{items.length}</bdi></span>
            </h2>

            {view === 'gallery' ? (
              <ul className="acts__grid">
                {items.map((a) => (
                  <li key={a.id}>
                    <SpotlightCard className="acard-wrap">
                      <Link to={lp(`/activities/${a.id}`)} className="acard">
                        <Frame src={a.image} alt={pick(a.title)} ratio="3 / 2" smartPoster />
                        <div className="acard__body">
                          <span className="acard__meta">
                            <span className={`tag tag--${a.type}`}>{t(`acts.types.${a.type}`)}</span>
                            <bdi>{fmtDate(a.date)}</bdi>
                          </span>
                          <span className="acard__title">{pick(a.title)}</span>
                          {SERIES_NAME[a.series] && <span className="acard__series" dir="ltr">{SERIES_NAME[a.series]}</span>}
                        </div>
                      </Link>
                    </SpotlightCard>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="acts__index">
                {items.map((a) => (
                  <li key={a.id}>
                    <Link to={lp(`/activities/${a.id}`)} className="aindex-row">
                      <span className="aindex-row__date"><bdi>{fmtDate(a.date)}</bdi></span>
                      <span className="aindex-row__title">{pick(a.title)}</span>
                      <span className={`tag tag--${a.type} aindex-row__type`}>{t(`acts.types.${a.type}`)}</span>
                      <DirArrow size={15} />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </>
  );
}

export function ActivityPage() {
  const { id } = useParams();
  const { t, pick, fmtDate, isRTL, lp } = useLang();
  const [zoom, setZoom] = useState(null);
  const shouldReduce = useReducedMotion();
  const a = ACTIVITIES.find((x) => x.id === id || x.legacyId === id);

  useEffect(() => {
    if (!zoom) return undefined;
    const prevFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') setZoom(null); };
    addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      removeEventListener('keydown', onKey);
      if (prevFocus instanceof HTMLElement) prevFocus.focus();
    };
  }, [zoom]);

  if (!a) return <NotFound />;

  const photos = [a.image, ...(a.gallery || [])].filter(Boolean).filter((v, i, arr) => arr.indexOf(v) === i);
  const sameSeries = SERIES_NAME[a.series] ? ACTIVITIES.filter((x) => x.series === a.series && x.id !== a.id).slice(0, 3) : [];
  const related = sameSeries.length ? [] : ACTIVITIES.filter((x) => x.season === a.season && x.id !== a.id).slice(0, 3);
  const more = sameSeries.length ? sameSeries : related;
  const highlights = Array.isArray(a.highlights) ? a.highlights.map((h) => pick(h)).filter(Boolean) : [];
  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  return (
    <article className="act">
      <div className="wrap">
        <Link to={lp('/activities')} className="back">
          <BackIcon size={15} strokeWidth={1.7} aria-hidden="true" />
          <span>{t('acts.back')}</span>
        </Link>

        <p className="act__meta">
          <span className={`tag tag--${a.type}`}>{t(`acts.types.${a.type}`)}</span>
          <bdi>{fmtDate(a.date)}</bdi>
          {SERIES_NAME[a.series] && (
            <Link to={lp(`/activities?series=${a.series}`)} className="act__series" dir="ltr">
              {SERIES_NAME[a.series]}
            </Link>
          )}
        </p>

        <h1 className="h1 act__title">{pick(a.title)}</h1>
      </div>

      <div className="wrap act__body">
        <div>
          {photos[0] ? (
            <button type="button" style={{ width: '100%' }} onClick={() => setZoom(photos[0])} aria-label={pick(a.title)}>
              <Frame src={photos[0]} alt={pick(a.title)} ratio="4 / 3" eager />
            </button>
          ) : (
            <Frame src="" alt={pick(a.title)} ratio="4 / 3" eager />
          )}

          {photos.length > 1 && (
            <>
              <h2 className="act__h">{t('acts.photos')}</h2>
              <ul className="act__gallery">
                {photos.slice(1).map((p, i) => (
                  <li key={p}>
                    <button type="button" onClick={() => setZoom(p)} aria-label={`${t('acts.photos')} ${i + 2}`}>
                      <Frame src={p} alt="" ratio="1 / 1" />
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <SpotlightCard className="act__info-card">
          <dl className="act__facts">
            <div>
              <dt>{t('acts.date')}</dt>
              <dd><bdi>{fmtDate(a.date)}</bdi>{a.time && <> · <bdi dir="ltr">{a.time}</bdi></>}</dd>
            </div>
            {a.place && pick(a.place) && (
              <div><dt>{t('acts.place')}</dt><dd>{pick(a.place)}</dd></div>
            )}
            <div>
              <dt>{t('acts.season')}</dt>
              <dd><bdi dir="ltr">{a.season.replace('-', '–')}</bdi></dd>
            </div>
          </dl>

          {pick(a.summary) && <p className="act__summary">{pick(a.summary)}</p>}

          {highlights.length > 0 && (
            <>
              <h2 className="act__h">{t('acts.highlights')}</h2>
              <ul className="act__list">
                {highlights.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            </>
          )}
        </SpotlightCard>
      </div>

      {more.length > 0 && (
        <section className="wrap act__more" aria-labelledby="more-h">
          <h2 id="more-h" className="h3">{sameSeries.length ? t('acts.sameSeries') : t('acts.related')}</h2>
          <ul className="acts__grid">
            {more.map((x) => (
              <li key={x.id}>
                <SpotlightCard className="acard-wrap">
                  <Link to={lp(`/activities/${x.id}`)} className="acard">
                    <Frame src={x.image} alt={pick(x.title)} ratio="3 / 2" />
                    <div className="acard__body">
                      <span className="acard__meta"><bdi>{fmtDate(x.date)}</bdi></span>
                      <span className="acard__title">{pick(x.title)}</span>
                    </div>
                  </Link>
                </SpotlightCard>
              </li>
            ))}
          </ul>
        </section>
      )}

      <AnimatePresence>
        {zoom && (
          <motion.div
            className="zoom"
            role="dialog"
            aria-modal="true"
            aria-label={pick(a.title)}
            initial={shouldReduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            onClick={() => setZoom(null)}
          >
            <img src={zoom} alt={pick(a.title)} onClick={(e) => e.stopPropagation()} />
            <button type="button" className="zoom__close" autoFocus onClick={() => setZoom(null)}>
              <X size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>{t('nav.close')}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
