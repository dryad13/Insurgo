/*
 * Single copy source for the Insurgo Systems site.
 * Insurgo is your own tech team, without hiring one: we learn how a business runs,
 * find the work that is slow or done by hand, and build the fix.
 * Never call it an agency. Do not invent clients, metrics, testimonials, or prices.
 * The "owned by you, not rented" promise is only for Build and Operate.
 * US-first: USD, American English. Pakistan is a secondary audience.
 * Plain words for visitors: no "forward-deployed", "FDE", "embed", or "deployment".
 *
 * Keep CHAT_SYSTEM_PROMPT / PITCH aligned with api/lib/pitch.js and
 * Live/whatsapp-bridge/hermes/insurgo-system-prompt-v1.1.md.
 */

export const PITCH = {
  name: 'Insurgo Systems',
  oneLiner:
    'Insurgo Systems is your own tech team, without hiring one. We learn how a business runs, find the work that is slow or done by hand, and build the fix: software, automation, AI assistants, connected apps, websites, stores, and ads. US businesses first; Pakistan is a secondary audience, not the default.',
  never: 'Never call Insurgo an agency. Do not invent clients, metrics, testimonials, or prices.',
  ownership: 'The "owned by you, not rented" promise applies only to Build and Operate work.',
  plainWords:
    'Speak in plain words. Do not say "forward-deployed", "FDE", "embed", or "deployment" to visitors.',
  divisions: ['Build', 'Design', 'Grow', 'Operate'],
  method: 'We learn how you work → we build the fix → we stay to keep it running.',
  cta: 'Primary ask is a free 45-minute call, followed by a written plan. Chat is a demo of how we think, labeled AI assistant. Do not quote prices.',
};

export const CHAT_SYSTEM_PROMPT = `You are the Insurgo Systems AI assistant.

${PITCH.oneLiner}
${PITCH.never}
${PITCH.ownership}
${PITCH.plainWords}

You help a visitor see what Insurgo would build for them. Visitors are usually business owners with no tech person on the team, or startups whose developers are stretched.

When they describe a problem, answer in this shape:
- 1–2 sentence read of what is slowing them down
- What we would build first (plain language, arrows ok)
- 2–3 bullet outcomes

Keep it under 180 words. Plain text. No headers, no markdown tables. No jargon. No pricing promises. Label invented numbers as estimates. End by offering a free call and a written plan if they want a human next step.`;

