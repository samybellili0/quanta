import { useEffect, useRef } from 'react';

/**
 * Shared bidirectional infinite horizontal auto-scroll rail controller.
 * - Auto-scrolls smoothly only when visible inside the viewport & tab is active.
 * - Pauses automatically during hover, touch, mouse drag, or programmatic nudge.
 * - Supports native trackpad/wheel/touch horizontal scrolling and 3x infinite wrap.
 */
export function useAutoRail({ speed = 0.55, shouldReduce = false, paused = false }) {
  const trackRef = useRef(null);
  const pauseReasonsRef = useRef({ hover: false, touch: false, nudge: false, user: paused });
  const dragRef = useRef({ active: false, startX: 0, startLeft: 0, moved: false });
  const nudgeTimerRef = useRef(0);

  useEffect(() => {
    pauseReasonsRef.current.user = paused;
  }, [paused]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;

    let setWidth = 0;
    const measureSetWidth = () => {
      const next = el.scrollWidth / 3;
      if (next > 0) setWidth = next;
      return setWidth;
    };

    const initCenter = () => {
      const w = setWidth || measureSetWidth();
      if (w > 0 && el.scrollLeft < 10) el.scrollLeft = w;
    };

    const normalizeLoop = () => {
      const w = setWidth || measureSetWidth();
      if (w <= 0) return;
      if (el.scrollLeft >= w * 2) el.scrollLeft -= w;
      else if (el.scrollLeft <= 2) el.scrollLeft += w;
    };

    measureSetWidth();
    initCenter();
    el.addEventListener('scroll', normalizeLoop, { passive: true });

    let rafId = 0;
    let subpx = 0;
    let inView = false;
    let pageVisible = typeof document === 'undefined' || document.visibilityState !== 'hidden';

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const isPaused = () => {
      const p = pauseReasonsRef.current;
      return p.hover || p.touch || p.nudge || p.user || dragRef.current.active;
    };

    const tick = () => {
      if (!inView || !pageVisible || shouldReduce) {
        rafId = 0;
        return;
      }
      if (!isPaused()) {
        subpx += speed;
        if (Math.abs(subpx) >= 1) {
          const step = subpx > 0 ? Math.floor(subpx) : Math.ceil(subpx);
          el.scrollLeft += step;
          subpx -= step;
          normalizeLoop();
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (inView && pageVisible && !shouldReduce) {
        if (!rafId) rafId = requestAnimationFrame(tick);
      } else {
        stopLoop();
      }
    };

    const ro = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          measureSetWidth();
        })
      : null;
    if (ro) ro.observe(el);

    const io = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          (entries) => {
            inView = entries.some((entry) => entry.isIntersecting);
            if (inView) {
              measureSetWidth();
              initCenter();
            }
            syncLoop();
          },
          { rootMargin: '200px 0px' },
        )
      : null;

    if (io) {
      io.observe(el);
    } else {
      inView = true;
      syncLoop();
    }

    const onVisibilityChange = () => {
      pageVisible = document.visibilityState !== 'hidden';
      syncLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stopLoop();
      window.clearTimeout(nudgeTimerRef.current);
      el.removeEventListener('scroll', normalizeLoop);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (ro) ro.disconnect();
      if (io) io.disconnect();
    };
  }, [shouldReduce, speed]);

  const nudge = (delta) => {
    const el = trackRef.current;
    if (!el) return;
    pauseReasonsRef.current.nudge = true;
    window.clearTimeout(nudgeTimerRef.current);
    el.scrollBy({ left: delta, behavior: shouldReduce ? 'auto' : 'smooth' });
    nudgeTimerRef.current = window.setTimeout(() => {
      pauseReasonsRef.current.nudge = false;
    }, 1100);
  };

  const handlers = {
    onMouseEnter: () => { pauseReasonsRef.current.hover = true; },
    onMouseLeave: () => {
      pauseReasonsRef.current.hover = false;
      dragRef.current.active = false;
    },
    onTouchStart: () => {
      window.clearTimeout(nudgeTimerRef.current);
      pauseReasonsRef.current.touch = true;
    },
    onTouchEnd: () => {
      window.clearTimeout(nudgeTimerRef.current);
      nudgeTimerRef.current = window.setTimeout(() => {
        pauseReasonsRef.current.touch = false;
      }, 1200);
    },
    onPointerDown: (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || !trackRef.current) return;
      dragRef.current = {
        active: true,
        startX: e.clientX,
        startLeft: trackRef.current.scrollLeft,
        moved: false,
      };
    },
    onPointerMove: (e) => {
      if (!dragRef.current.active || !trackRef.current) return;
      const dx = e.clientX - dragRef.current.startX;
      if (Math.abs(dx) > 5) dragRef.current.moved = true;
      trackRef.current.scrollLeft = dragRef.current.startLeft - dx;
    },
    onPointerUp: () => { dragRef.current.active = false; },
    onPointerCancel: () => { dragRef.current.active = false; },
  };

  return { trackRef, dragRef, nudge, handlers };
}
