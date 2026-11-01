/*
 * Content for the Insurgo Systems site.
 * Insurgo is an embedded tech team: systems, software, design, and growth.
 * Never call it an agency. Do not invent clients, metrics, testimonials, or prices.
 * The "owned by you, not rented" promise is only for Build and Operate.
 *
 * TODO: personalize `about` with the real founder background when it is available.
 * TODO: each item in `work` needs verified metrics and written permission before
 *       any client name or result number is published.
 */

export const SITE = {
  name: 'Insurgo Systems',
  url: 'https://insurgo.systems',
  email: 'hello@insurgo.systems',
  tagline: 'Built, Not Rented, Convenience Granted.',
  title:
    'Insurgo Systems | Your embedded tech team for systems, software, design and growth',
  description:
    'Insurgo Systems is your embedded tech team for systems, software, design, and growth, built around how your business actually runs.',
  linkedin: 'https://www.linkedin.com/company/insurgo-systems/',
  instagram: 'https://www.instagram.com/insurgo.systems/',
};

export const CONTENT = {
  nav: {
    links: [
      { label: 'Home', href: '/' },
      { label: 'Services', href: '/#services' },
      { label: 'Work', href: '/#work' },
      { label: 'About', href: '/#about' },
      { label: 'Contact', href: '/#contact' },
    ],
    // Old homepage anchors still resolve. See ids on each section.
    legacy: [
      { label: 'The problem', href: '/#problem' },
      { label: 'How it works', href: '/#approach' },
      { label: 'Why Insurgo', href: '/#compare' },
      { label: 'FAQ', href: '/#faq' },
    ],
    cta: { label: 'Start a Project', href: '/#contact' },
  },

  hero: {
    eyebrow: 'Your embedded tech team',
    headline: 'We work inside your business, then build what it actually needs.',
    subheadline:
      'Systems, software, design and growth, built around how your business really runs.',
    primaryCta: { label: 'Start a Project', href: '/#contact' },
    secondaryCta: { label: 'Explore services', href: '/#services' },
  },

  divisions: {
    eyebrow: 'What we do',
    title: 'Four ways we work inside a business.',
    intro:
      'We embed with businesses in Pakistan and with clients abroad. The work falls into four divisions. A project can start in one and pull in the others once we know what the business actually needs.',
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
        title: 'Business Systems & Operations',
        summary: 'Your own system to run the whole business.',
        href: '/services/operate',
      },
    ],
  },

  // id="problem" — old "The problem" anchor.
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

  // id="approach" — How we work. Method is named here, not in the hero.
  systems: {
    eyebrow: 'Our method: RevOps.',
    title: 'Embed. Map. Build.\nOptimize. Automate.',
    intro:
      'RevOps, in plain words: we join the business, learn how it really runs, build what it needs, tighten that on real work, and only then let repetitive work run itself.',
    cards: [
      {
        label: 'Step 01 — Embed',
        title: 'We work inside the business',
        description:
          'We sit with the people who do the work. Not a workshop and a slide. We learn the counters, the inboxes, the exceptions, and the things that never make it into a process document.',
        outcomes: ['Inside the operation', 'With the people who run it', 'Pakistan and abroad'],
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
          'We run what we built on live work and close the gaps. The transaction below is this step: one sale should move through the whole system without someone retyping it.',
        outcomes: ['Tested on real work', 'Gaps closed', 'People can trust it'],
        demo: true,
      },
      {
        label: 'Step 05 — Automate',
        title: 'Then the repetitive work can run itself',
        description:
          'Automation comes last. Once the path is trusted, reordering, follow-ups, reconciliation, and reporting can happen without someone pushing them. The same sale, without the extra hands.',
        outcomes: ['After the foundation holds', 'Repetitive work only', 'People keep the exceptions'],
        demo: true,
      },
    ],
  },

  // id="flow" — kept, and shown with Optimize and Automate.
  flow: {
    eyebrow: 'Optimize and Automate',
    title: 'One sale, one connected system',
    intro:
      'This is what those two steps look like once a system is trusted. A single transaction moves through without double entry. We do not turn this on before the earlier steps hold.',
    steps: [
      { id: '01', label: 'A sale is rung up at the counter' },
      { id: '02', label: 'Stock levels update instantly' },
      { id: '03', label: 'Low-stock items get flagged to reorder' },
      { id: '04', label: 'The customer record is updated' },
      { id: '05', label: 'The dashboard reflects it in real time' },
    ],
  },

  // Placeholder structure only. No client names. No unverified numbers.
  work: {
    eyebrow: 'Selected work',
    title: 'Work in motion. Not a trophy wall.',
    intro:
      'These are the kinds of engagements we are building. Nothing here is a verified public result yet. No client names, and no figures, until both are cleared.',
    cards: [
      {
        division: 'Operate',
        title: 'Offline exam grading',
        summary:
          'An offline exam-grading system for a university exam office. It is in user testing. We are not stating any accuracy as achieved.',
        status: 'In progress',
        href: '/services/operate',
        // TODO: add verified results and written permission before naming the institution or publishing accuracy, volume, or time saved.
      },
      {
        division: 'Operate',
        title: 'Livestock expenses and inventory',
        summary:
          'An expense and inventory system for a livestock operation. The system is still being built.',
        status: 'In progress',
        href: '/services/operate',
        // TODO: add verified results and written permission before naming the operation or publishing any cost, head-count, or time figure.
      },
      {
        division: 'Operate',
        title: 'Pop-up sales and reconciliation',
        summary:
          'An offline sales and reconciliation tracker used at live pop-up events.',
        status: 'In progress',
        href: '/services/operate',
        // TODO: confirm whether this is cleared as a result. Add permission and real figures only after they are verified. Status is "In progress" because no public result is approved.
      },
      {
        division: 'Build',
        title: 'Industrial product discovery',
        summary:
          'A product-discovery platform for an industrial manufacturer: a catalog with a scoring-based selector.',
        status: 'Concept',
        href: '/services/build',
        // TODO: confirm if this engagement is underway or only scoped. Add permission and verified outcomes before publishing. Marked Concept until then.
      },
      {
        division: 'Design',
        title: 'Storefront migration and CRO',
        summary:
          'A zero-downtime storefront migration and conversion revamp for an established skincare retailer.',
        status: 'Concept',
        href: '/services/design',
        // TODO: confirm launch state. Do not publish uptime, conversion, or revenue figures until they are verified and permitted. Marked Concept until then.
      },
      {
        division: 'Grow',
        title: 'Repair-shop lead tracking',
        summary:
          'A lead-generation and tracking stack for a US collision repair shop.',
        status: 'Concept',
        href: '/services/grow',
        // TODO: confirm this is an active engagement. Add permission and verified lead or job figures only after they exist. Marked Concept until then.
      },
    ],
  },

  // id="compare" — old custom-vs-off-the-shelf anchor. Ownership promise is not here.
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
          'The same method in Pakistan and internationally',
          'Automation only after the foundation is trusted',
        ],
      },
    ],
  },

  // Shown on Build and Operate pages only.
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
      'We work with businesses in Pakistan and with international clients. The method does not change with the time zone.',
    ],
    tagline: 'Built, Not Rented, Convenience Granted.',
  },

  founding: {
    eyebrow: 'Founding clients',
    title: 'A free systems audit, for founding clients.',
    paragraphs: [
      'We are taking a small number of founding clients. The systems audit is free for them: a map of how the business runs and where a system, a build, a design, or a growth plan would help.',
    ],
    points: ['Free systems audit', 'You keep the map either way'],
    cta: { label: 'Start a Project', href: '/#contact' },
  },

  chat: {
    eyebrow: 'Try it',
    title: 'Describe your business. See the system.',
    intro:
      'Tell the assistant what you run and where it hurts. It’ll sketch the kind of system we’d build — how it would track your operation, and what we’d automate once it’s proven.',
    placeholder: 'e.g. I run a hardware store and keep losing track of stock…',
    prompts: [
      'I run a retail shop and can’t track inventory',
      'How would you systemize a busy cafe?',
      'What could you automate for a repair business?',
    ],
    sampleResponse:
      'A system for that might look like:\n\nPoint of sale → live inventory → low-stock reorder alerts → supplier orders → customer history → owner dashboard\n\nWe’d build and validate that first, then automate the reordering and daily reporting so it runs on its own.',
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
        a: 'With businesses in Pakistan and with international clients. We embed either way — on site when that is what the work needs, and alongside the team when it does not.',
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
        a: 'We do not publish rates. After we understand the business, we scope the first piece. Founding clients get a free systems audit. There is no public rate card yet.',
      },
      {
        q: 'How do we start?',
        a: 'Start a project and tell us the business, what hurts, and the timing. If you are a founding client, the next step can be the free systems audit.',
      },
    ],
  },

  cta: {
    eyebrow: 'Next step',
    headline: 'Tell us what the business needs.',
    subtext:
      'Share the business, the timing, and a short brief. We reply with how we would start.',
    note: 'Founding clients get the free systems audit.',
    primary: { label: 'Start a Project', href: '/#contact' },
    // How we price is intentionally not a nav item and has no numbers.
    // TODO: publish a starting price only after it is approved. Do not invent one.
    pricing:
      'How we price: we scope the first piece after we understand the business. No public rate card yet.',
  },

  footer: {
    tagline: 'Built, Not Rented, Convenience Granted.',
    blurb: 'Embedded tech for systems, software, design, and growth.',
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
          { label: 'Contact', href: '/#contact' },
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
      'Custom software and automation from Insurgo Systems, built after we learn how the business actually runs.',
    problem:
      'A team has a job that spreadsheets and rented tools only half cover. They keep retyping, exporting, and hoping the numbers still match.',
    who: 'Operators and teams who need software for a specific job, in Pakistan or abroad, and who want to own what gets built.',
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
    // TODO: add a real timeline only when delivery ranges are approved. Do not invent weeks.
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
    who: 'Businesses that need a website, a Shopify or other online store, a brand, or creative — product visuals, ad creative, and content at scale — that matches the operation.',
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
    // TODO: add a real timeline only when delivery ranges are approved. Do not invent weeks.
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
    who: 'Businesses in Pakistan and abroad that need campaigns, Meta ads, or social tied to real capacity — not a content calendar for its own sake.',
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
        description:
          'We track conversations through to the operation. Vanity activity is not the point.',
      },
      {
        title: 'We keep what produces real conversations',
        description:
          'What does not lead anywhere gets stopped. We do not keep spend alive to fill a report.',
      },
    ],
    timeline:
      'There is no public timeline or performance promise. We start once we know what the business can deliver.',
    // TODO: add a real timeline only when it is approved. Do not invent ROAS, CPL, or lead counts.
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
    title: 'Business Systems & Operations',
    promise: true,
    fullest: true,
    metaTitle: 'Operate | Insurgo Systems',
    description:
      'Business systems and operations from Insurgo Systems. Your own system to run the whole business, built around how you work.',
    problem:
      'The business runs, but nobody can see it. A till that does not talk to stock. Orders in a chat. A spreadsheet someone updates when they remember. Cash that only becomes clear when the accountant asks. You cannot fix what you cannot see, and you cannot automate what you cannot measure.',
    who: 'Owners and operators — shops, service businesses, offices, and field teams in Pakistan and internationally — who need one system that reflects how they already work, and who want to own it.',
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
          'We run it on real work until the screen matches the floor. One sale should update stock, the customer, and the dashboard without anyone retyping it.',
      },
      {
        title: 'Automate',
        description:
          'Only then. Reordering, follow-ups, reconciliation, and the daily numbers can run without someone pushing them. People keep the exceptions.',
      },
    ],
    timeline:
      'There is no public timeline. We start with the most broken slice, put it into use, and expand only after that slice is trusted. A free systems audit is available to founding clients before any of this is scoped.',
    // TODO: add a real timeline only when delivery ranges are approved. Do not invent weeks or a price.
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
        a: 'For founding clients, a systems audit maps how the business runs and where a system would help. You keep the map either way. There is no published package price.',
      },
      {
        q: 'Can the system work offline?',
        a: 'When the operation needs it — a pop-up, a yard, an exam office — we design for that. We do not assume a permanent connection.',
      },
    ],
  },
};

export const SERVICE_LIST = ['build', 'design', 'grow', 'operate'];
