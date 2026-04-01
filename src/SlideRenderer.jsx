import React from 'react';
import TitleSlide from './slides/TitleSlide';
import SectionSlide from './slides/SectionSlide';
import TwoColumnSlide from './slides/TwoColumnSlide';
import CardGridSlide from './slides/CardGridSlide';
import BulletSlide from './slides/BulletSlide';
import DiscussionSlide from './slides/DiscussionSlide';
import ImageSlide from './slides/ImageSlide';
import QuoteSlide from './slides/QuoteSlide';
import theme from './theme';

const RENDERERS = {
  title: TitleSlide,
  section: SectionSlide,
  twoColumn: TwoColumnSlide,
  cardGrid: CardGridSlide,
  bullets: BulletSlide,
  discussion: DiscussionSlide,
  image: ImageSlide,
  quote: QuoteSlide,
};

export default function SlideRenderer({ slide }) {
  const Comp = RENDERERS[slide.type];
  if (!Comp) {
    return (
      <div
        style={{
          width: 1920,
          height: 1080,
          background: theme.colors.bg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: theme.fonts.body,
          fontSize: 32,
          color: theme.colors.textMuted,
        }}
      >
        Unknown slide type: {slide.type}
      </div>
    );
  }
  return <Comp slide={slide} />;
}
