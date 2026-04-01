import React from 'react';
import theme from '../theme';

export default function SectionSlide({ slide }) {
  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: theme.colors.accent,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 120px',
      }}
    >
      <h1
        style={{
          fontFamily: theme.fonts.heading,
          fontSize: 80,
          fontWeight: 300,
          lineHeight: 1.15,
          color: '#FFFFFF',
          whiteSpace: 'pre-line',
        }}
      >
        {slide.headline}
      </h1>
      {slide.subtitle && (
        <p
          style={{
            fontFamily: theme.fonts.body,
            fontSize: 24,
            color: 'rgba(255,255,255,0.7)',
            marginTop: 24,
          }}
        >
          {slide.subtitle}
        </p>
      )}
    </div>
  );
}
