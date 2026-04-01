import React, { useState, useEffect, useCallback } from 'react';
import useSlideScale from './useSlideScale';
import { slides } from './slides';
import SlideRenderer from './SlideRenderer';
import theme from './theme';

export default function DeckApp() {
  const [current, setCurrent] = useState(0);
  const total = slides.length;
  const { scale, offsetX, offsetY, baseW, baseH } = useSlideScale();

  const go = useCallback(
    (dir) => {
      setCurrent((prev) => Math.max(0, Math.min(total - 1, prev + dir)));
    },
    [total],
  );

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        go(1);
      }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        go(-1);
      }
      if (e.key === 'Home') {
        e.preventDefault();
        setCurrent(0);
      }
      if (e.key === 'End') {
        e.preventDefault();
        setCurrent(total - 1);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [go, total]);

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    go(x < rect.width / 3 ? -1 : 1);
  };

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        background: '#000',
        overflow: 'hidden',
        cursor: 'pointer',
        position: 'relative',
      }}
      onClick={handleClick}
    >
      {/* Progress bar */}
      <div
        style={{
          position: 'absolute',
          top: offsetY,
          left: offsetX,
          width: baseW * scale,
          height: 3 * scale,
          background: 'rgba(0,0,0,0.08)',
          zIndex: 20,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${((current + 1) / total) * 100}%`,
            background: theme.colors.accent,
            transition: 'width 0.3s ease',
          }}
        />
      </div>

      {/* Scaled slide container */}
      <div
        style={{
          position: 'absolute',
          top: offsetY,
          left: offsetX,
          width: baseW,
          height: baseH,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          overflow: 'hidden',
        }}
      >
        <SlideRenderer slide={slides[current]} />
      </div>

      {/* Slide counter */}
      <div
        style={{
          position: 'absolute',
          bottom: offsetY + 16 * scale,
          right: offsetX + 24 * scale,
          fontFamily: theme.fonts.body,
          fontSize: 12 * scale,
          fontWeight: 500,
          color: 'rgba(0,0,0,0.3)',
          zIndex: 20,
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        {current + 1} / {total}
      </div>

      {/* Nav hint */}
      <div
        style={{
          position: 'absolute',
          bottom: offsetY + 16 * scale,
          left: offsetX + 24 * scale,
          fontFamily: theme.fonts.body,
          fontSize: 11 * scale,
          color: 'rgba(0,0,0,0.25)',
          zIndex: 20,
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        ← → or click to navigate
      </div>
    </div>
  );
}
