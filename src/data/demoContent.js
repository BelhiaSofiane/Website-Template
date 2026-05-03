import virginiaColdCases from './virginiaColdCases.json'

export const starterContent = {
  brand: 'Greenline Studio',
  tagline: 'Built for local businesses that need to look credible fast.',
  nav: [
    { label: 'Services', id: 'services' },
    { label: 'Process', id: 'process' },
    { label: 'Testimonials', id: 'testimonials' },
    { label: 'Contact', id: 'contact' },
  ],
  hero: {
    heading: 'A polished website that turns first-time visitors into paying customers',
    subtext:
      'We design and launch lightweight one-page websites for local businesses so you can look established, earn trust, and start getting better leads immediately.',
    cta: 'Get a Free Quote',
    secondaryCta: 'See our work',
  },
  services: [
    {
      icon: 'brand',
      title: 'Brand Identity Refresh',
      description:
        'Modern logo direction, color system, and typography that makes your business look consistent everywhere.',
    },
    {
      icon: 'web',
      title: 'Conversion-Ready Landing Page',
      description:
        'A clean one-page website structured to guide visitors from first impression to clear contact action.',
    },
    {
      icon: 'local',
      title: 'Local Search Setup',
      description:
        'Google Business Profile alignment, location messaging, and trust signals tuned for local discovery.',
    },
  ],
  process: [
    {
      step: '01',
      title: 'Book a 20-minute call',
      description:
        'We quickly learn your offer, customer type, and what success should look like in the next 30 days.',
    },
    {
      step: '02',
      title: 'Approve your page draft',
      description:
        'You get a focused draft with your value proposition, service sections, and social proof built in.',
    },
    {
      step: '03',
      title: 'Launch and start converting',
      description:
        'We publish your final page and hand over simple edit-ready content so your team can keep it fresh.',
    },
  ],
  stats: [
    { value: '120+', label: 'Local projects delivered' },
    { value: '98%', label: 'Client satisfaction score' },
    { value: '4.9/5', label: 'Average review rating' },
    { value: '3 weeks', label: 'Typical launch timeline' },
  ],
  testimonials: [
    {
      quote:
        'We used to rely only on referrals. Two weeks after launch, we started getting qualified leads directly from the website.',
      author: 'Mina Rahal',
      business: 'Mina Dental Care',
    },
    {
      quote:
        'The page finally explains what we do in plain language. People come to calls already understanding our offer.',
      author: 'Youssef Karim',
      business: 'Northside Renovations',
    },
    {
      quote:
        'Fast process, clean design, and no bloated features we did not need. Exactly what a small business wants.',
      author: 'Layla Haddad',
      business: 'Haddad Legal Support',
    },
  ],
  cta: {
    heading: 'Ready to stand out in your local market?',
    subtext:
      'Get a modern, trustworthy landing page that is easy to maintain and focused on real inquiries.',
    primary: 'Start My Project',
    secondary: 'sofianemekkibelhia@gmail.com',
  },
  footer: {
    copy: '2026 Greenline Studio',
    email: 'sofianemekkibelhia@gmail.com',
  },
}

export const standardContent = {
  brand: 'Cold Case Files',
  tagline: 'Unsolved. Unfiltered. Unforgotten.',
  nav: ['Latest', 'Cases', 'Archives', 'About'],
  hero: {
    heading: 'Every case has a story. Most of them are still waiting to be told.',
    subtext:
      'Investigative deep-dives into unsolved crimes, cold cases, and the forensic breakthroughs that changed everything.',
    cta: 'Read Latest',
  },
  cases: virginiaColdCases.cases,
  about: {
    heading: 'About Cold Case Files',
    description:
      'Cold Case Files is a frontend demo using public Virginia Open Data records to show how an editorial archive, case index, and tip intake experience could be presented for a civic information site.',
    mission: [
      'This demo presents public cold case records with restraint: clear summaries, source-aware labels, accessible layouts, and generic scene imagery instead of victim photos.',
      'The goal is to show how a multi-page React and Tailwind site can make sensitive public data easier to browse without turning it into sensational content.',
    ],
    steps: [
      {
        step: 'Step 1',
        title: 'Source Validation',
        text: 'Records are pulled from the Virginia Open Data CKAN API and normalized into a local JSON file.',
      },
      {
        step: 'Step 2',
        title: 'Content Shaping',
        text: 'Long official descriptions are condensed into readable summaries while preserving names, dates, and locations.',
      },
      {
        step: 'Step 3',
        title: 'Ethical Presentation',
        text: 'Generic scene images are used in place of scraped portraits or unlicensed sensitive media.',
      },
    ],
    stats: [
      { value: '668', label: 'Source records' },
      { value: '12', label: 'Demo cases' },
      { value: '3', label: 'Case types' },
      { value: '1', label: 'Public dataset' },
    ],
  },
  archives: {
    categories: ['All', 'Homicide', 'Missing Person', 'Unidentified Remains'],
    source: virginiaColdCases.source,
  },
  footer: {
    copy: '2026 Cold Case Files',
    email: 'tips@coldcasefiles.com',
    links: ['Privacy', 'Ethics Policy', 'Contact', 'RSS'],
  },
}

