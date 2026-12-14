import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Check, ChevronDown, Globe, Mail, Menu, Plus, X } from 'lucide-react';
import { useLang, LANGS, LANG_NAMES, LANG_SHORT, LANG_CODES } from '../i18n.jsx';
import { parseLocalizedPath } from '../data/seo.js';
import { CLUB_INFO } from '../data/club.js';
import { PROJECTS } from '../data/projects.js';
import { getSrcSet } from '../data/mediaVariants.js';
import { EASE_OUT_EXPO, Magnetic, SPRING_SNAPPY } from './MotionPrimitives.jsx';

export function DirArrow({ size = 16, className = '' }) {
  const { isRTL } = useLang();
  const Icon = isRTL ? ArrowLeft : ArrowRight;
  return <Icon size={size} strokeWidth={1.7} className={`dir-arrow ${className}`} aria-hidden="true" />;
}

export function ExtArrow({ size = 14, strokeWidth = 1.8, className = '' }) {
  return <ArrowUpRight size={size} strokeWidth={strokeWidth} className={`ext-arrow ${className}`} aria-hidden="true" />;
}

export function Frame({
  src,
  alt = '',
  ratio = '3 / 2',
  label,
  className = '',
  eager = false,
  fit = 'cover',
  smartPoster = false,
  sizes = '(max-width: 640px) 92vw, (max-width: 960px) 46vw, 420px',
}) {
  const [broken, setBroken] = useState(false);
  const [isPoster, setIsPoster] = useState(false);
  const { t } = useLang();
  const empty = !src || broken;

  useEffect(() => {
    setBroken(false);
    setIsPoster(false);
  }, [src]);

  const handleLoad = (e) => {
    if (!smartPoster) return;
    const nw = e.currentTarget.naturalWidth;
    const nh = e.currentTarget.naturalHeight;
    if (nw && nh && nw / nh < 1.12) {
      setIsPoster(true);
    }
  };

  return (
    <div className={`frame ${empty ? 'frame--empty' : ''} ${isPoster ? 'frame--poster' : ''} ${className}`} style={{ aspectRatio: ratio }}>
      {empty ? (
        <span className="frame__empty" role="img" aria-label={alt || t('acts.noPhoto')}>
          <Plus size={18} strokeWidth={1.5} aria-hidden="true" />
          <span>{label || t('acts.noPhoto')}</span>
        </span>
      ) : (
        <>
          {isPoster && (
            <img
              src={src}
              alt=""
              aria-hidden="true"
              className="frame__bg"
              loading="lazy"
              decoding="async"
            />
          )}
          <img
            src={src}
            srcSet={getSrcSet(src)}
            sizes={sizes}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={handleLoad}
            onError={() => setBroken(true)}
            className={isPoster ? 'frame__fg' : undefined}
            style={{ objectFit: isPoster ? 'contain' : fit }}
          />
        </>
      )}
    </div>
  );
}

const STATUS_URL = 'https://firestore.googleapis.com/v1/projects/quanta-a9d5c/databases/(default)/documents/settings/recruitment';
let cache = null;

export function useRecruitment() {
  const [state, setState] = useState(cache || { status: 'paused', loading: true });
  useEffect(() => {
    if (cache) return undefined;
    let alive = true;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3000);
    fetch(STATUS_URL, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        const s = j?.fields?.status?.stringValue;
        cache = { status: ['open', 'paused', 'closed'].includes(s) ? s : 'paused', loading: false };
      })
      .catch(() => {
        cache = { status: 'paused', loading: false };
      })
      .finally(() => {
        clearTimeout(timer);
        if (alive) setState(cache);
      });
    return () => { alive = false; };
  }, []);
  return state;
}

export function StatusPill({ quiet = false }) {
  const { status, loading } = useRecruitment();
  const { t } = useLang();
  return (
    <span className={`pill pill--${loading ? 'loading' : status} ${quiet ? 'pill--quiet' : ''}`}>
      <span className="pill__dot" aria-hidden="true" />
      <span>{loading ? t('status.loading') : t(`status.${status}`)}</span>
    </span>
  );
}

/**
 * Single Tactile Language Capsule + Frosted Popover Menu (EN / FR / العربية).
 */