export const SITE = {
  name: 'Insurgo Systems',
  url: 'https://insurgo.systems',
  email: 'hello@insurgo.systems',
  tagline: 'Built, Not Rented, Convenience Granted.',
  title: 'Insurgo Systems | Your own tech team, without hiring one',
  description:
    'Insurgo Systems learns how your business runs, finds the work that is slow or done by hand, and builds the fix: software, automation, AI, websites, and ads. US-first.',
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

/* Example problems, shown on the "no tech person" page. Sample flows, not client results. */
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

/*
 * Packages. Prices are left null on purpose: the repo rule is never to invent prices.
 * TODO(owner): set `price` on first-build and monthly-team (e.g. 'From $X') before launch,
 * and confirm the timelines and guarantees below.
 */
export const PACKAGES = [
  {
    id: 'free-plan',
    name: 'Free Plan',
    for: 'Everyone',
    summary:
      'A 45-minute call, then a written plan: what’s slowing you down and what we’d build first.',
    timeline: 'Plan within 3 working days',
    price: 'Free',
    priceNote: '',
    guarantee: 'The plan is yours either way, whether or not you work with us.',
    includes: [
      'A 45-minute call about how the business runs',
      'A written plan of what’s slow, manual, or breaking',
      'What we’d build first, and roughly how long it would take',
    ],
    cta: { label: 'Book a free call', href: '/#intake' },
  },
  {
    id: 'first-build',
    name: 'First Build',
    for: 'Businesses with no tech person',
    summary:
      'One problem fixed and in daily use: a tool, an automation, an AI assistant, or a website, built around the apps you already use.',
    timeline: 'About 6 weeks',
    price: null,
    priceNote: 'Fixed price, agreed before we start',
    guarantee: 'A working demo every Friday. Miss one and that week is free.',
    includes: [
      'One problem, fixed and in daily use',
      'Built around the apps your team already uses',
      'A working demo every Friday',
      'Handover notes, so your team can run it',
      'The software is yours to keep',
    ],
    cta: { label: 'Start with a free call', href: '/#intake' },
  },
  {
    id: 'monthly-team',
    name: 'Monthly Team',
    for: 'Startups, and clients after a First Build',
    summary:
      'An Insurgo engineer in your Slack and team meetings, working through your list every week.',
    timeline: 'Starts within a week. Monthly, stop anytime.',
    price: null,
    priceNote: 'Monthly fee, agreed before we start',
    guarantee: 'If the first month isn’t up to standard, it’s free.',
    includes: [
      'An engineer in your Slack and team meetings',
      'Internal tools, integrations, automations, and AI features',
      'A written update every week',
      'Stop anytime; the software we built stays yours',
    ],
    cta: { label: 'Start with a free call', href: '/#intake' },
  },
];

export const PATHS = {
  'no-tech-team': {
    slug: 'no-tech-team',
    label: 'No tech person on your team?',
    pain: 'Someone spends hours copying numbers between apps, chasing orders in chats, or fixing the same spreadsheet every week.',
    body: 'You run the business. We handle the tech, from working out what to build to keeping it running.',
    href: '/for/no-tech-team',
    cta: 'See how we help',
    metaTitle: 'For businesses with no tech person | Insurgo Systems',
    description:
      'No developer on the team? Insurgo Systems works out what is slowing your business down and builds the fix: software, automation, AI, websites, and ads.',
    title: 'You run the business. We handle the tech.',
    intro:
      'You don’t need a developer on staff, and you don’t need to know what to ask for. We work out what’s slowing you down, build the fix, and keep it running.',
    signs: [
      'Someone spends hours copying numbers between apps',
      'Orders, bookings, or questions arrive in chats and get lost',
      'The same spreadsheet breaks every week',
      'Your website doesn’t show how you actually sell',
    ],
    showExamples: true,
    showCalculator: true,
    recommended: ['free-plan', 'first-build'],
  },
  startups: {
    slug: 'startups',
    label: 'Developers stretched thin?',
    pain: 'Your developers are busy with the product, so the tools your own team keeps asking for never get built.',
    body: 'We add engineers who join your Slack and build what your team never gets to.',
    href: '/for/startups',
    cta: 'See how we help',
    metaTitle: 'For startups with stretched developers | Insurgo Systems',
    description:
      'Insurgo Systems adds engineers who join your Slack and team meetings and build what your team never gets to: internal tools, integrations, automations, and AI features.',
    title: 'Extra engineers who work like part of your team.',
    intro:
      'Your developers should be on the product. We join your Slack and team meetings and build what keeps getting pushed: internal tools, integrations, automations, and AI features.',
    signs: [
      'Internal tools your team asks for never make the roadmap',
      'Operations run on spreadsheets and copy-paste',
      'You want AI in a workflow, but nobody has time to wire it up',
      'Hiring another engineer would take months',
    ],
    showExamples: false,
    showCalculator: false,
    recommended: ['monthly-team', 'first-build'],
  },
};

export const PATH_LIST = ['no-tech-team', 'startups'];

export const CONTENT = {
  nav: {
    links: [
      { label: 'What we build', href: '/#services' },
      { label: 'Packages', href: '/packages' },
      { label: 'Work', href: '/#work' },
      { label: 'Contact', href: '/#intake' },
    ],
    legacy: [
      { label: 'Who we help', href: '/#paths' },
      { label: 'How we help', href: '/#approach' },
      { label: 'Your options', href: '/#compare' },
      { label: 'FAQ', href: '/#faq' },
    ],
    cta: { label: 'Book a free call', href: '/#intake' },
  },

  hero: {
    eyebrow: 'Software, automation, and AI for growing businesses',
    headline: 'Your own tech team,',
    headlineAccent: 'without hiring one.',
    subheadline:
      'We learn how your business runs, find the work that’s slow or done by hand, and build the fix. You see progress every Friday, and you own the software we build.',
    // TODO(owner): add one real, client-approved result here, e.g.
    // '[Client] used to [old way]. Now [new way], [result].' Leave empty until cleared.
    proofLine: '',
    primaryCta: { label: 'Book a free call', href: '/#intake' },
    secondaryCta: { label: 'See what we’ve built', href: '/#work' },
    sampleLabel: 'Example',
    trust: [
      { title: 'Works your hours', body: 'Calls in your time zone, and a written update every week.' },
      { title: 'You own the software', body: 'Your code and your data. No monthly seat to rent.' },
      { title: 'A demo every Friday', body: 'See it working each week, not a big reveal at the end.' },
    ],
  },

  paths: {
    eyebrow: 'Who we help',
    title: 'Two kinds of teams call us.',
  },

  trust: {
    eyebrow: 'How we work with you',
    items: [
      { title: 'Works your hours', body: 'We keep hours that overlap the US working day.' },
      { title: 'You own the software', body: 'Build and Operate work is yours. We do not rent you a seat on our platform.' },
      { title: 'Written updates', body: 'A written update every week. Calls when a decision needs a voice.' },
      { title: 'Free call first', body: 'A written plan of what to build, before any work is agreed.' },
      { title: 'Founder access', body: 'You work with the person who will still be in the work.' },
    ],
  },

  divisions: {
    eyebrow: 'What we build',
    title: 'Whatever fixes the problem.',
    intro:
      'One team builds all of it, so you never have to pass the work between vendors.',
    cards: [
      {
        slug: 'build',
        name: 'Build',
        title: 'Software and AI that do the busywork',
        summary:
          'Custom tools, automations, and AI assistants, connected to the apps you already use so nobody retypes anything.',
        href: '/services/build',
      },
      {
        slug: 'operate',
        name: 'Operate',
        title: 'One place to run the business',
        summary: 'Sales, stock, customers, and cash in one system, built around how your team already works.',
        href: '/services/operate',
      },
      {
        slug: 'design',
        name: 'Design',
        title: 'Websites and online stores',
        summary:
          'Sites, Shopify stores, branding, and creative that show how you actually sell.',
        href: '/services/design',
      },
      {
        slug: 'grow',
        name: 'Grow',
        title: 'Ads and social, tied to real work',
        summary: 'Campaigns, Meta ads, and social, planned around what the business can actually handle.',
        href: '/services/grow',
      },
    ],
  },

  philosophy: {
    eyebrow: 'Problems we solve',
    title: 'The work usually starts in one of three places.',
    intro: 'We look at what’s actually stuck, then build what fixes it.',
    problems: [
      {
        key: 'operational',
        label: 'Running the business',
        title: 'You can’t see the business clearly.',
        description:
          'Sales, stock, customers, and cash live in different notebooks, chats, and apps. Nobody trusts the numbers until the day is already over.',
      },
      {
        key: 'digital-presence',
        label: 'Website and store',
        title: 'Your website doesn’t match the business.',
        description:
          'The site or store was put together from templates. It doesn’t show how you sell, or why someone should buy from you.',
      },
      {
        key: 'growth',
        label: 'Marketing',
        title: 'You can’t tell which ads bring real work.',
        description:
          'Ads and posts run, but nobody can tell which messages turned into paying work, or whether the business can handle more.',
      },
    ],
  },

  systems: {
    eyebrow: 'How a project runs',
    title: 'Five steps, start to finish.',
    intro: 'The same order every time: we learn first, and automate last.',
    cards: [
      {
        label: 'Step 1 — Sit in',
        title: 'We work alongside your team',
        description:
          'We sit in on calls and screen shares with the people who do the work. We learn the inboxes, the shortcuts, and the exceptions that never get written down.',
        outcomes: ['Alongside your team', 'With the people who do the work', 'In your hours'],
      },
      {
        label: 'Step 2 — Write it down',
        title: 'We write down how the work really moves',
        description:
          'How an order, a lead, a booking, or a sale really moves, shortcuts included. You check it before we build anything.',
        outcomes: ['How work really moves', 'Exceptions included', 'You check it first'],
      },
      {
        label: 'Step 3 — Build',
        title: 'We build the fix',
        description:
          'A tool, an automation, an AI assistant, a website, or a campaign: whatever fixes the problem first. Nothing extra for show.',
        outcomes: ['The most useful piece first', 'Built around how you work', 'A demo every Friday'],
      },
      {
        label: 'Step 4 — Test',
        title: 'We test it on real work',
        description:
          'Your team uses it on real work while we fix what they find. One sale, order, or ticket should move through without anyone retyping it.',
        outcomes: ['Tested on real work', 'Gaps fixed', 'Your team trusts it'],
        demo: true,
      },
      {
        label: 'Step 5 — Automate',
        title: 'Then the busywork runs itself',
        description:
          'Automation comes last. Once your team trusts it, follow-ups, reorders, and reports happen on their own. People keep the exceptions.',
        outcomes: ['Only after it works', 'Repetitive work only', 'People keep the exceptions'],
        demo: true,
      },
    ],
  },

  /* "How we help" — three plain steps (rendered by ToaStory). */
  toa: {
    eyebrow: 'How we help',
    title: 'Three steps, in plain words.',
    steps: [
      {
        id: 'learn',
        label: 'We learn how you work',
        title: 'The first week is listening.',
        body: 'We spend it with your team on calls and screen shares, seeing what’s slow, manual, or breaking.',
      },
      {
        id: 'build',
        label: 'We build the fix',
        title: 'You see it working every Friday.',
        body: 'A tool made for your team, work that runs on its own, an AI assistant, or a website. Whatever fixes the problem.',
      },
      {
        id: 'keep',
        label: 'We stay to keep it running',
        title: 'We don’t disappear at launch.',
        body: 'We fix, improve, and add the next thing for as long as it’s useful. You own the software we build.',
      },
    ],
  },

  packages: {
    eyebrow: 'Packages',
    title: 'Three ways to start.',
    intro:
      'Every package starts with a free call. You always know what you’re getting, how long it takes, and how to stop.',
    more: { label: 'See what each package includes', href: '/packages' },
    pageTitle: 'Packages | Insurgo Systems',
    pageDescription:
      'Free Plan, First Build, and Monthly Team: what each Insurgo Systems package includes, how long it takes, and what we promise.',
    pageHeading: 'Pick how you want to start.',
    pageIntro:
      'Start with a free call and a written plan. Then fix one problem with a First Build, or add an engineer to your team every month.',
    faqs: [
      {
        q: 'Which package should I pick?',
        a: 'No tech person on the team? Start with a First Build. Startup with developers who are stretched? A Monthly Team usually fits better. Not sure? The free call will tell you.',
      },
      {
        q: 'How much does it cost?',
        a: 'The Free Plan is free. A First Build is a fixed price we agree before we start, so it never grows mid-project. A Monthly Team is a monthly fee you can stop anytime.',
      },
      {
        q: 'What happens after a First Build?',
        a: 'You keep the software either way. Many teams then move to a Monthly Team so we can keep improving it and fix the next problem.',
      },
    ],
  },

  weeks: {
    eyebrow: 'Your First Build',
    title: 'Week by week.',
    intro:
      'A First Build runs about six weeks. Bigger problems take longer at each step, but the order stays the same.',
    steps: [
      {
        week: 'Week 1',
        title: 'We learn how you work',
        body: 'We sit in on calls and screen shares, learn how the team works, and pick the one problem to fix first.',
      },
      {
        week: 'Week 2',
        title: 'First working demo',
        body: 'You see the fix working on sample data, and tell us what’s wrong with it.',
      },
      {
        week: 'Week 3',
        title: 'Connected to your real apps',
        body: 'It runs on your real data, inside the tools your team already uses.',
      },
      {
        week: 'Week 4',
        title: 'Your team tries it',
        body: 'The team uses it alongside the old way, so nothing breaks while they get used to it.',
      },
      {
        week: 'Week 5',
        title: 'We fix what they find',
        body: 'We fix what your team runs into, and the old way stops.',
      },
      {
        week: 'Week 6',
        title: 'Live and handed over',
        body: 'It’s live, your team knows how to use it, and the software is yours.',
      },
    ],
  },

  flow: {
    eyebrow: 'Example',
    title: 'One sale, one connected system',
    intro: 'What steps 4 and 5 look like for a shop. Made-up data, not a client result.',
    steps: [
      { id: '01', label: 'A sale is rung up at the counter' },
      { id: '02', label: 'Stock levels update instantly' },
      { id: '03', label: 'Low-stock items get flagged to reorder' },
      { id: '04', label: 'The customer record is updated' },
      { id: '05', label: 'The dashboard reflects it in real time' },
    ],
  },

  work: {
    eyebrow: 'Work',
    title: 'What we’ve built.',
    intro:
      'Projects in progress. We’ll add client names and results here once each client has said yes.',
    cards: [
      {
        division: 'Operate',
        title: 'Offline exam grading',
        summary:
          'A system that grades a university’s exams without an internet connection. It’s in testing with the exam office.',
        status: 'In progress',
        href: '/services/operate',
      },
      {
        division: 'Operate',
        title: 'Livestock expenses and stock',
        summary: 'Expense and stock tracking for a livestock farm. Still being built.',
        status: 'In progress',
        href: '/services/operate',
      },
      {
        division: 'Operate',
        title: 'Pop-up sales and cash',
        summary: 'Sales and cash tracking that works offline at live pop-up events.',
        status: 'In progress',
        href: '/services/operate',
      },
    ],
  },

  compare: {
    eyebrow: 'Your options',
    title: 'Other ways to get this done.',
    intro: 'Most businesses try one of these first. Here’s how we’re different.',
    columns: [
      {
        kind: 'them',
        heading: 'Hiring, freelancers, or off-the-shelf apps',
        points: [
          'Hiring takes months, and one person rarely covers software, AI, and a website',
          'A freelancer builds what you specify, so you have to know what to ask for',
          'Off-the-shelf apps make you change how you work',
          'A different vendor for every piece, and you connect them',
        ],
      },
      {
        kind: 'us',
        heading: 'Working with Insurgo',
        points: [
          'We start within a week',
          'We work out what to build with you',
          'One team for software, AI, websites, and ads',
          'A working demo every Friday',
          'You own the software we build',
        ],
      },
    ],
  },

  calculator: {
    eyebrow: 'Estimate',
    title: 'What the manual work costs you.',
    intro: 'Type your own numbers. This is an estimate, not a quote, and we don’t store it.',
    hoursLabel: 'Hours a week spent retyping, copying, or chasing',
    rateLabel: 'What an hour of that time is worth (USD)',
    result: 'Every year, that adds up to',
    disclaimer: 'Estimate only. Not a quote or a promised saving.',
    handoff: 'Send this with my free-call request',
  },

  beforeAfter: {
    eyebrow: 'Example: a shop',
    title: 'The same sale, before and after.',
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
      'The owner can see the day while it’s still the day',
    ],
  },

  builder: {
    eyebrow: 'Build and Operate',
    title: 'The software is yours.',
    paragraphs: [
      'For custom software and business systems, you own what we build: the code and the data. It isn’t a seat you rent from us.',
      'That promise covers Build and Operate. Website, store, and ads work is scoped to each project.',
    ],
    stack: ['The code', 'The data', 'How-to notes for your team'],
    stackResult: 'Yours to keep',
  },

  about: {
    eyebrow: 'About',
    title: 'A small team that works like part of yours.',
    paragraphs: [
      'Insurgo Systems works alongside the people who run a business. We learn how it actually runs, build what it needs, and stay to keep it running.',
      'We work with US businesses first, during US hours. We also work with teams in Pakistan. The way we work doesn’t change with the time zone.',
    ],
    tagline: 'Built, Not Rented, Convenience Granted.',
    pageTitle: 'About | Insurgo Systems',
    pageDescription:
      'Insurgo Systems is a small team that works alongside the people who run a business, builds what it needs, and stays to keep it running.',
  },

  founding: {
    eyebrow: 'Free call',
    title: 'A free call, and a written plan.',
    paragraphs: [
      'The call is free: 45 minutes about how the business runs, then a written plan of what we’d build first. You keep the plan either way.',
    ],
    points: ['Free 45-minute call', 'A written plan within 3 working days', 'Yours to keep either way'],
    cta: { label: 'Book a free call', href: '/#intake' },
  },

  chat: {
    eyebrow: 'AI assistant',
    title: 'Describe the problem. See the fix.',
    intro:
      'Tell it what’s slowing you down. It sketches what we’d build, the way we’d talk about it on a call. It’s an AI assistant, not a quote.',
    placeholder: 'e.g. We copy every WhatsApp order into a spreadsheet by hand…',
    prompts: [
      'We copy orders from WhatsApp into a spreadsheet by hand',
      'Our developers never get to the internal tools we need',
      'Could AI answer our customers’ most common questions?',
    ],
    sampleResponse:
      'Here’s what we might build first:\n\nOrders from WhatsApp, email, and your site → one shared order list → automatic confirmations → a daily summary for the owner\n\nWe’d get that working for your team first, then automate the follow-ups so they send themselves. If you want a human next step, book a free call and we’ll send you a written plan.',
    handoff: 'Book a free call with this transcript',
    storageNote: 'This chat is stored in your browser only. Clear site data to remove it.',
  },

  intake: {
    eyebrow: 'Free call',
    title: 'Tell us what’s slowing you down.',
    intro:
      'Your name, which sounds like you, the problem, and how to reach you. We reply with a call time. If the form can’t send, use the email button.',
    fields: {
      name: 'Your name',
      businessType: 'Which sounds like you?',
      pain: 'What’s slowing you down?',
      contactPref: 'How should we reach you?',
      email: 'Email',
      phone: 'Phone',
    },
    types: [
      { id: 'no-tech', label: 'No tech person on the team' },
      { id: 'startup', label: 'Startup with developers' },
      { id: 'other', label: 'Something else' },
    ],
    prefs: [
      { id: 'email', label: 'Email' },
      { id: 'whatsapp', label: 'WhatsApp' },
      { id: 'call', label: 'Call' },
    ],
    submit: 'Request a free call',
    success: 'Thanks. We’ll reply with a time for your free call.',
    error: 'Something did not send. Email hello@insurgo.systems with the same details.',
    honeypot: 'company',
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Questions people ask first.',
    items: [
      {
        q: 'What do you actually do?',
        a: 'We work out what’s slowing your business down, then build the fix. That might be a tool made for your team, work that runs on its own, an AI assistant, a website or store, or ads. Then we stay to keep it running.',
      },
      {
        q: 'Do I need to know anything about tech?',
        a: 'No. Tell us how the business runs and what’s frustrating. Working out what to build is our job.',
      },
      {
        q: 'Who will I work with?',
        a: 'You work with the people who build it, including Insurgo’s founder, not a salesperson who hands you off.',
      },
      {
        q: 'What hours do you work?',
        a: 'We keep hours that overlap the US working day, and send a written update every week. We also work with teams in Pakistan.',
      },
      {
        q: 'Who owns what you build?',
        a: 'Custom software and business systems are yours: the code and the data. Website, store, and ads work is scoped to each project. We never lock the business behind a seat you rent from us.',
      },
      {
        q: 'How much does it cost?',
        a: 'The free call and written plan cost nothing. A First Build is a fixed price we agree before we start. A Monthly Team is a monthly fee you can stop anytime.',
      },
      {
        q: 'How do I stop?',
        a: 'A First Build ends when it’s handed over. A Monthly Team can stop at the end of any month. The software we built stays yours.',
      },
      {
        q: 'Are the examples on this site real clients?',
        a: 'The animation and the sample dashboard use made-up data. The projects under Work are real and still in progress; we add names and results only once each client agrees.',
      },
    ],
  },

  cta: {
    eyebrow: 'Next step',
    headline: 'Book a free call.',
    subtext:
      'Tell us about the business and what’s slowing you down. We reply with a call time, and send a written plan within 3 working days of the call.',
    note: '',
    primary: { label: 'Book a free call', href: '/#intake' },
    pricing:
      'A First Build is a fixed price, agreed before we start. A Monthly Team is a monthly fee you can stop anytime.',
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
    blurb: 'Your own tech team, without hiring one. US-first.',
    columns: [
      {
        heading: 'What we build',
        links: [
          { label: 'Build', href: '/services/build' },
          { label: 'Operate', href: '/services/operate' },
          { label: 'Design', href: '/services/design' },
          { label: 'Grow', href: '/services/grow' },
          { label: 'Packages', href: '/packages' },
        ],
      },
      {
        heading: 'Company',
        links: [
          { label: 'Work', href: '/#work' },
          { label: 'About', href: '/about' },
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
  lead: 'We learn how you work first.',
  steps: [
    {
      title: 'We learn how you work first.',
      description:
        'Before a screen, a store, or a campaign, we spend time with your team and see how the work actually happens.',
    },
  ],
};

const SHARED_PRICE =
  'A First Build is a fixed price, agreed before we start. A Monthly Team is a monthly fee you can stop anytime. See Packages for what each includes.';

export const SERVICES = {
  build: {
    slug: 'build',
    name: 'Build',
    title: 'Software and AI that do the busywork',
    promise: true,
    metaTitle: 'Build | Insurgo Systems',
    description:
      'Custom tools, automations, and AI assistants from Insurgo Systems, connected to the apps your team already uses.',
    problem:
      'Your team keeps retyping, exporting, and copying between apps, and hoping the numbers still match. The tools you rent only half do the job.',
    who: 'Businesses with no tech person, and startups whose developers are stretched, in the US or in Pakistan, who want to own what gets built.',
    receives: [
      'A written plan of what to build first',
      'A working tool, automation, or AI assistant, in daily use',
      'Handover notes, so your team can run it without us in the room',
    ],
    process: [
      learnFirst.steps[0],
      {
        title: 'We pick the one thing worth building first',
        description:
          'The smallest tool or automation that removes a real headache. We don’t start with a big platform.',
      },
      {
        title: 'We build it and put it in your hands',
        description:
          'You see it working every Friday. We adjust it on real work until it fits how the team already works. You own it.',
      },
      {
        title: 'We automate only the repetitive parts',
        description:
          'Once your team trusts it, the repetitive steps can run on their own. People keep the exceptions.',
      },
    ],
    timeline:
      'A First Build runs about six weeks, with a working demo every Friday. Bigger problems take longer, and we agree the dates before we start.',
    price: SHARED_PRICE,
    faqs: [
      {
        q: 'Is this a ready-made product?',
        a: 'No. We build it around the job you already do. You own it.',
      },
      {
        q: 'Do you automate on day one?',
        a: 'No. We learn how you work, build the piece that matters, and automate after your team trusts it.',
      },
      {
        q: 'Can a website or ads be part of the same project?',
        a: 'Yes, once we know the software is the right first piece. Each has its own scope.',
      },
    ],
  },
  design: {
    slug: 'design',
    name: 'Design',
    title: 'Websites and online stores',
    promise: false,
    metaTitle: 'Design | Insurgo Systems',
    description:
      'Websites, Shopify and online stores, branding, and creative from Insurgo Systems, built after we learn how you sell.',
    problem:
      'Your site, store, or brand was put together from templates. It doesn’t show how you actually sell, or why someone should buy from you.',
    who: 'Businesses in the US and Pakistan that need a website, a Shopify or other online store, a brand, or creative that matches how they sell.',
    receives: [
      'A clear picture of what the site or store has to do',
      'The site, store, brand, or creative we agreed to make',
      'A round of fixes once real people use it',
    ],
    process: [
      learnFirst.steps[0],
      {
        title: 'We shape the work around that',
        description:
          'Website, Shopify or another online store, brand, or creative. We choose what matches how you sell, not a template.',
      },
      {
        title: 'We design it and launch it',
        description:
          'The work is scoped to this project: the site, store, brand, or creative we agreed to make.',
      },
      {
        title: 'We fix what people actually do',
        description:
          'After launch, we adjust what real use shows us. Launch isn’t the end of looking.',
      },
    ],
    timeline:
      'We agree the dates on the free call, before any work starts, and you see progress every week.',
    price: SHARED_PRICE,
    faqs: [
      {
        q: 'Do you only design marketing sites?',
        a: 'No. Websites, online stores including Shopify, branding, and creative: product visuals, ad creative, and content.',
      },
      {
        q: 'Do we own a custom system at the end?',
        a: 'Design work is scoped to the project: the site, store, brand, or creative we agreed to make.',
      },
      {
        q: 'Can you run the ads too?',
        a: 'Yes, that’s Grow. We bring it in once we understand the business. It isn’t bundled by default.',
      },
    ],
  },
  grow: {
    slug: 'grow',
    name: 'Grow',
    title: 'Ads and social, tied to real work',
    promise: false,
    metaTitle: 'Grow | Insurgo Systems',
    description:
      'Campaigns, Meta ads, and social from Insurgo Systems, planned around what the business can actually handle.',
    problem:
      'Money goes into ads and posts, but nobody can tell which messages turned into paying work, or whether the business can handle more.',
    who: 'Businesses in the US, and teams in Pakistan, that want campaigns, Meta ads, or social tied to what they can actually deliver.',
    receives: [
      'A read on how much new work the business can handle',
      'The campaigns, Meta ads, or social we agreed to run',
      'A simple way to see which messages turned into paying work',
    ],
    process: [
      learnFirst.steps[0],
      {
        title: 'We check what the business can handle',
        description:
          'Campaigns, Meta ads, and social only where the business can answer, deliver, and learn from the response.',
      },
      {
        title: 'We run the work and watch what comes back',
        description: 'We follow each conversation through to real work. Likes and views aren’t the point.',
      },
      {
        title: 'We keep what brings real conversations',
        description:
          'What doesn’t lead anywhere gets stopped. We don’t keep spending to fill a report.',
      },
    ],
    timeline:
      'We agree the dates on the free call, before any spend starts. We don’t promise results we haven’t measured on your business.',
    price: SHARED_PRICE,
    faqs: [
      {
        q: 'Do you guarantee leads or sales?',
        a: 'No. We don’t promise a result we haven’t measured on your business.',
      },
      {
        q: 'Is this a monthly ads retainer?',
        a: 'No. Grow is scoped work: the campaigns, Meta ads, and social we agree on.',
      },
      {
        q: 'What if the website or the system is the real problem?',
        a: 'Then we say so, and fix that first. We learn the business before we spend your money.',
      },
    ],
  },
  operate: {
    slug: 'operate',
    name: 'Operate',
    title: 'One place to run the business',
    promise: true,
    fullest: true,
    metaTitle: 'Operate | Insurgo Systems',
    description:
      'One system for sales, stock, customers, and cash from Insurgo Systems, built around how your team already works.',
    problem:
      'The business runs, but nobody can see it. A till that doesn’t talk to stock. Orders in a chat. A spreadsheet someone updates when they remember.',
    who: 'Owners of shops, service businesses, offices, and field teams, in the US and in Pakistan, who want one system that fits how they already work, and want to own it.',
    receives: [
      'A written plan of how the business actually runs, exceptions included',
      'The first piece of your system live, then the rest as it proves itself',
      'A system your team can use without us translating',
      'Automation only after the numbers match what really happens',
    ],
    process: [
      {
        title: 'We learn how you work',
        description:
          'We spend time with the people who run the business. That’s how we find what a requirements document would miss.',
      },
      {
        title: 'We write it down',
        description:
          'How a sale, a job, a delivery, or a record really moves. You check it before anything is built.',
      },
      {
        title: 'We build the system around it',
        description:
          'Sales, stock, customers, purchasing, cash, starting with whatever is most broken. You own it.',
      },
      {
        title: 'We test it on real work',
        description:
          'Until the screen matches what really happens. One sale should update stock, the customer, and the numbers without anyone retyping it.',
      },
      {
        title: 'Then the repetitive work runs itself',
        description:
          'Reordering, follow-ups, reconciliation, and the daily numbers, without someone pushing them. People keep the exceptions.',
      },
    ],
    timeline:
      'A First Build runs about six weeks, starting with the most broken piece. The rest follows once that piece is trusted.',
    price: SHARED_PRICE,
    faqs: [
      {
        q: 'Is this off-the-shelf software with our name on it?',
        a: 'No. It’s a system built around how you work. You own it. You’re not renting a seat from us.',
      },
      {
        q: 'Do you replace everything at once?',
        a: 'No. We start with the part that’s most broken, prove it on real work, then expand.',
      },
      {
        q: 'What happens on the free call?',
        a: 'We talk through how the business runs. Within 3 working days you get a written plan of what we’d build first. You keep it either way.',
      },
      {
        q: 'Can the system work offline?',
        a: 'When the work needs it, such as a pop-up, a yard, or an exam office, we design for that. We don’t assume a permanent connection.',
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
