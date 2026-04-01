import React from 'react';
import theme from '../theme';

export default function QuoteSlide({ slide }) {
  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: theme.colors.cardBg,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 200px',
      }}
    >
      <div
        style={{
          fontFamily: theme.fonts.heading,
          fontSize: 120,
          lineHeight: 0.8,
          color: theme.colors.accent,
          opacity: 0.3,
          marginBottom: 16,
        }}
      >
        &ldquo;
      </div>
      <blockquote
        style={{
          fontFamily: theme.fonts.heading,
          fontSize: 48,
          fontWeight: 300,
          lineHeight: 1.4,
          color: theme.colors.text,
          whiteSpace: 'pre-line',
          maxWidth: 1200,
        }}
      >
        {slide.quote}
      </blockquote>
      {(slide.attribution || slide.role) && (
        <div style={{ marginTop: 40 }}>
          {slide.attribution && (
            <p
              style={{
                fontFamily: theme.fonts.body,
                fontSize: 22,
                fontWeight: 700,
                color: theme.colors.text,
              }}
            >
              {slide.attribution}
            </p>
          )}
          {slide.role && (
            <p
              style={{
                fontFamily: theme.fonts.body,
                fontSize: 20,
                color: theme.colors.textMuted,
                marginTop: 4,
              }}
            >
              {slide.role}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
