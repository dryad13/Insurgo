/*
 * Content for Insurgo v3.
 * Positioning: Insurgo builds local SMBs and brick-and-mortar stores a custom
 * system to run and track their entire operation (the capability of Odoo/SAP,
 * built around how they work and owned by them) — then automates the busywork
 * on top once the system is validated. Narrative spine: Track → Optimize → Automate.
 *
 * NOTE for future edits: no client proof exists yet, so we intentionally lead
 * with method + risk-reversal (free audit) + a "founding clients" offer instead
 * of testimonials or metrics. Do not invent case studies, logos, or numbers.
 * TODO: personalize `builder` with the real founder background when available.
 */

export const CONTENT = {
  nav: {
    links: [
      { label: 'The problem', href: '#problem' },
      { label: 'How it works', href: '#approach' },
      { label: 'Custom vs. off-the-shelf', href: '#compare' },
      { label: 'FAQ', href: '#faq' },
    ],
    cta: { label: 'Book a free audit', href: '#contact' },
  },

  hero: {
    eyebrow: 'Custom business systems for local operators',
    headline: 'Your own system to\nrun the whole business.',
    subheadline:
      'Insurgo builds local shops and service businesses a custom system to track inventory, sales, customers, and cash in real time — the capability of Odoo or SAP, built around how you actually operate and owned by you. Once it\u2019s proven, we automate the busywork on top.',
    primaryCta: { label: 'Book a free systems audit', href: '#contact' },
    secondaryCta: { label: 'See how it works', href: '#approach' },
    badge: 'Now taking founding clients',
    note: 'Built around your business — owned by you, not rented.',
  },

  // Rendered as "The problem" (Philosophy component, section id="problem").
  philosophy: {
    eyebrow: 'The problem',
    title: 'Most local businesses run on guesswork and glued-together tools.',
    paragraphs: [
      'A POS that doesn\u2019t talk to your stock. Orders taken over WhatsApp, text, and a notebook by the till. A spreadsheet someone updates when they remember. Receipts in a shoebox for the accountant.',
      'The information exists — it\u2019s just scattered across tools that were never meant to work together. So you can\u2019t see what\u2019s really happening until it\u2019s too late to do anything about it.',
    ],
    closing: [
      'You can\u2019t fix what you can\u2019t see, and you can\u2019t automate what you can\u2019t measure.',
      'So we start with the foundation: one system that reflects how your business actually runs. Then we optimize it. Then we automate it.',
    ],
  },

  // Rendered as "How we work: Track / Optimize / Automate" (SystemCards, id="approach").
  systems: {
    eyebrow: 'How we work',
    title: 'Track. Optimize.\nAutomate.',
    cards: [
      {
        label: 'Phase 01 — Track',
        title: 'Get the whole business into one system',
        description:
          'We build a custom system around your real workflow — inventory, sales and POS, customers, purchasing, and cash — so there\u2019s one source of truth you own and can check from anywhere. We start with whatever is most broken and expand from there.',
        outcomes: ['One source of truth', 'Real-time visibility', 'Shaped to your workflow'],
      },
      {
        label: 'Phase 02 — Optimize',
        title: 'Make the numbers match the floor',
        description:
          'We run the system on your real data, close the gaps, train your team, and tune it until what you see on screen matches what\u2019s actually happening in the business. No automation until the foundation is trusted.',
        outcomes: ['Tested on real data', 'Team trained', 'Reporting you can trust'],
      },
      {
        label: 'Phase 03 — Automate',
        title: 'Let the repetitive work run itself',
        description:
          'Once the system is solid, we layer automation on top — low-stock reordering, customer follow-ups, daily reporting, reconciliation — so the busywork happens without anyone touching it.',
        outcomes: ['Automatic reordering', 'Follow-ups & reporting', 'Fewer manual hours'],
      },
    ],
  },

  // Rendered as "See it in action" (SystemFlow, id="flow").
  flow: {
    eyebrow: 'See it in action',
    title: 'One sale, one connected system',
    intro:
      'A single transaction moves through the whole system automatically — no double entry, no end-of-day guesswork. Here\u2019s what happens the moment you make a sale.',
    steps: [
      { id: '01', label: 'A sale is rung up at the counter' },
      { id: '02', label: 'Stock levels update instantly' },
      { id: '03', label: 'Low-stock items get flagged to reorder' },
      { id: '04', label: 'The customer record is updated' },
      { id: '05', label: 'Your dashboard reflects it in real time' },
    ],
  },

  // Rendered as "Custom vs. off-the-shelf" (Compare, id="compare").
  compare: {
    eyebrow: 'Custom vs. off-the-shelf',
    title: 'Why not just buy Odoo, SAP, or another spreadsheet?',
    intro:
      'Those tools can work — but they come with trade-offs a small local business feels every day. Here\u2019s the difference.',
    columns: [
      {
        kind: 'them',
        heading: 'Off-the-shelf & spreadsheets',
        points: [
          'You reshape your business to fit the software',
          'Per-seat subscriptions you rent forever',
          'Dozens of features you\u2019ll never use',
          'Generic reports that miss what you care about',
          'Your data lives inside someone else\u2019s platform',
        ],
      },
      {
        kind: 'us',
        heading: 'An Insurgo system',
        points: [
          'Built around how you already work',
          'You own it — no monthly per-seat rent',
          'Only the parts your business actually needs',
          'Dashboards tuned to the numbers you care about',
          'Your data stays yours, ready to automate',
        ],
      },
    ],
  },

  // Rendered as "Why custom" (BuilderMindset).
  builder: {
    eyebrow: 'Why custom',
    title: 'Software that fits your business, not the other way around.',
    paragraphs: [
      'Off-the-shelf platforms make you bend your business to fit their software, pay per-seat rent forever, and wade through features you\u2019ll never touch.',
      'Insurgo builds from first principles: a system shaped around how you actually operate, that you own outright. Fewer moving parts, no rented dependencies, and room to automate exactly what matters.',
    ],
    stack: ['Inventory & stock', 'Sales & POS', 'Customers', 'Purchasing & cash'],
    stackResult: 'One system you own',
  },

  // Rendered as "Founding clients" (FoundingClients band).
  founding: {
    eyebrow: 'Founding clients',
    title: 'Be one of our first local businesses.',
    paragraphs: [
      'Insurgo is a new studio, and we\u2019re taking on a small number of founding clients at a reduced rate — working closely with each one to build the system, prove it, and turn it into a case study together.',
      'Start with a free systems audit. You\u2019ll walk away with a clear map of how your business runs and where a system would pay off — whether or not you decide to work with us.',
    ],
    points: [
      'Reduced founding-client pricing',
      'Direct access to the builder',
      'A systems map you keep either way',
    ],
    cta: { label: 'Book a free systems audit', href: '#contact' },
  },

  chat: {
    eyebrow: 'Try it',
    title: 'Describe your business. See the system.',
    intro:
      'Tell the assistant what you run and where it hurts. It\u2019ll sketch the kind of system we\u2019d build — how it would track your operation, and what we\u2019d automate once it\u2019s proven.',
    placeholder: 'e.g. I run a hardware store and keep losing track of stock…',
    prompts: [
      'I run a retail shop and can\u2019t track inventory',
      'How would you systemize a busy cafe?',
      'What could you automate for a repair business?',
    ],
    sampleResponse:
      'A system for that might look like:\n\nPoint of sale → live inventory → low-stock reorder alerts → supplier orders → customer history → owner dashboard\n\nWe\u2019d build and validate that first, then automate the reordering and daily reporting so it runs on its own.',
  },

  // Rendered as an FAQ (FAQ component, id="faq").
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions local owners ask us',
    items: [
      {
        q: 'Why build custom instead of buying Odoo, SAP, or using spreadsheets?',
        a: 'Off-the-shelf platforms force you to work their way and charge per-seat rent forever; spreadsheets fall apart as you grow. A custom system is shaped around how you already operate, includes only what you need, and belongs to you.',
      },
      {
        q: 'Do I own the system?',
        a: 'Yes. The system we build is yours — your data, your workflows, no per-seat subscription holding it hostage.',
      },
      {
        q: 'Isn\u2019t custom software expensive and risky?',
        a: 'It doesn\u2019t have to be. We start with the single most valuable piece — usually whatever is most broken — deliver it, prove it works, then expand. You see value early instead of betting everything on one big launch.',
      },
      {
        q: 'How long does it take?',
        a: 'The first working piece is intentionally small and fast. From there the system grows in increments, and we validate each part against your real data before moving on.',
      },
      {
        q: 'When do we get to automation?',
        a: 'Only after the system is trusted. Automation on top of a shaky foundation just breaks faster — so we track and optimize first, then automate the repetitive work.',
      },
      {
        q: 'What does it cost?',
        a: 'It depends on scope, and the free audit is how we work that out together. Founding clients get reduced pricing while we build case studies.',
      },
    ],
  },

  cta: {
    eyebrow: 'Next step',
    headline: 'See your whole business clearly — then automate it.',
    subtext:
      'Book a free systems audit and we\u2019ll map how your business runs today and where a custom system would pay off. No cost, no obligation.',
    primary: { label: 'Book a free systems audit', href: 'mailto:hello@insurgo.systems' },
    secondary: { label: 'See how it works', href: '#approach' },
  },

  footer: {
    tagline:
      'Custom systems for local businesses — built around how you work, owned by you, automated once proven.',
    columns: [
      {
        heading: 'Explore',
        links: [
          { label: 'The problem', href: '#problem' },
          { label: 'How it works', href: '#approach' },
          { label: 'Custom vs. off-the-shelf', href: '#compare' },
          { label: 'FAQ', href: '#faq' },
        ],
      },
      {
        heading: 'Company',
        links: [
          { label: 'Book an audit', href: '#contact' },
          { label: 'Email', href: 'mailto:hello@insurgo.systems' },
        ],
      },
    ],
    copyright: '© Insurgo. All rights reserved.',
  },
};
