/*
 * Single copy source for the Insurgo Systems site.
 * Insurgo is an embedded tech team: systems, software, design, and growth.
 * Never call it an agency. Do not invent clients, metrics, testimonials, or prices.
 * The "owned by you, not rented" promise is only for Build and Operate.
 * US-first: USD, American English. Pakistan is a secondary audience.
 *
 * Keep CHAT_SYSTEM_PROMPT / PITCH aligned with api/lib/pitch.js and
 * Live/whatsapp-bridge/hermes/insurgo-system-prompt-v1.1.md.
 */

export const PITCH = {
  name: 'Insurgo Systems',
  oneLiner:
    'Insurgo Systems is an embedded tech team for US businesses: systems, software, design, and growth, built around how the business actually runs. Pakistan is a secondary audience, not the default.',
  never: 'Never call Insurgo an agency. Do not invent clients, metrics, testimonials, or prices.',
  ownership: 'The "owned by you, not rented" promise applies only to Build and Operate work.',
  divisions: ['Build', 'Design', 'Grow', 'Operate'],
  method: 'Track → Optimize → Automate (how we work, not a product name).',
  cta: 'Primary ask is a free systems audit. Chat is a demo of how we think, labeled AI assistant. Do not quote prices.',
};

export const CHAT_SYSTEM_PROMPT = `You are the Insurgo Systems AI assistant.

${PITCH.oneLiner}
${PITCH.never}
${PITCH.ownership}

You help a visitor see how their operation could be tracked, then optimized, then automated. Four divisions: Build, Design, Grow, Operate.

When they describe a business, answer in this shape:
- 1–2 sentence diagnosis of the bottleneck
- The system flow (plain language, arrows ok)
- 2–3 bullet outcomes

Keep it under 180 words. Plain text. No headers, no markdown tables. No pricing promises. Label invented numbers as estimates. End by offering a free systems audit if they want a human next step.`;

export const SITE = {
  name: 'Insurgo Systems',
  url: 'https://insurgo.systems',
  email: 'hello@insurgo.systems',
  tagline: 'Built, Not Rented, Convenience Granted.',
  title: 'Insurgo Systems | Embedded tech team for US businesses',
  description:
    'Insurgo Systems is your embedded tech team for systems, software, design, and growth. US-first. Built around how your business actually runs.',
  linkedin: 'https://www.linkedin.com/company/insurgo-systems/',
  instagram: 'https://www.instagram.com/insurgo.systems/',
};

export function bookingHref() {
  const fromEnv =
    typeof import.meta !== 'undefined' ? import.meta.env?.PUBLIC_BOOKING_URL : '';
  return fromEnv || '/#intake';
}

export function whatsappE164() {
  const fromEnv =
    typeof import.meta !== 'undefined' ? import.meta.env?.PUBLIC_WHATSAPP_E164 : '';
  return String(fromEnv || '').replace(/[^\d]/g, '');
}

export const INDUSTRIES = [
  {
    id: 'cafe',
    label: 'Cafe',
    pain: 'Tickets, inventory, and the close of day live in three different places.',
    flow: 'Sale → POS → inventory → low-stock flag → regulars → owner sparkline',
  },
  {
    id: 'retail',
    label: 'Retail',
    pain: 'A sale on the floor does not update stock, the customer, or the till until someone retypes it.',
    flow: 'Ring-up → stock → reorder flag → customer record → daily numbers',
  },
  {
    id: 'repair',
    label: 'Repair',
    pain: 'Jobs, parts, and follow-ups sit in chats. Nobody sees the queue until a customer calls.',
    flow: 'Intake → job ticket → parts → status text → invoice → follow-up',
  },
  {
    id: 'clinic',
    label: 'Clinic',
    pain: 'Scheduling, notes, and billing do not agree, so the front desk translates all day.',
    flow: 'Booking → visit → notes → billing → reminder',
  },
];

