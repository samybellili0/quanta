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
  const touchTimerRef = useRef(0);
  const syncLoopRef = useRef(() => {});

  useEffect(() => {
    pauseReasonsRef.current.user = paused;
    syncLoopRef.current();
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

    let scrollSettleTimer = 0;
    const onNativeScroll = () => {
      if (pauseReasonsRef.current.touch || dragRef.current.active) {
        window.clearTimeout(scrollSettleTimer);
        scrollSettleTimer = window.setTimeout(() => {
          if (!pauseReasonsRef.current.touch && !dragRef.current.active) {
            normalizeLoop();
          }
        }, 120);
        return;
      }
      normalizeLoop();
    };
    el.addEventListener('scroll', onNativeScroll, { passive: true });

    let rafId = 0;
    let subpx = 0;
    let lastTs = 0;
    let inView = false;
    let pageVisible = typeof document === 'undefined' || document.visibilityState !== 'hidden';

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTs = 0;
    };

    const isPaused = () => {
      const p = pauseReasonsRef.current;
      return p.hover || p.touch || p.nudge || p.user || dragRef.current.active;
    };

    const tick = (ts) => {
      if (!inView || !pageVisible || shouldReduce || isPaused()) {
        rafId = 0;
        lastTs = 0;
        return;
      }
      const dt = lastTs ? Math.min(48, Math.max(8, ts - lastTs)) : 16.67;
      lastTs = ts;
      subpx += speed * (dt / 16.67);
      if (Math.abs(subpx) >= 1) {
        const step = subpx > 0 ? Math.floor(subpx) : Math.ceil(subpx);
        el.scrollLeft += step;
        subpx -= step;
        normalizeLoop();
      }
      rafId = requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (inView && pageVisible && !shouldReduce && !isPaused()) {
        if (!rafId) rafId = requestAnimationFrame(tick);
      } else {
        stopLoop();
      }
    };
    syncLoopRef.current = syncLoop;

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
      syncLoopRef.current = () => {};
      window.clearTimeout(scrollSettleTimer);
      window.clearTimeout(nudgeTimerRef.current);
      window.clearTimeout(touchTimerRef.current);
      el.removeEventListener('scroll', onNativeScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (ro) ro.disconnect();
      if (io) io.disconnect();
    };
  }, [shouldReduce, speed]);

  const setTouchHold = () => {
    window.clearTimeout(touchTimerRef.current);
    pauseReasonsRef.current.touch = true;
    syncLoopRef.current();
  };

  const releaseTouchHold = () => {
    window.clearTimeout(touchTimerRef.current);
    touchTimerRef.current = window.setTimeout(() => {
      pauseReasonsRef.current.touch = false;
      syncLoopRef.current();
    }, 1200);
  };

  const nudge = (delta) => {
    const el = trackRef.current;
    if (!el) return;
    pauseReasonsRef.current.nudge = true;
    syncLoopRef.current();
    window.clearTimeout(nudgeTimerRef.current);
    el.scrollBy({ left: delta, behavior: shouldReduce ? 'auto' : 'smooth' });
    nudgeTimerRef.current = window.setTimeout(() => {
      pauseReasonsRef.current.nudge = false;
      syncLoopRef.current();
    }, 1100);
  };

  const handlers = {
    onMouseEnter: () => {
      pauseReasonsRef.current.hover = true;
      syncLoopRef.current();
    },
    onMouseLeave: () => {
      pauseReasonsRef.current.hover = false;
      dragRef.current.active = false;
      syncLoopRef.current();
    },
    onTouchStart: setTouchHold,
    onTouchEnd: releaseTouchHold,
    onTouchCancel: releaseTouchHold,
    onPointerDown: (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || !trackRef.current) return;
      dragRef.current = {
        active: true,
        startX: e.clientX,
        startLeft: trackRef.current.scrollLeft,
        moved: false,
      };
      syncLoopRef.current();
    },
    onPointerMove: (e) => {
      if (!dragRef.current.active || !trackRef.current) return;
      const dx = e.clientX - dragRef.current.startX;
      if (Math.abs(dx) > 5) dragRef.current.moved = true;
      trackRef.current.scrollLeft = dragRef.current.startLeft - dx;
    },
    onPointerUp: () => {
      dragRef.current.active = false;
      syncLoopRef.current();
    },
    onPointerCancel: () => {
      dragRef.current.active = false;
      syncLoopRef.current();
    },
  };

  return { trackRef, dragRef, nudge, handlers };
}
