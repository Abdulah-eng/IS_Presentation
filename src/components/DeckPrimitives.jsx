import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CornersOut,
  Keyboard,
  SquaresFour,
} from '@phosphor-icons/react';

export const STAGE_WIDTH = 1920;
export const STAGE_HEIGHT = 1080;
export const EASE = [0.16, 1, 0.3, 1];

export function Reveal({
  show = true,
  delay = 0,
  y = 28,
  x = 0,
  duration = 0.7,
  className,
  style,
  children,
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y, x }}
      animate={show ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y, x }}
      transition={{ duration, ease: EASE, delay: show ? delay : 0 }}
    >
      {children}
    </motion.div>
  );
}

export function WordTitle({ children, wide = false, delay = 0, size, style }) {
  const words = children.split(' ');
  return (
    <h1
      className={`title${wide ? ' wide' : ''}`}
      style={{ ...(size ? { fontSize: size } : null), ...style }}
      aria-label={children}
    >
      {words.map((word, idx) => (
        <span className="word" aria-hidden="true" key={`${word}-${idx}`}>
          <motion.span
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.8, ease: EASE, delay: delay + idx * 0.07 }}
          >
            {word}
          </motion.span>
          {idx < words.length - 1 ? '\u00A0' : null}
        </span>
      ))}
    </h1>
  );
}

export function StageIcon({ icon: Icon, delay = 0, size = 104, iconSize = 50 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.3 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 220, damping: 16, delay }}
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        background: 'var(--ink)',
        color: '#fff',
        display: 'grid',
        placeItems: 'center',
        margin: '0 auto',
      }}
    >
      <Icon size={iconSize} weight="bold" />
    </motion.div>
  );
}

function parseHash(slides) {
  const match = location.hash.match(/^#(\d+)(?:\.(\d+))?$/);
  if (!match) return { i: 0, step: 0 };
  const i = Math.min(Math.max(Number(match[1]) - 1, 0), slides.length - 1);
  return { i, step: Math.min(Number(match[2] ?? 0), slides[i].steps) };
}

function useStageScale() {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const update = () =>
      setScale(Math.min(window.innerWidth / STAGE_WIDTH, window.innerHeight / STAGE_HEIGHT));
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return scale;
}

function useIdle(timeoutMs) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    let timer;
    const reset = () => {
      setIdle(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIdle(true), timeoutMs);
    };
    reset();
    window.addEventListener('mousemove', reset);
    return () => {
      window.removeEventListener('mousemove', reset);
      window.clearTimeout(timer);
    };
  }, [timeoutMs]);
  return idle;
}

