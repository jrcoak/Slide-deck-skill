import React from 'react';
import theme from '../theme';

export default function BulletSlide({ slide }) {
  const items = slide.items || [];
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
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 28 }}>
        {items.map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 20 }}>
            <div
              style={{
                fontFamily: theme.fonts.mono,
                fontSize: 16,
                fontWeight: 700,
                color: '#FFFFFF',
                background: theme.colors.accent,
                borderRadius: 8,
                width: 36,
                height: 36,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                marginTop: 2,
              }}
            >
              {i + 1}
            </div>
            <div>
              {typeof item === 'string' ? (
                <p
                  style={{
                    fontFamily: theme.fonts.body,
                    fontSize: 24,
                    lineHeight: 1.5,
                    color: theme.colors.text,
                  }}
                >
                  {item}
                </p>
              ) : (
                <>
                  <p
                    style={{
                      fontFamily: theme.fonts.body,
                      fontSize: 24,
                      fontWeight: 700,
                      color: theme.colors.text,
                      marginBottom: 4,
                    }}
                  >
                    {item.title}
                  </p>
                  {item.description && (
                    <p
                      style={{
                        fontFamily: theme.fonts.body,
                        fontSize: 20,
                        lineHeight: 1.5,
                        color: theme.colors.textMuted,
                      }}
                    >
                      {item.description}
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
