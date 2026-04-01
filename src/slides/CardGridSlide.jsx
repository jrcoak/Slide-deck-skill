import React from 'react';
import theme from '../theme';

export default function CardGridSlide({ slide }) {
  const cards = slide.cards || [];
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
          marginBottom: 16,
        }}
      >
        {slide.headline}
      </h2>
      {slide.body && (
        <p
          style={{
            fontFamily: theme.fonts.body,
            fontSize: 20,
            color: theme.colors.textMuted,
            marginBottom: 40,
            maxWidth: 900,
          }}
        >
          {slide.body}
        </p>
      )}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${Math.min(cards.length, 3)}, 1fr)`,
          gap: 32,
          flex: 1,
          alignContent: 'start',
        }}
      >
        {cards.map((card, i) => (
          <div
            key={i}
            style={{
              background: theme.colors.cardBg,
              borderRadius: 12,
              padding: '36px 32px',
              border: `1px solid ${theme.colors.border}`,
            }}
          >
            {card.label && (
              <div
                style={{
                  fontFamily: theme.fonts.mono,
                  fontSize: 13,
                  fontWeight: 500,
                  color: theme.colors.accent,
                  marginBottom: 12,
                  textTransform: 'uppercase',
                  letterSpacing: 1.5,
                }}
              >
                {card.label}
              </div>
            )}
            <h3
              style={{
                fontFamily: theme.fonts.body,
                fontSize: 22,
                fontWeight: 700,
                color: theme.colors.text,
                marginBottom: 12,
              }}
            >
              {card.title}
            </h3>
            <p
              style={{
                fontFamily: theme.fonts.body,
                fontSize: 18,
                lineHeight: 1.5,
                color: theme.colors.textMuted,
              }}
            >
              {card.description}
            </p>
          </div>
        ))}
      </div>
      {slide.footnote && (
        <p
          style={{
            fontFamily: theme.fonts.body,
            fontSize: 16,
            fontStyle: 'italic',
            color: theme.colors.textLight,
            marginTop: 24,
          }}
        >
          {slide.footnote}
        </p>
      )}
    </div>
  );
}
