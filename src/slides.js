// ============================================================
// slides.js — This is the ONLY file you edit per presentation.
//
// Each object in the array is one slide. The `type` field maps
// to a React component. Everything else is content.
//
// Available types:
//   title       — Full-screen headline + subtitle
//   section     — Accent-colored divider slide
//   twoColumn   — Headline + two columns with optional titles
//   cardGrid    — Headline + grid of cards (auto 1-3 columns)
//   bullets     — Headline + numbered list (strings or {title, description})
//   discussion  — Headline + pill/chip seeds for brainstorming
//   image       — Headline + centered image from public/
//   quote       — Large quote with attribution
// ============================================================

export const slides = [
  // 1 — Title
  {
    type: 'title',
    headline: 'Your Presentation\nTitle Here',
    subtitle: 'Company × Partner',
  },

  // 2 — Section divider
  {
    type: 'section',
    headline: 'The Problem',
    subtitle: 'Why this matters now',
  },

  // 3 — Two column layout
  {
    type: 'twoColumn',
    headline: 'Before and After',
    left: {
      title: 'Today',
      body: 'Describe the current state. What pain points exist? What manual processes slow things down? What risks are being accepted?',
    },
    right: {
      title: 'Tomorrow',
      body: 'Describe the desired future state. What does success look like? What becomes possible? What gets eliminated?',
    },
  },

  // 4 — Card grid
  {
    type: 'cardGrid',
    headline: 'Key Capabilities',
    body: 'A brief intro sentence about what these capabilities enable.',
    cards: [
      {
        label: '01',
        title: 'First Capability',
        description: 'Explain what this does and why it matters to the audience.',
      },
      {
        label: '02',
        title: 'Second Capability',
        description: 'Explain what this does and why it matters to the audience.',
      },
      {
        label: '03',
        title: 'Third Capability',
        description: 'Explain what this does and why it matters to the audience.',
      },
    ],
    footnote: 'Optional footnote or source attribution.',
  },

  // 5 — Bullet list (simple strings)
  {
    type: 'bullets',
    headline: 'How It Works',
    items: [
      'First step or key point',
      'Second step or key point',
      'Third step or key point',
      'Fourth step or key point',
    ],
  },

  // 6 — Bullet list (with titles and descriptions)
  {
    type: 'bullets',
    headline: 'Use Cases',
    items: [
      {
        title: 'Use Case One',
        description: 'Brief explanation of this use case and its impact.',
      },
      {
        title: 'Use Case Two',
        description: 'Brief explanation of this use case and its impact.',
      },
      {
        title: 'Use Case Three',
        description: 'Brief explanation of this use case and its impact.',
      },
    ],
  },

  // 7 — Quote
  {
    type: 'quote',
    quote: 'A compelling quote from a customer,\nanalyst, or industry leader.',
    attribution: 'Jane Smith',
    role: 'VP Engineering, Acme Corp',
  },

  // 8 — Discussion seeds
  {
    type: 'discussion',
    headline: 'Discussion',
    seeds: [
      'What does your current workflow look like?',
      'Where are the biggest bottlenecks?',
      'What would you automate first?',
      'How do you measure success today?',
      'What blockers have you hit before?',
      'Who else should be involved?',
    ],
  },

  // 9 — Next steps
  {
    type: 'bullets',
    headline: 'Next Steps',
    items: [
      'Define pilot scope and success criteria',
      'Identify first use cases',
      'Schedule technical deep-dive',
      'Set timeline for evaluation',
    ],
  },
];
