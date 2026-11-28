import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const SPRING_SNAPPY = { type: 'spring', stiffness: 420, damping: 32, mass: 0.8 };
export const SPRING_MAGNETIC = { stiffness: 280, damping: 20, mass: 0.45 };
export const SPRING_SMOOTH = { type: 'spring', stiffness: 220, damping: 28, mass: 0.9 };
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

export function ScrollProgress() {
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 320, damping: 36, restDelta: 0.001 });

  if (shouldReduce) return null;

  return <motion.div className="progress-bar" style={{ scaleX }} aria-hidden="true" />;
}

/**
 * Tactile Magnetic Wrapper: physically pulls buttons/CTAs gently toward cursor
 * with zero React re-renders via Framer Motion values.
 */
export function Magnetic({ children, strength = 0.28, className = '' }) {
  const shouldReduce = useReducedMotion();
  const ref = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_MAGNETIC);
  const y = useSpring(rawY, SPRING_MAGNETIC);

  const onMove = (e) => {
    if (shouldReduce || e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    rawX.set(dx * strength);
    rawY.set(dy * strength);
  };

  const onLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.span
      ref={ref}
      className={`magnetic ${className}`}
      style={shouldReduce ? undefined : { x, y }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </motion.span>
  );
}

/**
 * Linear / Raycast Cursor-Reactive Glass Card:
 * Updates --mx / --my directly on DOM element (zero React state churn)
 * to illuminate a razor-thin 1px border & subtle specular sheen under the pointer.
 */
export function SpotlightCard({ children, className = '', as: Tag = 'div', accent, style, ...rest }) {
  const ref = useRef(null);

  const onMove = (e) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${Math.round(e.clientX - r.left)}px`);
    ref.current.style.setProperty('--my', `${Math.round(e.clientY - r.top)}px`);
  };

  const mergedStyle = accent ? { ...style, '--card-accent': accent } : style;

  return (
    <Tag
      ref={ref}
      className={`spotcard ${className}`}
      style={mergedStyle}
      onPointerMove={onMove}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Bold 3D Staggered Word Entrance Choreography (blur + Y lift + subtle perspective settle).
 * Observes static outer ref so headings never stall invisible.
 */
export function RevealWords({ text, className = '', immediate = false, delay = 0 }) {
  const shouldReduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0, margin: '80px 0px -10px 0px' });
  const words = String(text || '').split(' ').filter(Boolean);

  if (shouldReduce) {
    return <span className={className}>{text}</span>;
  }

  const show = immediate || inView;

  return (
    <span ref={ref} className={`rwords ${className}`}>
      {words.map((w, i) => (
        <span key={i} className="rwords__wrap">
          <motion.span
            className="rwords__word"
            initial={{ opacity: 0.001, y: '72%', filter: 'blur(6px)' }}
            animate={show
              ? { opacity: 1, y: '0%', filter: 'blur(0px)' }
              : { opacity: 0.001, y: '72%', filter: 'blur(6px)' }}
            transition={{
              duration: 0.68,
              delay: delay + i * 0.048,
              ease: EASE_OUT_EXPO,
            }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  );
}

/**
 * Backwards-compatible single-phrase reveal wrapper.
 */
export function RevealLine({ children, delay = 0, className = '', immediate = false }) {
  const shouldReduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0, margin: '80px 0px -10px 0px' });

  if (shouldReduce) return <span className={className}>{children}</span>;
  const show = immediate || inView;

  return (
    <span ref={ref} className={`rline-mask ${className}`}>
      <motion.span
        className="rline-inner"
        initial={{ y: '85%', opacity: 0.001, filter: 'blur(5px)' }}
        animate={show
          ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
          : { y: '85%', opacity: 0.001, filter: 'blur(5px)' }}
        transition={{ duration: 0.66, delay, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function FadeLift({ children, delay = 0, y = 20, className = '', immediate = false, as = 'div', ...rest }) {
  const shouldReduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0, margin: '80px 0px -10px 0px' });
  const Tag = motion[as] || motion.div;

  if (shouldReduce) {
    const Plain = as;
    return <Plain className={className} {...rest}>{children}</Plain>;
  }

  const show = immediate || inView;

  return (
    <Tag
      ref={ref}
      className={className}
      initial={{ opacity: 0.001, y }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0.001, y }}
      transition={{ duration: 0.6, delay, ease: EASE_OUT_EXPO }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Apple Pro / Rejouice Scroll-Illuminated Manifesto Word:
 * Lights up smoothly from dim slate to luminous white/cyan as scroll progresses.
 */
function LitWord({ word, progress, range, highlight }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <motion.span
      className={`lit-word ${highlight ? 'lit-word--cyan' : ''}`}
      style={{ opacity, y }}
    >
      {word}{' '}
    </motion.span>
  );
}

export function ScrollLitManifesto({ text, highlightIndices = [] }) {
  const shouldReduce = useReducedMotion();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 78%', 'end 46%'],
  });

  const words = String(text || '').split(' ').filter(Boolean);

  if (shouldReduce) {
    return (
      <p ref={containerRef} className="manifesto-text">
        {words.map((w, i) => (
          <span key={i} className={highlightIndices.includes(i) ? 'lit-word--cyan' : ''}>
            {w}{' '}
          </span>
        ))}
      </p>
    );
  }

  return (
    <p ref={containerRef} className="manifesto-text">
      {words.map((w, i) => {
        const start = i / words.length;
        const end = Math.min(1, start + 1.6 / words.length);
        return (
          <LitWord
            key={i}
            word={w}
            progress={scrollYProgress}
            range={[start, end]}
            highlight={highlightIndices.includes(i)}
          />
        );
      })}
    </p>
  );
}

export function CountUp({ value, prefix = '', suffix = '', format = true, animate = true }) {
  const shouldReduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0 });
  const skip = shouldReduce || !animate;
  const [n, setN] = useState(skip ? value : 0);

  useEffect(() => {
    if (skip) {
      setN(value);
      return undefined;
    }
    if (!inView) return undefined;
    let raf = 0;
    const t0 = performance.now();
    const dur = 750;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      const eased = 1 - (1 - k) ** 4;
      setN(Math.round(value * eased));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, skip]);

  const shown = format && value > 2100 ? n.toLocaleString('en-US') : String(n);

  return (
    <span ref={ref} className="counter">
      <bdi dir="ltr">{prefix}{shown}{suffix}</bdi>
    </span>
  );
}