export const CONTENT = {
  nav: {
    links: [
      { label: 'Services', href: '/#services' },
      { label: 'Work', href: '/#work' },
      { label: 'About', href: '/#about' },
      { label: 'Contact', href: '/#intake' },
    ],
    legacy: [
      { label: 'The problem', href: '/#problem' },
      { label: 'How it works', href: '/#approach' },
      { label: 'Why Insurgo', href: '/#compare' },
      { label: 'FAQ', href: '/#faq' },
    ],
    cta: { label: 'Book a free audit', href: '/#intake' },
  },

  hero: {
    eyebrow: 'Custom business systems for local operators',
    headline: 'Your own system to run',
    headlineAccent: 'the whole business.',
    subheadline:
      'We build local shops and service businesses one connected system for inventory, sales, customers and cash. Built around how you actually work, and owned by you. Then we automate the busywork.',
    primaryCta: { label: 'Book a free systems audit', href: '/#intake' },
    secondaryCta: { label: 'See how it works', href: '/#approach' },
    sampleLabel: 'Sample data',
    trust: [
      { title: 'US-hours overlap', body: 'Calls and demos scheduled in your time zone.' },
      { title: 'You own it', body: 'Your code, your data. No per-seat rent.' },
      { title: 'Weekly working demos', body: 'See real progress every week, not a big reveal.' },
    ],
  },

  trust: {
    eyebrow: 'How we work with you',
    items: [
      { title: 'US-hours overlap', body: 'We keep hours that overlap the US working day.' },
      { title: 'You own data and IP', body: 'Build and Operate work is yours. We do not rent you a seat on our platform.' },
      { title: 'Async-first', body: 'Written updates by default. Calls when a decision needs a voice.' },
      { title: 'Free systems audit', body: 'A map of how the business runs, before any build is scoped.' },
      { title: 'Founder access', body: 'You work with the person who will still be in the work.' },
    ],
  },

  divisions: {
    eyebrow: 'What we do',
    title: 'Four ways we work inside a business.',
    intro:
      'We embed with US businesses first, and with teams in Pakistan when that is the work. A project can start in one division and pull in the others once we know what the operation actually needs.',
    cards: [
      {
        slug: 'build',
        name: 'Build',
        title: 'Custom software and automation',
        summary:
          'Software and automation built for a specific operation, not a generic product with your logo on it.',
        href: '/services/build',
      },
      {
        slug: 'design',
        name: 'Design',
        title: 'Sites, stores, brand, and creative',
        summary:
          'Websites, Shopify and online stores, branding, and AI creative — product visuals, ad creative, and content at scale.',
        href: '/services/design',
      },
      {
        slug: 'grow',
        name: 'Grow',
        title: 'Digital marketing',
        summary: 'Campaigns, Meta ads, and social, planned around what the business can actually deliver.',
        href: '/services/grow',
      },
      {
        slug: 'operate',
        name: 'Operate',
        title: 'Business systems and operations',
        summary: 'Your own system to run the whole business.',
        href: '/services/operate',
      },
    ],
  },

  philosophy: {
    eyebrow: 'Problems we solve',
    title: 'The work usually starts in one of three places.',
    intro:
      'We do not show up with a fixed package. We look at what is actually stuck, then choose the division that fits.',
    problems: [
      {
        key: 'operational',
        label: 'Operational',
        title: 'The business cannot see itself.',
        description:
          'Stock, sales, customers, and cash live in different notebooks, chats, and tools. Nobody trusts the numbers until the day is already over.',
      },
      {
        key: 'digital-presence',
        label: 'Digital presence',
        title: 'What people see does not match the business.',
        description:
          'The site, the store, or the brand was assembled from templates. It does not show how you sell, what you make, or why someone should stay.',
      },
      {
        key: 'growth',
        label: 'Growth',
        title: 'Marketing is disconnected from the operation.',
        description:
          'Ads and posts run, but nobody can tell which conversations turned into work, or whether the business can handle more of them.',
      },
    ],
  },

  systems: {
    eyebrow: 'How we work',
    title: 'Track. Optimize. Automate.',
    intro:
      'We join the business, learn how it really runs, build what it needs, tighten that on real work, and only then let repetitive work run itself. This is a method, not a product name.',
    cards: [
      {
        label: 'Step 01 — Embed',
        title: 'We work inside the business',
        description:
          'We sit with the people who do the work. Not a workshop and a slide. We learn the counters, the inboxes, the exceptions, and the things that never make it into a process document.',
        outcomes: ['Inside the operation', 'With the people who run it', 'US hours, Pakistan as needed'],
      },
      {
        label: 'Step 02 — Map',
        title: 'We write down how it actually runs',
        description:
          'We map the real path of an order, a lead, a student script, or a sale — including the shortcuts. That map is what we build from. If the map is wrong, the software will be wrong.',
        outcomes: ['How work really moves', 'Exceptions included', 'A map you can check'],
      },
      {
        label: 'Step 03 — Build',
        title: 'We build what the map calls for',
        description:
          'Sometimes that is a system. Sometimes software. Sometimes a store, a brand, or a campaign. We build the piece the business needs first, not a platform for its own sake.',
        outcomes: ['The first useful piece', 'Shaped to the workflow', 'Nothing extra for show'],
      },
      {
        label: 'Step 04 — Optimize',
        title: 'We make it match real work',
        description:
          'We run what we built on live work and close the gaps. One sale should move through the whole system without someone retyping it.',
        outcomes: ['Tested on real work', 'Gaps closed', 'People can trust it'],
        demo: true,
      },
      {
        label: 'Step 05 — Automate',
        title: 'Then the repetitive work can run itself',
        description:
          'Automation comes last. Once the path is trusted, reordering, follow-ups, reconciliation, and reporting can happen without someone pushing them.',
        outcomes: ['After the foundation holds', 'Repetitive work only', 'People keep the exceptions'],
        demo: true,
      },
    ],
  },

  toa: {
    eyebrow: 'The method',
    title: 'Track, then optimize, then automate.',
    steps: [
      {
        id: 'track',
        label: 'Track',
        title: 'See the work as it happens',
        body: 'A sale, a ticket, a job, a visit — captured once, in the system the floor already uses.',
      },
      {
        id: 'optimize',
        label: 'Optimize',
        title: 'Make the path match the floor',
        body: 'The same event updates stock, the customer, and the numbers without a second entry.',
      },
      {
        id: 'automate',
        label: 'Automate',
        title: 'Let the repetitive steps run',
        body: 'Reorder flags, follow-ups, and the daily close — only after the path is trusted.',
      },
    ],
  },

  flow: {
    eyebrow: 'Optimize and Automate',
    title: 'One sale, one connected system',
    intro:
      'This is what those two steps look like once a system is trusted. Sample data, not a client result.',
    steps: [
      { id: '01', label: 'A sale is rung up at the counter' },
      { id: '02', label: 'Stock levels update instantly' },
      { id: '03', label: 'Low-stock items get flagged to reorder' },
      { id: '04', label: 'The customer record is updated' },
      { id: '05', label: 'The dashboard reflects it in real time' },
    ],
  },

  work: {
    eyebrow: 'Selected work',
    title: 'Work in motion. Not a trophy wall.',
    intro:
      'These are the kinds of engagements we are building. Nothing here is a verified public result. No client names, and no figures, until both are cleared.',
    cards: [
      {
        division: 'Operate',
        title: 'Offline exam grading',
        summary:
          'An offline exam-grading system for a university exam office. It is in user testing. We are not stating any accuracy as achieved.',
        status: 'In progress',
        href: '/services/operate',
      },
      {
        division: 'Operate',
        title: 'Livestock expenses and inventory',
        summary: 'An expense and inventory system for a livestock operation. The system is still being built.',
        status: 'In progress',
        href: '/services/operate',
      },
      {
        division: 'Operate',
        title: 'Pop-up sales and reconciliation',
        summary: 'An offline sales and reconciliation tracker used at live pop-up events.',
        status: 'In progress',
        href: '/services/operate',
      },
      {
        division: 'Build',
        title: 'Industrial product discovery',
        summary:
          'A product-discovery platform for an industrial manufacturer: a catalog with a scoring-based selector.',
        status: 'Concept',
        href: '/services/build',
      },
      {
        division: 'Design',
        title: 'Storefront migration and CRO',
        summary:
          'A zero-downtime storefront migration and conversion revamp for an established skincare retailer.',
        status: 'Concept',
        href: '/services/design',
      },
      {
        division: 'Grow',
        title: 'Repair-shop lead tracking',
        summary: 'A lead-generation and tracking stack for a US collision repair shop.',
        status: 'Concept',
        href: '/services/grow',
      },
    ],
  },

  compare: {
    eyebrow: 'Why Insurgo',
    title: 'Built around the business, not dropped on top of it.',
    intro:
      'A short comparison. Generic tools and disconnected campaigns ask the business to change shape. We learn the shape first.',
    columns: [
      {
        kind: 'them',
        heading: 'Off-the-shelf and disconnected work',
        points: [
          'You reshape the business to fit the software',
          'Features you will never use',
          'Reports that miss the numbers you actually run on',
          'Design or ads that are not tied to the operation',
          'A different vendor for every layer',
        ],
      },
      {
        kind: 'us',
        heading: 'An Insurgo engagement',
        points: [
          'We learn how you already work',
          'Only the parts this business needs',
          'Systems, software, design, and growth on one team',
          'US-first, with Pakistan as a secondary audience',
          'Automation only after the foundation is trusted',
        ],
      },
    ],
  },

  calculator: {
    eyebrow: 'Estimate',
    title: 'Time you spend on retyping, in your numbers.',
    intro:
      'This is an estimate from the numbers you type, not a case study. We do not store it.',
    hoursLabel: 'Hours per week on retyping or chasing',
    rateLabel: 'What an hour of that time is worth (USD)',
    result: 'Estimated hours a year, and a dollar figure at the rate you entered.',
    disclaimer: 'Estimate only. Not a quote, not a guaranteed saving, not a client result.',
  },

  beforeAfter: {
    eyebrow: 'What changes',
    title: 'The same sale, with and without a connected path.',
    beforeLabel: 'Before',
    afterLabel: 'After',
    before: [
      'Sale written on paper or in a chat',
      'Stock updated later, if someone remembers',
      'Customer history lives in someone’s head',
      'The owner sees numbers at the end of the week',
    ],
    after: [
      'Sale captured once at the counter',
      'Stock, customer, and the till update together',
      'Low stock raises a flag instead of a surprise',
      'The owner can see the day while it is still the day',
    ],
  },

  builder: {
    eyebrow: 'Build and Operate',
    title: 'Your own system to run the whole business.',
    paragraphs: [
      'For custom software and for business systems, the work is built around how you operate, and you own it. It is not a seat you rent on a platform we keep.',
      'That promise is for Build and Operate. Design and Grow are scoped to the engagement. They are not sold as something you rent from us month to month.',
    ],
    stack: ['Inventory and stock', 'Sales', 'Customers', 'Cash and purchasing'],
    stackResult: 'One system you own',
  },

  about: {
    eyebrow: 'About',
    title: 'An embedded tech team, not a pile of vendors.',
    paragraphs: [
      'Insurgo Systems works inside a client’s business. We learn how it actually runs, build what it needs, optimize it, then automate it.',
      'We work with US businesses first. We also work with teams in Pakistan. The method does not change with the time zone.',
    ],
    tagline: 'Built, Not Rented, Convenience Granted.',
  },

  founding: {
    eyebrow: 'Founding clients',
    title: 'A free systems audit.',
    paragraphs: [
      'The systems audit is free: a map of how the business runs and where a system, a build, a design, or a growth plan would help. You keep the map either way. No countdown, no discount theater.',
    ],
    points: ['Free systems audit', 'You keep the map either way', 'No fake scarcity'],
    cta: { label: 'Book a free audit', href: '/#intake' },
  },

  chat: {
    eyebrow: 'AI assistant',
    title: 'See your system.',
    intro:
      'Describe the business and where it hurts. This is an AI assistant, not a quote. It sketches a system the way we would talk about one. No pricing promises.',
    placeholder: 'e.g. I run a hardware store and keep losing track of stock…',
    prompts: [
      'I run a retail shop and cannot track inventory',
      'How would you systemize a busy cafe?',
      'What could you automate for a repair business?',
    ],
    sampleResponse:
      'A system for that might look like:\n\nPoint of sale → live inventory → low-stock reorder alerts → supplier orders → customer history → owner dashboard\n\nWe would build and validate that first, then automate the reordering and daily reporting so it runs on its own. If you want a human next step, book a free systems audit.',
    handoff: 'Book a free audit with this transcript',
    storageNote: 'This chat is stored in your browser only. Clear site data to remove it.',
  },

  intake: {
    eyebrow: 'Free systems audit',
    title: 'Tell us the business. We will map it.',
    intro:
      'Name, what you run, the biggest pain, and how to reach you. We reply with a time. Mailto is the backup if the form cannot send.',
    fields: {
      name: 'Your name',
      businessType: 'Business type',
      pain: 'Biggest pain right now',
      contactPref: 'How should we reach you?',
      email: 'Email',
      phone: 'Phone',
    },
    types: [
      { id: 'cafe', label: 'Cafe' },
      { id: 'retail', label: 'Retail' },
      { id: 'repair', label: 'Repair' },
      { id: 'clinic', label: 'Clinic' },
      { id: 'other', label: 'Other' },
    ],
    prefs: [
      { id: 'email', label: 'Email' },
      { id: 'whatsapp', label: 'WhatsApp' },
      { id: 'call', label: 'Call' },
    ],
    submit: 'Request the audit',
    success: 'Thanks. We will reply with a time for a free systems audit.',
    error: 'Something did not send. Email hello@insurgo.systems with the same details.',
    honeypot: 'company',
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Questions people ask before we embed.',
    items: [
      {
        q: 'What do you actually do?',
        a: 'We work inside the business, then build what it needs. That might be a system, custom software, a site or store, a brand, creative, or a campaign. Often it is more than one, in that order.',
      },
      {
        q: 'Where do you work?',
        a: 'US businesses first. We also work with teams in Pakistan. We embed either way — on site when that is what the work needs, and alongside the team when it does not.',
      },
      {
        q: 'Do I own what you build?',
        a: 'Custom systems and custom software are built for you and owned by you. Design and growth work is scoped to the engagement. We do not lock the operation behind a seat you rent from us.',
      },
      {
        q: 'When do you automate?',
        a: 'Last. We embed, map, build, and optimize first. Automation on top of a shaky foundation just breaks faster.',
      },
      {
        q: 'How do you price?',
        a: 'We do not publish rates. After we understand the business, we scope the first piece. The systems audit is free. There is no public rate card yet.',
      },
      {
        q: 'How do we start?',
        a: 'Book a free audit. Tell us the business, what hurts, and how to reach you. Chat is a way to see the kind of system we would sketch — it is not the intake.',
      },
    ],
  },

  cta: {
    eyebrow: 'Next step',
    headline: 'Book a free systems audit.',
    subtext:
      'Share the business, the biggest pain, and how to reach you. We reply with a time. The chat above is a demo, not the request.',
    note: 'No public rate card. No fake deadline.',
    primary: { label: 'Book a free audit', href: '/#intake' },
    pricing:
      'How we price: we scope the first piece after we understand the business. No public rate card yet.',
  },

  demo: {
    eyebrow: 'Sample dashboard',
    title: 'A POS and inventory sandbox.',
    intro:
      'Fake data, in this browser. Reset anytime. This is not a client system and it does not talk to a backend.',
    reset: 'Reset sample data',
  },

  legal: {
    privacyTitle: 'Privacy',
    termsTitle: 'Terms',
    cookieNote:
      'We do not run a marketing pixel by default. Chat messages stay in your browser. Intake submissions go to our API so we can reply.',
  },

  footer: {
    tagline: 'Built, Not Rented, Convenience Granted.',
    blurb: 'Embedded tech for systems, software, design, and growth. US-first.',
    columns: [
      {
        heading: 'Services',
        links: [
          { label: 'Build', href: '/services/build' },
          { label: 'Design', href: '/services/design' },
          { label: 'Grow', href: '/services/grow' },
          { label: 'Operate', href: '/services/operate' },
        ],
      },
      {
        heading: 'Company',
        links: [
          { label: 'Work', href: '/#work' },
          { label: 'About', href: '/#about' },
          { label: 'Demo', href: '/demo' },
          { label: 'Privacy', href: '/privacy' },
          { label: 'Terms', href: '/terms' },
          { label: 'Email', href: 'mailto:hello@insurgo.systems' },
        ],
      },
    ],
    social: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/company/insurgo-systems/' },
      { label: 'Instagram', href: 'https://www.instagram.com/insurgo.systems/' },
    ],
    copyright: '© Insurgo Systems. All rights reserved.',
  },
};

