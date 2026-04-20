// Preferred public contact email — kept in one place so we can't drift
// between pages. Update here to change it everywhere.
export const contactEmail = 'work.with.igris@gmail.com'

// Canonical site URL used for SEO (Open Graph, Twitter cards, canonical link).
// Override at build time with `VITE_SITE_URL` for preview/staging deploys.
export const siteUrl =
  (import.meta.env && import.meta.env.VITE_SITE_URL) ||
  'https://aaryandev.dev'

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
]

export const skills = [
  {
    title: 'Creative Frontend Engineering',
    level: 95,
    description:
      'Building immersive interfaces with React, motion systems, and thoughtful interaction design.',
  },
  {
    title: '3D Web Experiences',
    level: 90,
    description:
      'Designing performant Three.js scenes with interactive camera behavior and optimized rendering.',
  },
  {
    title: 'Animation Direction',
    level: 92,
    description:
      'Crafting layered micro-interactions and timeline-based motion using GSAP and Framer Motion.',
  },
  {
    title: 'Accessibility and Performance',
    level: 88,
    description:
      'Balancing visual ambition with semantic HTML, reduced-motion support, and lightweight bundles.',
  },
]

export const projects = [
  {
    slug: 'nebula-commerce',
    category: 'Web Platform',
    title: 'Nebula Commerce',
    year: '2026',
    role: 'Lead Frontend Engineer',
    summary:
      'Headless commerce platform with immersive product previews and conversion-focused journeys.',
    description:
      'Nebula Commerce is a premium storefront experience blending product storytelling, real-time personalization, and fast checkout performance.',
    gradient:
      'linear-gradient(135deg, rgba(16,26,52,1) 0%, rgba(20,62,92,1) 40%, rgba(43,228,210,0.92) 100%)',
    tech: ['React', 'Three.js', 'GSAP', 'Node.js', 'Stripe'],
    impact: ['+34% conversion lift', '42% lower bounce rate', 'Lighthouse score 95+'],
    features: [
      '3D product spotlight module',
      'Dynamic recommendation rails',
      'Analytics-driven onboarding experiments',
    ],
    links: {
      live: 'https://example.com',
      repo: 'https://github.com',
    },
  },
  {
    slug: 'pulse-analytics',
    category: 'SaaS Dashboard',
    title: 'Pulse Analytics Suite',
    year: '2025',
    role: 'Senior Full-Stack Developer',
    summary:
      'Data-heavy analytics dashboard with animated storytelling and live collaboration tools.',
    description:
      'Pulse turns dense operational data into intuitive visuals with motion-guided focus states and modular reporting workspaces.',
    gradient:
      'linear-gradient(135deg, rgba(20,18,55,1) 0%, rgba(76,44,110,1) 35%, rgba(235,177,86,0.9) 100%)',
    tech: ['React', 'TypeScript', 'Framer Motion', 'GSAP', 'WebSockets'],
    impact: ['Used by 120+ teams', '-58% time-to-insight', '99.95% realtime uptime'],
    features: [
      'Animated drill-down reports',
      'Live annotation and comments',
      'Context-aware alerting system',
    ],
    links: {
      live: 'https://example.com',
      repo: 'https://github.com',
    },
  },
  {
    slug: 'atlas-labs',
    category: 'Brand Experience',
    title: 'Atlas Labs Portfolio',
    year: '2024',
    role: 'UI Engineer and Designer',
    summary:
      'Immersive agency site with cinematic transitions, custom cursor behavior, and motion-led navigation.',
    description:
      'Atlas Labs blends narrative scrolling, dynamic layouts, and tactile interactions to spotlight product case studies.',
    gradient:
      'linear-gradient(135deg, rgba(8,27,35,1) 0%, rgba(23,67,75,1) 42%, rgba(121,255,224,0.92) 100%)',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'GSAP'],
    impact: ['Award shortlist mention', '2.8x session duration', '+61% inbound leads'],
    features: [
      'Custom cursor and hover choreography',
      'Scene-based storytelling sections',
      'Reusable glassmorphism component kit',
    ],
    links: {
      live: 'https://example.com',
      repo: 'https://github.com',
    },
  },
]

export const timeline = [
  {
    period: '2024 - Present',
    title: 'Senior Frontend Engineer',
    company: 'Fluxline Studio',
    description:
      'Leading architecture for premium web experiences and mentoring engineers on animation and performance strategies.',
  },
  {
    period: '2022 - 2024',
    title: 'Full-Stack Developer',
    company: 'Northgrid Systems',
    description:
      'Built cloud-based product workflows, reusable design primitives, and scalable API integrations.',
  },
  {
    period: '2020 - 2022',
    title: 'Frontend Developer',
    company: 'Independent and Contract',
    description:
      'Delivered high-conversion marketing sites and internal tools with strong accessibility and UX quality.',
  },
]

export const aboutJourney = [
  {
    year: '2020',
    title: 'Started Product-Focused Freelancing',
    description:
      'Built polished frontend systems for startups and agencies, focusing on usability and conversion.',
  },
  {
    year: '2022',
    title: 'Scaled Full-Stack Delivery',
    description:
      'Led end-to-end product modules with frontend architecture, API integration, and performance tuning.',
  },
  {
    year: '2024',
    title: 'Senior Frontend Leadership',
    description:
      'Owned design-to-production pipelines for animation-rich interfaces with measurable business outcomes.',
  },
]

export const techStackGroups = [
  {
    title: 'Frontend Core',
    progress: 95,
    tools: ['React', 'Vite', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Motion and Interaction',
    progress: 92,
    tools: ['GSAP', 'Framer Motion', 'Lenis Patterns', 'Lottie'],
  },
  {
    title: '3D and Graphics',
    progress: 88,
    tools: ['Three.js', '@react-three/fiber', 'GLSL Basics', 'Blender Handoff'],
  },
  {
    title: 'Delivery and Quality',
    progress: 90,
    tools: ['Lighthouse', 'Accessibility Audits', 'CI/CD', 'Playwright'],
  },
]

export const education = [
  {
    period: '2017 - 2021',
    title: 'B.Tech in Computer Science',
    institution: 'Institute of Technology',
    description:
      'Specialized in software engineering, data structures, and human-computer interaction.',
  },
  {
    period: '2022 - 2024',
    title: 'Advanced UI and Motion Design',
    institution: 'Independent Cohorts and Workshops',
    description:
      'Focused on animation systems, interaction psychology, and design-engineering collaboration.',
  },
]

export const achievements = [
  'Delivered 40+ premium web experiences across product and marketing teams.',
  'Maintained 95+ Lighthouse scores on performance-focused launches.',
  'Mentored junior developers on motion architecture and accessible UI patterns.',
]

export const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/69Igris',
    handle: '@69Igris',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/aaryan-yadav-272b8a315/',
    handle: '/in/aaryan-yadav-272b8a315',
  },
  {
    label: 'X',
    href: 'https://x.com/Work_with_Igris',
    handle: '@Work_with_Igris',
  },
]