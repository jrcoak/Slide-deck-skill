import React from 'react';
import theme from '../theme';

export default function DiscussionSlide({ slide }) {
  const seeds = slide.seeds || [];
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
          flexWrap: 'wrap',
          gap: 16,
          flex: 1,
          alignContent: 'start',
        }}
      >
        {seeds.map((seed, i) => (
          <div
            key={i}
            style={{
              fontFamily: theme.fonts.body,
              fontSize: 20,
              color: theme.colors.text,
              background: theme.colors.accentLight,
              border: `1px solid ${theme.colors.border}`,
              borderRadius: 999,
              padding: '14px 28px',
            }}
          >
            {seed}
          </div>
        ))}
      </div>
    </div>
  );
}