export function LangSeg({ placement = 'bottom' }) {
  const { lang, setLang, t } = useLang();
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  const optionRefs = useRef([]);
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const idx = optionRefs.current.findIndex((el) => el === document.activeElement);
        const step = e.key === 'ArrowDown' ? 1 : -1;
        const next = idx < 0
          ? (e.key === 'ArrowDown' ? 0 : LANGS.length - 1)
          : (idx + step + LANGS.length) % LANGS.length;
        optionRefs.current[next]?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className={`langmenu langmenu--${placement}`}>
      <button
        ref={triggerRef}
        type="button"
        className={`langbtn ${open ? 'is-open' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t('nav.lang')}: ${LANG_NAMES[lang]}`}
        onClick={() => setOpen((v) => !v)}
      >
        <Globe size={14} strokeWidth={1.75} className="langbtn__icon" aria-hidden="true" />
        <span className="langbtn__code" lang={lang}>{LANG_SHORT[lang]}</span>
        <ChevronDown size={13} strokeWidth={1.9} className="langbtn__chev" aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="langmenu__list"
            initial={shouldReduce ? false : { opacity: 0, y: placement === 'top' ? 8 : -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: placement === 'top' ? 5 : -5, scale: 0.97 }}
            transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
          >
            <div className="langmenu__head" aria-hidden="true">{t('nav.lang')}</div>
            <div className="langmenu__opts" role="listbox" aria-label={t('nav.lang')}>
              {LANGS.map((l, i) => {
                const on = lang === l;
                return (
                  <button
                    key={l}
                    ref={(el) => { optionRefs.current[i] = el; }}
                    type="button"
                    role="option"
                    aria-selected={on}
                    lang={l}
                    className={`langmenu__item ${on ? 'is-on' : ''}`}
                    onClick={() => {
                      setLang(l);
                      setOpen(false);
                      const { basePath } = parseLocalizedPath(pathname);
                      const target = l === 'en' ? basePath : (basePath === '/' ? `/${l}` : `/${l}${basePath}`);
                      if (target !== pathname) {
                        navigate(`${target}${search}`, { replace: true });
                      }
                    }}
                  >
                    <span className="langmenu__left">
                      <span className="langmenu__tag" dir="ltr">{LANG_CODES[l]}</span>
                      <span>{LANG_NAMES[l]}</span>
                    </span>
                    <span className={`langmenu__check ${on ? 'is-on' : ''}`} aria-hidden="true">
                      {on && <Check size={12} strokeWidth={2.4} />}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export const NAV = [
  ['/activities', 'nav.activities'],
  ['/lab', 'nav.lab'],
  ['/qscience', 'nav.qscience'],
  ['/team', 'nav.team'],
];

/**
 * Full-Width Architectural Header aligned strictly to `.wrap` left/right edges
 * (Figma / Linear / x.ai standard — zero floating pill clutter).
 */
export function Header() {
  const { t, lp, basePath } = useLang();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const shouldReduce = useReducedMotion();
  const burgerRef = useRef(null);
  const sheetRef = useRef(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const bgEls = document.querySelectorAll('main, footer');
    bgEls.forEach((el) => {
      if (open) el.setAttribute('inert', '');
      else el.removeAttribute('inert');
    });
    if (!open) return undefined;

    const closeAndFocus = () => {
      setOpen(false);
      requestAnimationFrame(() => burgerRef.current?.focus());
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        closeAndFocus();
      } else if (e.key === 'Tab' && sheetRef.current) {
        const focusables = [burgerRef.current, ...sheetRef.current.querySelectorAll('a[href], button:not([disabled])')].filter(Boolean);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      bgEls.forEach((el) => el.removeAttribute('inert'));
      removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header className="nav-hdr">
        <a className="skip" href="#main">{t('nav.skip')}</a>

        <div className="wrap nav-bar">
          <Link to={lp('/')} className="nav-brand" aria-label="Quanta">
            <img src="/logo/quanta-atom-white.svg" alt="" width="24" height="24" />
            <span dir="ltr">Quanta</span>
          </Link>

          <nav className="nav-links" aria-label={t('footer.explore')}>
            {NAV.map(([to, key]) => {
              const active = basePath === to || basePath.startsWith(`${to}/`);
              return (
                <NavLink
                  key={to}
                  to={lp(to)}
                  className={`nav-link ${active ? 'is-active' : ''}`}
                >
                  <span>{t(key)}</span>
                  {active && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="nav-link__bar"
                      transition={SPRING_SNAPPY}
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="nav-end">
            <LangSeg placement="bottom" />
            <Link to={lp('/join')} className="btn btn--glow btn--small nav-join">
              <span>{t('nav.join')}</span>
            </Link>
            <button
              ref={burgerRef}
              type="button"
              className="nav-burger"
              aria-expanded={open}
              aria-controls="mobile-sheet"
              aria-label={open ? t('nav.close') : t('nav.menu')}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} strokeWidth={1.8} aria-hidden="true" /> : <Menu size={20} strokeWidth={1.8} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={sheetRef}
            id="mobile-sheet"
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.menu')}
            initial={shouldReduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
          >
            <nav className="wrap sheet__nav" aria-label={t('nav.menu')}>
              <NavLink to={lp('/')} end>{t('nav.home')}</NavLink>
              {NAV.map(([to, key]) => (
                <NavLink key={to} to={lp(to)}>{t(key)}</NavLink>
              ))}
              <NavLink to={lp('/join')}>{t('nav.join')}</NavLink>
            </nav>
            <div className="wrap sheet__foot">
              <StatusPill />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  const { t, lp } = useLang();
  const shouldReduce = useReducedMotion();

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: shouldReduce ? 'auto' : 'smooth' });
  };

  return (
    <footer className="ftr">
      <div className="ftr__horizon" aria-hidden="true" />
      <div className="wrap">
        <div className="ftr__hero">
          <div className="ftr__headline">
            <p className="kicker">{t('home.closeKicker')}</p>
            <p className="ftr__motto">{t('footer.motto')}</p>
          </div>

          <div className="ftr__actions">
            <Magnetic>
              <Link to={lp('/join')} className="btn btn--glow btn--big">
                <span>{t('hero.ctaJoin')}</span>
                <DirArrow size={16} />
              </Link>
            </Magnetic>
            <StatusPill quiet />
          </div>

          <div className="ftr__mascot" aria-hidden="true">
            <img
              src="/images/quanto/quanto-obsidian.webp"
              alt=""
              width="148"
              height="160"
              loading="lazy"
            />
          </div>
        </div>

        <div className="ftr__panel">
          <div className="ftr__grid">
            <div className="ftr__brand">
              <img
                className="ftr__seals"
                src="/logo/quanta-triple-dark.webp"
                alt="University of Algiers 1, Faculty of Sciences, Quanta Scientific Club"
                width="506"
                height="154"
                loading="lazy"
                decoding="async"
              />
              <p className="ftr__address">{t('footer.address')}</p>
              <a className="ftr__mail-pill" href={`mailto:${CLUB_INFO.email}`}>
                <Mail size={13} strokeWidth={1.8} aria-hidden="true" />
                <bdi dir="ltr">{CLUB_INFO.email}</bdi>
              </a>
            </div>

            <nav className="ftr__col" aria-label={t('footer.explore')}>
              <h2 className="ftr__label">{t('footer.explore')}</h2>
              <ul>
                {[...NAV, ['/join', 'nav.join']].map(([to, key]) => (
                  <li key={to}><Link to={lp(to)}>{t(key)}</Link></li>
                ))}
              </ul>
            </nav>

            <nav className="ftr__col" aria-label={t('footer.projects')}>
              <h2 className="ftr__label">{t('footer.projects')}</h2>
              <ul>
                {PROJECTS.map((p) => (
                  <li key={p.slug}>
                    <Link to={lp(`/lab/${p.slug}`)} className="ftr__proj-link">
                      <span className="ftr__dot" style={{ background: p.accent }} aria-hidden="true" />
                      <bdi dir="ltr">{p.name}</bdi>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="ftr__col ftr__col--connect">
              <h2 className="ftr__label">{t('footer.follow')}</h2>
              <ul className="ftr__socials">
                {CLUB_INFO.socials.map((s) => (
                  <li key={s.id}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="ftr__social-link">
                      <bdi dir="ltr">{{ instagram: 'Instagram', facebook: 'Facebook', linkedin: 'LinkedIn' }[s.id]}</bdi>
                      <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="ftr__base">
          <span>© <bdi dir="ltr">2022–2026</bdi> · {t('footer.rights')}</span>
          <div className="ftr__base-end">
            <LangSeg placement="top" />
            <button type="button" className="ftr__top" onClick={scrollTop} aria-label={t('nav.top')}>
              <span>{t('nav.top')}</span>
              <ArrowUp size={14} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
