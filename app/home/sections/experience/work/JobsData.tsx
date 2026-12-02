export type Job = {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
  skills: string[];
};

export const jobsData: Job[] = [
  {
    id: 5,
    role: 'Frontend Developer (Angular) — Workflow Systems',
    company: 'BNP Paribas Bank Polska',
    period: 'Sep 2026 — Present',
    description: `
    — Reduced frontend application bundle size by 85% (16.2MB to 2.5MB) and decreased build time by 50% by upgrading Angular from v17 to v21, removing unused libraries and migrating bundler from Webpack to esbuild + Vite.
    — Identified and addressed 6000+ problems with frontend application code by creating strict, banking-grade ESLint config (JS/TS/Angular/RxJS rules).
    — Planned and executed modernization of deprecated Angular mechanisms in three frontend projects: migrated to standalone components, signal inputs/outputs/viewchilds, inject functions and functional interceptors/resolvers/guards.
    — Modernized testing infrastructure by migrating from Jasmine/Karma to Vitest.`,
    skills: [
      'Angular',
      'TypeScript',
      'Vitest',
      'HTML',
      'SCSS',
      'Bootstrap',
      'PrimeNG',
    ],
  },
  {
    id: 4,
    role: 'Co-Founder',
    company: 'wyszczaj.to',
    period: 'Oct 2025 — Present',
    description: `
    — Shipping community-driven map of public toilets and emergency spots called “bushes” in Poland. Built web application that currently helps 1,000+ people every month.
    — Developing product end-to-end, responsible for UI/UX design, full-stack development, infrastructure, marketing and direction planning. 
    — Expanding product visibility in social media (LinkedIn, Instagram, Facebook, TikTok) by preparing eye-catching and community-engaging content. 
    — Designing product-related visuals, including logo and stickers, to strengthen brand identity and support promotion.
    — Taking part in code reviews, product discussions and sprint planning.`,
    skills: ['TypeScript', 'Astro', 'NestJS', 'HTML', 'Tailwind', 'DaisyUI'],
  },
  {
    id: 3,
    role: 'Frontend Developer (Angular) — Cybersecurity Systems',
    company: 'Erste Bank Polska',
    period: 'Apr 2026 — Aug 2026',
    description: `— Owned the entire frontend of key banking cybersecurity application by working as the only Frontend Engineer.
      — Contributed to bank rebranding: completely redesigned application UI to replace Santander design and align Erste brand identity. Upgraded Angular Material v2 to v3 and improved UX by refreshing components.
      — Applied strict, banking-grade tsconfig.json configuration to enhance code security and eliminate potential bug occurrences early at the code creation stage.`,
    skills: [
      'Angular',
      'TypeScript',
      'Vitest',
      'Jasmine',
      'Karma',
      'HTML',
      'SCSS',
      'Linux',
      'Kibana',
    ],
  },
  {
    id: 2,
    role: 'Frontend Developer (Angular) — Cybersecurity Systems',
    company: 'Santander Bank Polska',
    period: 'Jul 2025 — Mar 2026',
    description: `— Developed and enhanced frontend features for key banking cybersecurity application.
      — Proactively collaborated with users (cybersecurity analysts) to propose UI enhancements that simplify complex tasks and improve operational efficiency. Gained end-to-end ownership mindset to meet feature delivery deadlines and exact business criteria.
      — Reduced frontend error and bug occurrences from 100+ per day to zero, through deep log analysis and root cause identification with Kibana — significantly improved platform stability, security and user experience. Gained proactive monitoring habit to identify potential issues before they impact users.
      — Successfully launched frontend test CI pipeline for the first time in project history. Modernized testing infrastructure by migrating from Jasmine/Karma to Vitest.
      — Was responsible for frontend of one of the biggest modules in application — refactored legacy code, created new versions of audit-related forms and improved UI components used by auditors. 
      — Contributed to multi-version Angular upgrade from v9 to v21. Executed multiple large-scale migrations, including transition from NgModules to Standalone Components and from class to functional resolvers/interceptors.
      — Identified and refactored legacy application components, resulting in better UX, performance and maintainability.`,
    skills: [
      'Angular',
      'TypeScript',
      'Vitest',
      'Jasmine',
      'Karma',
      'HTML',
      'SCSS',
      'Linux',
      'Kibana',
    ],
  },
  {
    id: 1,
    role: 'Apprentice Frontend Developer',
    company: 'Grupa ABS',
    period: 'Mar 2022',
    description: `— Developed responsive frontend solutions for podarujkarte.pl platform with strong focus on user experience and high-quality cards design to increase customers satisfaction, opportunities for purchases and platform usability.
      — Supported business expansion of wciagnij.to portal through data scrapping, market analysis and building restaurant database leading to platform growth in the region of Cracow.
      — Consistently designed and delivered high-quality frontend solutions (HTML5, CSS3, Bootstrap, JavaScript) within established deadlines.
      — Cooperated with other apprentices on programming and business-oriented tasks, including code reviews, knowledge sharing and support in implementation.
      — Enhanced proficiency in frontend technologies through code reviews and platforms like freeCodeCamp, Flexbox Froggy, Grid Garden or Frontend Mentor resulting in improved code quality and more reliable project delivery.
      — Launched and maintained personal blog with WordPress CMS, taking first step in building online presence. Learnt from more experienced colleagues about personal brand in IT industry.
      — Performed manual testing of mobile applications to identify bugs and search opportunities for optimizations.`,
    skills: ['JavaScript', 'HTML', 'CSS', 'Bootstrap', 'WordPress'],
  },
];