function Overview({ slides, current, onPick }) {
  const ref = useRef(null);
  const [thumbWidth, setThumbWidth] = useState(320);

  useEffect(() => {
    const el = ref.current?.querySelector('.thumb');
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setThumbWidth(entry.contentRect.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="always">
      <div className="overview" ref={ref}>
        {slides.map((slide, idx) => (
          <button
            key={slide.id}
            className={`thumb${idx === current ? ' current' : ''}`}
            onClick={() => onPick(idx)}
            autoFocus={idx === current}
          >
            <div
              className="stage"
              style={{
                left: 0,
                top: 0,
                transformOrigin: '0 0',
                transform: `scale(${thumbWidth / STAGE_WIDTH})`,
              }}
            >
              <slide.Component step={slide.steps} />
            </div>
            <span className="thumb-label">
              {idx + 1}. {slide.label}
            </span>
          </button>
        ))}
      </div>
    </MotionConfig>
  );
}

export function Deck({ slides }) {
  const [pos, setPos] = useState(() => parseHash(slides));
  const [overview, setOverview] = useState(false);
  const [blackout, setBlackout] = useState(false);
  const [help, setHelp] = useState(false);
  const [ready, setReady] = useState(() => !new URLSearchParams(location.search).has('capture'));
  const scale = useStageScale();
  const idle = useIdle(2200);
  const touchStartX = useRef(null);

  const next = useCallback(() => {
    setPos(({ i, step }) =>
      step < slides[i].steps
        ? { i, step: step + 1 }
        : i < slides.length - 1
          ? { i: i + 1, step: 0 }
          : { i, step }
    );
  }, [slides]);

  const prev = useCallback(() => {
    setPos(({ i, step }) =>
      step > 0
        ? { i, step: step - 1 }
        : i > 0
          ? { i: i - 1, step: slides[i - 1].steps }
          : { i, step }
    );
  }, [slides]);

  const jump = useCallback((i, step = 0) => setPos({ i, step }), []);

  useEffect(() => {
    const hash = `#${pos.i + 1}${pos.step ? `.${pos.step}` : ''}`;
    if (location.hash !== hash) {
      history.replaceState(null, '', hash);
    }
  }, [pos]);

  useEffect(() => {
    const onHashChange = () => setPos(parseHash(slides));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [slides]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key;
      if (!ready) {
        setReady(true);
        return;
      }
      if (help && key !== '?') {
        setHelp(false);
        return;
      }
      if (blackout && !['b', 'B', '.'].includes(key)) {
        setBlackout(false);
        return;
      }
      if (['Escape', 'o', 'O', 'g', 'G'].includes(key)) {
        setOverview((v) => !v);
      } else if (overview) {
        return;
      } else if (['ArrowRight', 'ArrowDown', ' ', 'PageDown', 'Enter', 'n', 'N'].includes(key)) {
        e.preventDefault();
        next();
      } else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace', 'p', 'P'].includes(key)) {
        e.preventDefault();
        prev();
      } else if (key === 'Home') {
        jump(0);
      } else if (key === 'End') {
        jump(slides.length - 1, slides[slides.length - 1].steps);
      } else if (key === 'f' || key === 'F') {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen();
      } else if (key === 'b' || key === 'B' || key === '.') {
        setBlackout((v) => !v);
      } else if (key === '?') {
        setHelp((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [next, prev, jump, overview, blackout, help, slides, ready]);

  const handleViewportClick = (e) => {
    if (e.button === 0) {
      if (e.clientX < window.innerWidth * 0.2) prev();
      else next();
    }
  };

  const currentSlide = slides[pos.i];
  const SlideComponent = currentSlide.Component;
  const totalBuilds = slides.reduce((acc, s) => acc + s.steps + 1, 0);
  const doneBuilds = slides.slice(0, pos.i).reduce((acc, s) => acc + s.steps + 1, 0) + pos.step + 1;

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`viewport${idle && !overview ? ' idle' : ''}`}
        onClick={handleViewportClick}
        onContextMenu={(e) => {
          e.preventDefault();
          prev();
        }}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(dx) > 50) {
            if (dx < 0) next();
            else prev();
          }
          touchStartX.current = null;
        }}
      >
        <div
          className="stage"
          style={{ transform: `translate(-50%, -50%) scale(${scale})` }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {ready && (
              <motion.div
                key={currentSlide.id}
                className="slide"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.35 } }}
                exit={{ opacity: 0, transition: { duration: 0.22 } }}
              >
                <SlideComponent step={pos.step} />
              </motion.div>
            )}
          </AnimatePresence>
          {ready && pos.i > 0 && <div className="slide-num">{pos.i + 1}</div>}
        </div>

        <div className="progress" style={{ width: `${(doneBuilds / totalBuilds) * 100}%` }} />

        <div
          className="hud"
          style={{ opacity: Number(!idle), pointerEvents: idle ? 'none' : 'auto' }}
          onClick={(e) => e.stopPropagation()}
        >
          <span>
            {pos.i + 1} / {slides.length}
          </span>
          <button aria-label="Previous" onClick={prev}>
            <ArrowLeft size={16} weight="bold" />
          </button>
          <button aria-label="Next" onClick={next}>
            <ArrowRight size={16} weight="bold" />
          </button>
          <button aria-label="All slides" onClick={() => setOverview(true)}>
            <SquaresFour size={16} weight="bold" />
          </button>
          <button
            aria-label="Fullscreen"
            onClick={() =>
              document.fullscreenElement
                ? document.exitFullscreen()
                : document.documentElement.requestFullscreen()
            }
          >
            <CornersOut size={16} weight="bold" />
          </button>
          <button aria-label="Keyboard shortcuts" onClick={() => setHelp(true)}>
            <Keyboard size={16} weight="bold" />
          </button>
        </div>
      </div>

      {overview && (
        <Overview
          slides={slides}
          current={pos.i}
          onPick={(idx) => {
            jump(idx);
            setOverview(false);
          }}
        />
      )}

      {blackout && <div className="blackout" onClick={() => setBlackout(false)} />}

      {help && (
        <div className="help" onClick={() => setHelp(false)}>
          <h2>Presenting</h2>
          <dl>
            <dt>Right, Space, Page Down</dt>
            <dd>Next build or slide</dd>
            <dt>Left, Page Up</dt>
            <dd>Back one build</dd>
            <dt>Click</dt>
            <dd>Next (left edge goes back)</dd>
            <dt>F</dt>
            <dd>Fullscreen</dd>
            <dt>O or Esc</dt>
            <dd>All slides</dd>
            <dt>B</dt>
            <dd>Black screen</dd>
            <dt>Home / End</dt>
            <dd>First / last slide</dd>
          </dl>
        </div>
      )}
    </MotionConfig>
  );
}
