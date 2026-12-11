/**
 * Everything the site says lives in this file.
 * Edit the text here; the components only lay it out.
 */

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://shubhlpu.github.io/portfolio-v2'
).replace(/\/$/, '');

/** Prefix for files in /public, so links work under a GitHub Pages sub-path. */
export const asset = (path: string) => `${basePath}${path}`;

export const profile = {
  name: 'Shubham Gupta',
  firstName: 'Shubham',
  lastName: 'Gupta',
  role: 'Senior Software Engineer',
  tagline: 'Senior software engineer. Frontend first, backend when the problem is there.',
  statement:
    'I build banking, lending and insurance products and own them end to end: from the first PR to production, and the on-call that comes after.',
  facts: [
    { label: 'Now', value: 'Senior Software Engineer at slice, a bank' },
    { label: 'Based in', value: 'Bengaluru, India' },
    { label: 'Shipping since', value: '2019, across banking, insurance and edtech' },
    { label: 'Core stack', value: 'React, Next.js, TypeScript, NestJS, Java/Spring\u00a0Boot, Kafka, AWS' },
  ],
  email: 'theshubham39@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shubham-gupta-3370a5141/',
  github: 'https://github.com/shubhlpu',
  repo: 'https://github.com/shubhlpu/portfolio-v2',
  /**
   * To add a résumé download: put the PDF in /public (for example /public/resume.pdf)
   * and set this to '/resume.pdf'. Leave empty to hide the button.
   */
  resumePath: '',
  description:
    'Senior Software Engineer in Bengaluru building banking, lending and insurance products with React, Next.js, TypeScript, NestJS, Java/Spring Boot and Kafka.',
};

/* ------------------------------------------------------------------ */
/* Results                                                             */
/* ------------------------------------------------------------------ */

export type ResultRow = {
  outcome: string;
  note?: string;
  /** Before and after, when both are known. */
  from?: string;
  to?: string;
  /** A single figure, when there is no before/after pair. */
  change?: string;
  where: 'slice' | 'Acko';
};

