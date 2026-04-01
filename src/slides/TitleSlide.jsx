import React from 'react';
import theme from '../theme';

export default function TitleSlide({ slide }) {
  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: theme.colors.bg,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 120px',
      }}
    >
      <h1
        style={{
          fontFamily: theme.fonts.heading,
          fontSize: 96,
          fontWeight: 300,
          lineHeight: 1.1,
          color: theme.colors.text,
          whiteSpace: 'pre-line',
        }}
      >
        {slide.headline}
      </h1>
      {slide.subtitle && (
        <p
          style={{
            fontFamily: theme.fonts.body,
            fontSize: 28,
            color: theme.colors.textMuted,
            marginTop: 32,
          }}
        >
          {slide.subtitle}
        </p>
      )}
    </div>
  );
}
