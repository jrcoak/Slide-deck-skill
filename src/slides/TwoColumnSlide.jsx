import React from 'react';
import theme from '../theme';

export default function TwoColumnSlide({ slide }) {
  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: theme.colors.bg,
        display: 'flex',
        flexDirection: 'column',
        padding: '80px 120px',
      }}
    >
      <h2
        style={{
          fontFamily: theme.fonts.heading,
          fontSize: 56,
          fontWeight: 300,
          lineHeight: 1.15,
          color: theme.colors.text,
          whiteSpace: 'pre-line',
          marginBottom: 48,
        }}
      >
        {slide.headline}
      </h2>
      <div
        style={{
          display: 'flex',
          gap: 60,
          flex: 1,
        }}
      >
        <div style={{ flex: 1 }}>
          {slide.left.title && (
            <h3
              style={{
                fontFamily: theme.fonts.body,
                fontSize: 24,
                fontWeight: 700,
                color: theme.colors.accent,
                marginBottom: 16,
                textTransform: 'uppercase',
                letterSpacing: 1,
              }}
            >
              {slide.left.title}
            </h3>
          )}
          <p
            style={{
              fontFamily: theme.fonts.body,
              fontSize: 22,
              lineHeight: 1.6,
              color: theme.colors.text,
            }}
          >
            {slide.left.body}
          </p>
        </div>
        <div
          style={{
            width: 1,
            background: theme.colors.border,
            alignSelf: 'stretch',
          }}
        />
        <div style={{ flex: 1 }}>
          {slide.right.title && (
            <h3
              style={{
                fontFamily: theme.fonts.body,
                fontSize: 24,
                fontWeight: 700,
                color: theme.colors.accent,
                marginBottom: 16,
                textTransform: 'uppercase',
                letterSpacing: 1,
              }}
            >
              {slide.right.title}
            </h3>
          )}
          <p
            style={{
              fontFamily: theme.fonts.body,
              fontSize: 22,
              lineHeight: 1.6,
              color: theme.colors.text,
            }}
          >
            {slide.right.body}
          </p>
        </div>
      </div>
    </div>
  );
}