export const advancedContent = {
  brand: 'Inflection',
  tagline: 'Strategy insights for builders.',
  nav: ['Insights', 'Playbooks', 'Pricing', 'About'],
  hero: {
    heading: 'The strategy blog for founders who ship',
    subtext:
      'Data-driven playbooks, growth frameworks, and operator insights from people who have actually scaled companies. No fluff. No theory. Just what works.',
    cta: 'Read Latest',
    secondaryCta: 'Browse Playbooks',
    image: {
      src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80',
      alt: 'Startup team discussing strategy in a modern office',
    },
    metrics: [
      { label: 'New Subscribers', value: 824, prefix: '+' },
      { label: 'Playbook Downloads', value: 1942, prefix: '' },
    ],
    topTopic: 'Pricing Strategy for B2B SaaS',
  },
  insights: [
    {
      title: 'Why Your Series A Narrative Is Broken',
      category: 'Fundraising',
      readTime: '8 min',
      excerpt:
        'Most founders pitch traction. The best ones pitch inevitability. Here is the framework that closed $42M across 6 rounds.',
      image: {
        src: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80',
        alt: 'Founder presenting a fundraising deck',
      },
    },
    {
      title: 'The Retention Curve Nobody Talks About',
      category: 'Growth',
      readTime: '6 min',
      excerpt:
        'DAU/MAU is a vanity metric. The real signal is in your week-8 retention cohort. We break down why and how to fix the drop.',
      image: {
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        alt: 'Analytics dashboard with growth charts',
      },
    },
    {
      title: 'Hiring Your First 10 Engineers',
      category: 'Operations',
      readTime: '11 min',
      excerpt:
        'The difference between a founding team that ships and one that stalls comes down to how you hire engineers 4 through 10.',
      image: {
        src: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
        alt: 'Engineering team collaborating around laptops',
      },
    },
    {
      title: 'Pricing Page Teardown: 7 SaaS Companies',
      category: 'Product',
      readTime: '14 min',
      excerpt:
        'We audited the pricing pages of 7 high-growth SaaS companies. Three patterns separated the winners from the rest.',
      image: {
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        alt: 'Product strategist reviewing conversion analytics',
      },
    },
    {
      title: 'When to Kill a Feature',
      category: 'Product',
      readTime: '5 min',
      excerpt:
        'Every feature you keep is a feature you maintain. Here is a decision framework for sunsetting without angering users.',
      image: {
        src: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80',
        alt: 'Product team discussing roadmap priorities',
      },
    },
    {
      title: 'The Operator\'s Guide to Board Meetings',
      category: 'Leadership',
      readTime: '9 min',
      excerpt:
        'Board meetings should be a strategic advantage, not a quarterly chore. A tactical guide from a 3x founder.',
      image: {
        src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
        alt: 'Boardroom table prepared for a strategy meeting',
      },
    },
  ],
  playbooks: [
    {
      title: 'Zero to PMF',
      description: 'A step-by-step framework for finding product-market fit in B2B SaaS.',
      chapters: 8,
      readTime: '45 min total',
      toc: [
        'Define your ideal customer profile before feature scope',
        'Interview scripts that reveal real willingness to switch',
        'Designing onboarding around one activation moment',
        'Retention diagnostics for weeks 2 to 8',
        'Pricing experiments for early-stage confidence',
      ],
    },
    {
      title: 'Scaling Revenue Ops',
      description: 'How to build a revenue engine that grows without adding headcount linearly.',
      chapters: 6,
      readTime: '32 min total',
      toc: [
        'Map your funnel with one owner per conversion stage',
        'Build an SLA between sales and customer success',
        'Lead scoring rules that sales teams trust',
        'Revenue forecasting using pipeline health signals',
        'Weekly reporting cadence for fast decision loops',
      ],
    },
    {
      title: 'The Technical Co-Founder Playbook',
      description: 'Architecture, hiring, and tech debt decisions for CTOs at seed-to-Series-B companies.',
      chapters: 10,
      readTime: '55 min total',
      toc: [
        'Set architecture principles before the first rewrite',
        'Hiring sequence for engineers 1 through 10',
        'Delivery standards that keep velocity predictable',
        'Technical debt triage with business impact scoring',
        'Incident communication playbook for leadership teams',
      ],
    },
  ],
  pricing: [
    {
      name: 'Reader',
      price: 'Free',
      yearlyPrice: 'Free',
      period: '',
      description: 'Access to all published insights and community discussions.',
      features: ['All published articles', 'Weekly newsletter', 'Community access', 'RSS feed'],
      highlighted: false,
    },
    {
      name: 'Operator',
      price: '$19',
      yearlyPrice: '$190',
      period: '/month',
      description: 'Full playbooks, templates, and early access to new frameworks.',
      features: [
        'Everything in Reader',
        'Full playbook library',
        'Downloadable templates',
        'Early access to new content',
        'Quarterly founder roundtable',
        'Private Slack channel',
      ],
      highlighted: true,
    },
    {
      name: 'Team',
      price: '$49',
      yearlyPrice: '$490',
      period: '/month',
      description: 'For leadership teams building strategy together.',
      features: [
        'Everything in Operator',
        'Up to 10 seats',
        'Team annotations',
        'Shared reading lists',
        'Priority support',
        'Custom onboarding call',
      ],
      highlighted: false,
    },
  ],
  testimonials: [
    {
      quote:
        'Inflection\'s PMF playbook changed how we think about validation. We pivoted faster and found traction within 6 weeks.',
      author: 'Mara Johansson',
      role: 'CEO, Stackline',
    },
    {
      quote:
        'The fundraising framework alone was worth a year of Operator access. Clear, tactical, no fluff.',
      author: 'Daniel Kwon',
      role: 'Founder, Meridian AI',
    },
    {
      quote:
        'We send the weekly digest to our entire leadership team. It is the most consistently useful content we subscribe to.',
      author: 'Aisha Bello',
      role: 'COO, Relay Commerce',
    },
  ],
  footer: {
    copy: '2026 Inflection Media, Inc.',
    email: 'hello@inflection.blog',
    links: ['Privacy', 'Terms', 'RSS', 'Twitter'],
  },
}
