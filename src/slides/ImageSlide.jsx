import React from 'react';
import theme from '../theme';

export default function ImageSlide({ slide }) {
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
      {slide.headline && (
        <h2
          style={{
            fontFamily: theme.fonts.heading,
            fontSize: 56,
            fontWeight: 300,
            lineHeight: 1.15,
            color: theme.colors.text,
            whiteSpace: 'pre-line',
            marginBottom: 32,
          }}
        >
          {slide.headline}
        </h2>
      )}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <img
          src={slide.src}
          alt={slide.alt || ''}
          style={{
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain',
            borderRadius: 8,
          }}
        />
      </div>
      {slide.caption && (
        <p
          style={{
            fontFamily: theme.fonts.body,
            fontSize: 18,
            color: theme.colors.textLight,
            textAlign: 'center',
            marginTop: 16,
          }}
        >
          {slide.caption}
        </p>
      )}
    </div>
  );
}