export const results: { group: string; rows: ResultRow[] }[] = [
  {
    group: 'Faster',
    rows: [
      {
        outcome: 'Loan turnaround',
        note: 'With the LOS CRM V2 and field-app team',
        from: '3 days',
        to: '1 day',
        where: 'slice',
      },
      {
        outcome: 'Android load time of an in-app game',
        note: 'About 800K plays a day. The loading issue had been open for 7 months',
        change: '−19%',
        where: 'slice',
      },
      {
        outcome: 'Page image payload',
        change: '−94%',
        where: 'slice',
      },
      {
        outcome: 'Bureau report generation',
        note: 'NestJS, Kafka and Typst pipeline that replaced a duplicate paid report pull',
        change: '≈ 450 ms',
        where: 'slice',
      },
    ],
  },
  {
    group: 'Safer and steadier',
    rows: [
      {
        outcome: 'Recovery of 4 services in a production disaster-recovery drill',
        note: 'The target was 2.5 hours',
        from: '2.5 h',
        to: '1 h 48 m',
        where: 'slice',
      },
      {
        outcome: 'Container vulnerabilities',
        change: '−97%',
        where: 'slice',
      },
      {
        outcome: 'Error-monitoring noise in Sentry',
        change: '≈ −80%',
        where: 'slice',
      },
      {
        outcome: 'External penetration-test findings fixed within two weeks',
        change: '9 of 10',
        where: 'slice',
      },
    ],
  },
  {
    group: 'Growth and self-service',
    rows: [
      {
        outcome: 'Business customers’ dependence on operations',
        note: 'After the Corporate Internet Banking portal went live',
        change: '−40 to 50%',
        where: 'slice',
      },
      {
        outcome: 'Fresh bike policy sales',
        note: 'After the bike insurance journey was re-architected',
        change: '≈ +23%',
        where: 'Acko',
      },
      {
        outcome: 'New bike policy sales',
        change: '≈ +11%',
        where: 'Acko',
      },
      {
        outcome: 'Enquiry-to-quote conversion',
        note: 'Quote-screen experiments such as No Claims Bonus capture',
        change: '+10%',
        where: 'Acko',
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Selected work                                                       */
/* ------------------------------------------------------------------ */

export const workAreas = ['Frontend', 'Backend', 'Reliability and security', 'Leading teams'] as const;
export type WorkArea = (typeof workAreas)[number];

export type WorkItem = {
  id: string;
  title: string;
  company: 'slice' | 'Acko';
  /** Only set where the dates are known. */
  period?: string;
  areas: WorkArea[];
  /** The one figure to remember. */
  figure: string;
  figureLabel: string;
  summary: string;
  points: string[];
  stack: string[];
  /** Renders the interactive Server-Driven UI demo under this item. */
  demo?: 'sdui';
};

export const work: WorkItem[] = [
  {
    id: 'corporate-internet-banking',
    title: 'Corporate Internet Banking portal',
    company: 'slice',
    areas: ['Frontend', 'Leading teams'],
    figure: '−40 to 50%',
    figureLabel: 'customer dependence on operations',
    summary:
      'A self-serve portal for slice’s business customers. I built it from scratch, took it live, and lead it today.',
    points: [
      'Built the portal from an empty repository in Next.js and TypeScript and launched it for business customers.',
      'Brought five backend services behind one interface: payments, settlements, refunds and role-based user access.',
      'Customers now handle for themselves what used to need a request to operations.',
    ],
    stack: ['Next.js', 'React', 'TypeScript'],
  },
  {
    id: 'loan-origination',
    title: 'Loan origination system',
    company: 'slice',
    areas: ['Frontend', 'Leading teams'],
    figure: '3 days → 1 day',
    figureLabel: 'loan turnaround, as a team',
    summary:
      'The CRM and field app behind slice’s lending. I worked on V2 and the field app, then led the frontend squad.',
    points: [
      'Worked on LOS CRM V2 and the field app with the team that cut loan turnaround from 3 days to 1.',
      'Led the frontend squad of 3 to 4 engineers: sprint planning, code review and releases.',
      'Shipped 6 features in one quarter, including task management, lead view and CERSAI automation.',
    ],
    stack: ['React', 'TypeScript'],
  },
  {
    id: 'legacy-services',
    title: 'Four legacy services: takeover, recovery drill, retirement',
    company: 'slice',
    areas: ['Backend', 'Reliability and security'],
    figure: '1 h 48 m',
    figureLabel: 'recovery in a production DR drill, target 2.5 h',
    summary:
      'I took over four legacy Java/Spring Boot services, kept them running without an incident, and planned how to switch them off.',
    points: [
      'No incidents after the takeover.',
      'Recovered all four services in 1 h 48 m in a production disaster-recovery drill, against a 2.5 h target.',
      'Wrote the plan to retire the services.',
      'Built the agent payout flow that returns customer wallet balances, in two weeks, in another team’s codebase.',
    ],
    stack: ['Java', 'Spring Boot'],
  },
  {
    id: 'bureau-report-pipeline',
    title: 'Bureau-report PDF pipeline',
    company: 'slice',
    areas: ['Backend'],
    figure: '≈ 450 ms',
    figureLabel: 'per report',
    summary:
      'An event-driven pipeline that generates bureau-report PDFs automatically, so the same report no longer has to be bought twice.',
    points: [
      'Built in NestJS on Kafka, with Typst for the document and S3 for storage.',
      'Produces a report in about 450 ms.',
      'Replaced a duplicate, paid pull of the report.',
    ],
    stack: ['NestJS', 'Kafka', 'Typst', 'AWS S3'],
  },
  {
    id: 'in-app-game',
    title: 'In-app game: load time and rewards',
    company: 'slice',
    areas: ['Frontend'],
    figure: '−19%',
    figureLabel: 'Android load time',
    summary:
      'A game inside the slice app with about 800K plays a day. It carried a loading issue that had been open for seven months.',
    points: [
      'Found and fixed the 7-month-old loading issue, cutting Android load time by 19%.',
      'Shipped a rewards feature that was used in about 2M games in its first two months.',
    ],
    stack: ['Phaser.js', 'Capacitor', 'TypeScript'],
  },
  {
    id: 'security-and-hygiene',
    title: 'Security, performance and observability',
    company: 'slice',
    areas: ['Reliability and security'],
    figure: '9 of 10',
    figureLabel: 'pen-test findings fixed within two weeks',
    summary:
      'The work that keeps a banking product healthy between features. slice’s Product Security team recognised it with the Critical Response Award in 2026.',
    points: [
      'Shipped fixes for 9 of 10 findings from an external penetration test within two weeks.',
      'Cut container vulnerabilities by 97%.',
      'Cut page image payload by 94%.',
      'Cut Sentry noise by about 80%.',
    ],
    stack: ['AWS ECR', 'Sentry'],
  },
  {
    id: 'bike-insurance',
    title: 'Bike insurance re-architecture',
    company: 'Acko',
    period: '2023',
    areas: ['Frontend', 'Leading teams'],
    figure: '≈ +23%',
    figureLabel: 'fresh bike policy sales',
    summary:
      'A rebuild of the bike insurance purchase journey across fresh, new and renewal flows, bringing it in line with the car journey.',
    points: [
      'Led a five-person team of developers and QA through to release.',
      'Did the frontend migration myself while the other developers worked on the backend services.',
      'New bike policy sales rose about 11% and renewal GWP about 2%.',
      'Policies bought with an add-on rose from 33% to 55%.',
    ],
    stack: ['Next.js', 'Redux Toolkit', 'TypeScript'],
  },
  {
    id: 'server-driven-ui',
    title: 'Server-Driven UI for web',
    company: 'Acko',
    period: '2023',
    areas: ['Frontend', 'Leading teams'],
    figure: '0',
    figureLabel: 'deployments to change a page',
    summary:
      'An organisation-level framework that lets teams change a page by editing JSON: show, hide, reorder or restyle components without a release.',
    points: [
      'Led the project end to end on the frontend.',
      'Designed it component-first, so every UI component is configurable from JSON.',
      'Onboarded cross-functional teams through workshops and documentation.',
      'Used it to rebuild the fresh car journey, with faster pages than the old stack.',
    ],
    stack: ['React', 'Next.js', 'TypeScript'],
    demo: 'sdui',
  },
  {
    id: 'ai-assisted-development',
    title: 'AI-assisted development for the team',
    company: 'slice',
    areas: ['Leading teams'],
    figure: '450+',
    figureLabel: 'merged PRs across 25+ repositories',
    summary:
      'I introduced AI-assisted workflows that the team adopted for everyday work.',
    points: [
      'Introduced Claude Code skills and Figma MCP workflows to the team.',
      'Added AI code review to CI.',
      'Merged 450+ PRs across 25+ repositories working this way.',
    ],
    stack: ['Claude Code', 'MCP', 'CI'],
  },
];

export const moreWork: { title: string; company: string; text: string }[] = [
  {
    title: 'Quote-screen experiments',
    company: 'Acko',
    text: 'Experiments such as asking about No Claims Bonus on the quote screen improved enquiry-to-quote conversion by 10%.',
  },
  {
    title: 'Acko Shield',
    company: 'Acko',
    text: 'One subscription covering car, bike and health insurance. I built its interactive UI within a 24-hour window.',
  },
  {
    title: 'Vehicle inspection journey',
    company: 'Acko',
    text: 'Rebuilt the inspection flow with maps, current-location detection, simpler slot booking and step-by-step tracking.',
  },
  {
    title: 'SuperKids programmes',
    company: 'Vedantu',
    text: 'Built and rolled out SuperCoders, SuperReaders, SuperSpeakers and SuperMaths, and took SuperCoders to international markets.',
  },
  {
    title: 'Marks analysis tool',
    company: 'Egnify',
    text: 'Built for a web application with more than 50,000 users.',
  },
];

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export type Job = {
  company: string;
  location: string;
  years: string;
  roles: { title: string; period: string }[];
  summary: string;
  points: string[];
};

export const experience: Job[] = [
  {
    company: 'slice small finance bank',
    location: 'Bengaluru',
    years: '2025 – now',
    roles: [{ title: 'Senior Software Engineer', period: 'Jul 2025 – present' }],
    summary:
      'I lead the Corporate Internet Banking portal, which I built from scratch and took live. Since then I have worked wherever the team needed me: the loan origination system, an in-app game, four legacy Java services, and backend features in NestJS and Kafka.',
    points: [
      'Work closely with product, design, QA, mobile and infra to get releases over the line.',
      'Plan sprints, review code and mentor engineers on the frontend team.',
      'Write the docs and runbooks that let others pick up what I build.',
    ],
  },
  {
    company: 'Acko General Insurance',
    location: 'Bengaluru',
    years: '2022 – 2025',
    roles: [
      { title: 'SDE-3, Frontend', period: 'Oct 2024 – Jun 2025' },
      { title: 'SDE-2, Frontend', period: 'Jun 2022 – Sep 2024' },
    ],
    summary:
      'Frontend engineer on the auto insurance team: purchase journeys, the Server-Driven UI framework, experiments and production ownership.',
    points: [
      'First point of contact for production issues in the auto team’s services, resolving them within SLA.',
      'Release gatekeeper for the auto team, watching system and funnel metrics after every release.',
      'Led the ISNP initiative with DevOps across teams, shipping more complex journeys with no production issues.',
      'Owned UTM persistence end to end across the platform and app teams.',
      'Moved shared components from acko-ui-kit to bit.dev.',
      'Integrated Microsoft Clarity and GrowthBook, and fixed issues in the central GrowthBook package with its community team.',
      'Ran a UI-quality project on one-week sprints with PMs and designers, with grooming and UAT calls.',
    ],
  },
  {
    company: 'Vedantu',
    location: 'Bengaluru',
    years: '2020 – 2022',
    roles: [
      { title: 'Software Engineer 2', period: 'Apr 2021 – May 2022' },
      { title: 'Software Engineer', period: 'Sep 2020 – Mar 2021' },
    ],
    summary: 'Built the web experience for Vedantu SuperKids, the live-class programmes for young learners.',
    points: [
      'Migrated pages from EJS to Next.js and improved Core Web Vitals using Lighthouse.',
      'Introduced Jest unit testing for components.',
      'Streamlined staging and production builds, which cut deployment time.',
      'Set up event tracking (clickstream, MoEngage, GA) and Google Tag Manager so banners and ads change without code.',
      'Led and mentored a team of engineers.',
    ],
  },
  {
    company: 'Egnify Technologies',
    location: 'Hyderabad',
    years: '2019 – 2020',
    roles: [
      { title: 'Product Developer', period: 'Jul 2020 – Sep 2020' },
      { title: 'Product Developer Intern, Front End', period: 'Jul 2019 – Jun 2020' },
    ],
    summary: 'My first job, at an edtech startup where what I built went straight to production.',
    points: [
      'Built dashboards for students and educators, day-wise study plans and customisable content modules.',
      'Built live classes with Firebase chat limited to authorised users.',
      'Built a CMS for administrators to manage and publish videos, tests, practice sets, audio and games.',
      'Built a coins system that rewards students for watching lectures, and a notification system.',
    ],
  },
];

export const education = {
  years: '2016 – 2020',
  school: 'Lovely Professional University',
  location: 'Punjab',
  degree: 'B.Tech, Computer Science and Engineering',
  detail: 'CGPA 9.0 / 10',
};

/* ------------------------------------------------------------------ */
/* Stack                                                               */
/* ------------------------------------------------------------------ */

export const stack: { area: string; items: string[] }[] = [
  { area: 'Languages', items: ['TypeScript', 'JavaScript (ES6+)', 'Java', 'HTML5', 'CSS3 and Sass'] },
  {
    area: 'Frontend',
    items: ['React', 'Next.js', 'Redux', 'Tailwind CSS', 'Server-Driven UI', 'Web Vitals', 'Phaser.js', 'Capacitor'],
  },
  {
    area: 'Backend',
    items: ['Node.js', 'NestJS', 'Spring Boot', 'REST APIs', 'GraphQL', 'Apache Kafka', 'PostgreSQL'],
  },
  { area: 'Cloud and DevOps', items: ['AWS (S3, ECR)', 'Argo CD', 'CI/CD'] },
  { area: 'Testing and tooling', items: ['Jest', 'Enzyme', 'Lighthouse', 'Git', 'bit.dev'] },
  {
    area: 'Analytics and observability',
    items: ['Sentry', 'Mixpanel', 'New Relic', 'Microsoft Clarity', 'GrowthBook', 'Google Tag Manager'],
  },
  {
    area: 'Practices',
    items: ['System design', 'Code reviews', 'Incident response', 'Release gatekeeping', 'AI-assisted development'],
  },
];

/* ------------------------------------------------------------------ */
/* Recognition                                                         */
/* ------------------------------------------------------------------ */

export const awards: { title: string; from: string; detail: string }[] = [
  {
    title: 'Critical Response Award',
    from: 'slice Product Security team',
    detail: 'Security Champions, 2026',
  },
  { title: 'Powerhouse Crew', from: 'slice', detail: 'Oct – Dec 2025 and Jan – Mar 2026' },
  { title: 'Excellence Achiever', from: 'slice', detail: 'Oct – Dec 2025' },
  { title: 'First prize, Ackathon 1.0', from: 'Acko', detail: 'Company hackathon' },
];

export const awardCitation = {
  quote: 'When it was critical, your team answered. The most Critical issues fixed at slice in 2026.',
  source: 'Certificate of Security Excellence, slice Product Security team',
};

/* ------------------------------------------------------------------ */
/* How I work                                                          */
/* ------------------------------------------------------------------ */

export const approach: { title: string; text: string }[] = [
  {
    title: 'Own it end to end',
    text: 'From the first PR to production, and the on-call that comes after. The Corporate Internet Banking portal started as an empty repository; I lead it today.',
  },
  {
    title: 'Go where the problem is',
    text: 'Frontend is home. When the problem sat in Java services, a Kafka pipeline or a game engine, I worked there, including in stacks that were new to me.',
  },
  {
    title: 'Keep the product healthy',
    text: 'Performance, security, observability and disaster recovery are the parts that keep a product alive after launch. I plan for them and measure them.',
  },
  {
    title: 'Leave it easier for the next person',
    text: 'I plan sprints, review code, mentor engineers and set practices that keep releases calm. What I build comes with docs and runbooks.',
  },
];

export const nav = [
  { id: 'results', label: 'Results' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'recognition', label: 'Recognition' },
  { id: 'contact', label: 'Contact' },
] as const;