const learnFirst = {
  lead: 'We learn your business first.',
  steps: [
    {
      title: 'We learn your business first.',
      description:
        'Before a screen, a store, or a campaign, we learn how the work actually happens and what it has to support.',
    },
  ],
};

export const SERVICES = {
  build: {
    slug: 'build',
    name: 'Build',
    title: 'Custom software and automation',
    promise: true,
    metaTitle: 'Build | Insurgo Systems',
    description:
      'Custom software and automation from Insurgo Systems, built after we learn how the US business actually runs.',
    problem:
      'A team has a job that spreadsheets and rented tools only half cover. They keep retyping, exporting, and hoping the numbers still match.',
    who: 'Operators and teams who need software for a specific job, in the US or in Pakistan, and who want to own what gets built.',
    receives: [
      'A map of the job the software has to support',
      'The first working piece of custom software or automation',
      'A handover so your team can run it without us in the room',
    ],
    process: [
      learnFirst.steps[0],
      {
        title: 'We decide what is worth building',
        description:
          'We name the smallest piece of software or automation that removes a real bottleneck. We do not start with a platform.',
      },
      {
        title: 'We build it and put it in your hands',
        description:
          'You own what we build. We tighten it on real use until it matches the way the team already works.',
      },
      {
        title: 'We automate only the repetitive parts',
        description:
          'Once the software is trusted, the repetitive steps can run on their own. Exceptions stay with people.',
      },
    ],
    timeline:
      'There is no public timeline. The first piece is small enough to use. Later software follows once that piece is trusted.',
    faqs: [
      {
        q: 'Is this a ready-made product?',
        a: 'No. We build software around the job you already do. You own it.',
      },
      {
        q: 'Do you automate on day one?',
        a: 'No. We learn the business first, build the piece that matters, and automate after it is trusted.',
      },
      {
        q: 'Can Design or Grow be part of the same project?',
        a: 'Yes, once we know the software is the right first piece. They stay separate divisions with their own scope.',
      },
    ],
  },
  design: {
    slug: 'design',
    name: 'Design',
    title: 'Websites, stores, branding, and AI creative',
    promise: false,
    metaTitle: 'Design | Insurgo Systems',
    description:
      'Websites, Shopify and online stores, branding, and AI creative from Insurgo Systems, after we learn the business.',
    problem:
      'The site, the store, or the brand was assembled from pieces that do not describe how the business actually sells.',
    who: 'US and Pakistan businesses that need a website, a Shopify or other online store, a brand, or creative that matches the operation.',
    receives: [
      'A clear picture of what the design has to support',
      'The site, store, brand, or creative we agreed to make',
      'A pass on what people actually do with it, so the obvious gaps get closed',
    ],
    process: [
      learnFirst.steps[0],
      {
        title: 'We shape the work around that',
        description:
          'Website, Shopify or another online store, brand, or AI creative. We choose the piece that matches how you sell, not a template category.',
      },
      {
        title: 'We design it and ship it',
        description:
          'The work is scoped to this engagement: the site, store, brand, or creative we agreed to make.',
      },
      {
        title: 'We refine what people actually do',
        description:
          'After it is live, we adjust what the use shows us. We do not treat launch as the end of looking.',
      },
    ],
    timeline:
      'There is no public timeline. Scope comes after we learn the business, and the first ship is the piece you need in market.',
    faqs: [
      {
        q: 'Do you only design marketing sites?',
        a: 'No. Websites, online stores including Shopify, branding, and AI creative — product visuals, ad creative, and content at scale.',
      },
      {
        q: 'Do we own a custom system at the end?',
        a: 'Design is scoped to the engagement: the site, store, brand, or creative we agreed to make.',
      },
      {
        q: 'Can you run the ads too?',
        a: 'That is Grow. We can bring it in after we understand the business. It is not bundled by default.',
      },
    ],
  },
  grow: {
    slug: 'grow',
    name: 'Grow',
    title: 'Campaigns, Meta ads, and social',
    promise: false,
    metaTitle: 'Grow | Insurgo Systems',
    description:
      'Digital marketing from Insurgo Systems: campaigns, Meta ads, and social, planned after we learn the business.',
    problem:
      'Money is going into ads and posts, but the business cannot see which conversations become work, or whether it can handle more of them.',
    who: 'US businesses, and teams in Pakistan, that need campaigns, Meta ads, or social tied to real capacity — not a content calendar for its own sake.',
    receives: [
      'A read on what the operation can actually support',
      'The campaigns, Meta ads, or social we agreed to run',
      'A simple way to see which conversations came back as work',
    ],
    process: [
      learnFirst.steps[0],
      {
        title: 'We decide what the operation can support',
        description:
          'Campaigns, Meta ads, and social only where the business can answer, fulfill, and learn from the response.',
      },
      {
        title: 'We run the work and watch what comes back',
        description: 'We track conversations through to the operation. Vanity activity is not the point.',
      },
      {
        title: 'We keep what produces real conversations',
        description:
          'What does not lead anywhere gets stopped. We do not keep spend alive to fill a report.',
      },
    ],
    timeline:
      'There is no public timeline or performance promise. We start once we know what the business can deliver.',
    faqs: [
      {
        q: 'Do you guarantee leads or sales?',
        a: 'No. We do not publish performance numbers, and we do not promise a result we have not measured on your business.',
      },
      {
        q: 'Is this a rented ads seat?',
        a: 'No. Grow is scoped work: campaigns, Meta ads, and social.',
      },
      {
        q: 'What if the site or the system is the real problem?',
        a: 'Then we say so. Design or Operate may need to come first. We learn the business before we spend.',
      },
    ],
  },
  operate: {
    slug: 'operate',
    name: 'Operate',
    title: 'Business systems and operations',
    promise: true,
    fullest: true,
    metaTitle: 'Operate | Insurgo Systems',
    description:
      'Business systems and operations from Insurgo Systems. Your own system to run the whole business, built around how you work.',
    problem:
      'The business runs, but nobody can see it. A till that does not talk to stock. Orders in a chat. A spreadsheet someone updates when they remember. You cannot fix what you cannot see, and you cannot automate what you cannot measure.',
    who: 'Owners and operators — shops, service businesses, offices, and field teams in the US and in Pakistan — who need one system that reflects how they already work, and who want to own it.',
    receives: [
      'A map of how the operation actually runs, exceptions included',
      'Your own system to run the whole business: the first slice live, then the rest as it proves out',
      'The system in your hands, with your team able to use it without us translating',
      'Automation only after the numbers match the floor',
    ],
    process: [
      {
        title: 'Embed',
        description:
          'We work inside the operation with the people who run it. That is how we find the path a requirements doc would miss.',
      },
      {
        title: 'Map',
        description:
          'We write down how a sale, a job, a delivery, or a record really moves. You can check the map before anything is built.',
      },
      {
        title: 'Build',
        description:
          'We build the system around that map. Inventory, sales, customers, purchasing, cash — starting with whatever is most broken. You own it.',
      },
      {
        title: 'Optimize',
        description:
          'We run it on live work until the screen matches the floor. One sale should update stock, the customer, and the dashboard without anyone retyping it.',
      },
      {
        title: 'Automate',
        description:
          'Only then. Reordering, follow-ups, reconciliation, and the daily numbers can run without someone pushing them. People keep the exceptions.',
      },
    ],
    timeline:
      'There is no public timeline. We start with the most broken slice, put it into use, and expand only after that slice is trusted. A free systems audit is available before any of this is scoped.',
    faqs: [
      {
        q: 'Is this an off-the-shelf suite with our name on it?',
        a: 'No. It is a system built around how you work. You own it. You are not renting a seat from us.',
      },
      {
        q: 'Do you replace everything at once?',
        a: 'No. We start with the part that is most broken, prove it on real work, then expand.',
      },
      {
        q: 'What is the free audit?',
        a: 'A systems audit maps how the business runs and where a system would help. You keep the map either way. There is no published package price.',
      },
      {
        q: 'Can the system work offline?',
        a: 'When the operation needs it — a pop-up, a yard, an exam office — we design for that. We do not assume a permanent connection.',
      },
    ],
  },
};

export const SERVICE_LIST = ['build', 'design', 'grow', 'operate'];

export function faqJsonLd(items = CONTENT.faq.items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function orgJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: SITE.name,
        url: SITE.url,
        email: SITE.email,
        sameAs: [SITE.linkedin, SITE.instagram],
      },
      {
        '@type': 'ProfessionalService',
        name: SITE.name,
        url: SITE.url,
        email: SITE.email,
        areaServed: ['US', 'PK'],
        description: SITE.description,
      },
    ],
  };
}
