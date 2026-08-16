export type ProjectCategory = 'Product design' | 'Web development' | 'Brand systems'

export type Project = {
  id: string
  title: string
  category: ProjectCategory
  year: string
  summary: string
  description: string
  role: string
  impact: string
  services: string[]
  cover: string
  images: { src: string; alt: string }[]
  accent: string
}

export const projectCategories: Array<ProjectCategory | 'All work'> = [
  'All work',
  'Product design',
  'Web development',
  'Brand systems',
]

export const projects: Project[] = [
  {
    id: 'northstar-finance',
    title: 'Northstar Finance',
    category: 'Product design',
    year: '2025',
    summary: 'A calmer cash-flow workspace for independent businesses.',
    description:
      'Northstar turned a dense financial dashboard into an approachable daily ritual. I mapped core workflows with business owners, designed the responsive product system, and paired with engineering to bring the reporting experience to life.',
    role: 'Product strategy, UX/UI design, design systems',
    impact: '31% faster weekly reconciliation in the first customer cohort.',
    services: ['Workflow mapping', 'Interface design', 'Prototype testing'],
    cover: 'https://picsum.photos/seed/northstar-finance-cover/1200/900',
    images: [
      { src: 'https://picsum.photos/seed/northstar-finance-dashboard/1440/960', alt: 'Northstar Finance dashboard showing monthly cash flow' },
      { src: 'https://picsum.photos/seed/northstar-finance-mobile/1440/960', alt: 'Northstar Finance mobile budget planner' },
      { src: 'https://picsum.photos/seed/northstar-finance-reporting/1440/960', alt: 'Northstar Finance reporting interface' },
    ],
    accent: 'from-primary/20 via-primary/5 to-transparent',
  },
  {
    id: 'field-notes',
    title: 'Field Notes',
    category: 'Web development',
    year: '2024',
    summary: 'An editorial platform for the people restoring urban waterways.',
    description:
      'Field Notes is a story-forward nonprofit publication that makes climate research feel personal and actionable. I led the responsive front-end build and shaped a flexible content system that helps a lean editorial team publish with confidence.',
    role: 'Front-end development, CMS architecture, accessibility',
    impact: '2.4× increase in completed article reads after launch.',
    services: ['Responsive build', 'Content components', 'Performance tuning'],
    cover: 'https://picsum.photos/seed/field-notes-cover/1200/900',
    images: [
      { src: 'https://picsum.photos/seed/field-notes-article/1440/960', alt: 'Field Notes editorial article layout' },
      { src: 'https://picsum.photos/seed/field-notes-stories/1440/960', alt: 'Field Notes stories listing page' },
      { src: 'https://picsum.photos/seed/field-notes-donate/1440/960', alt: 'Field Notes donation call to action' },
    ],
    accent: 'from-chart-2/25 via-chart-2/5 to-transparent',
  },
  {
    id: 'morrow-coffee',
    title: 'Morrow Coffee',
    category: 'Brand systems',
    year: '2024',
    summary: 'A warm, tactile identity for a neighborhood coffee ritual.',
    description:
      'Morrow needed a brand that felt considered without becoming precious. I created the identity foundation, packaging direction, and an adaptable social toolkit that carries the warmth of their in-store experience into every customer touchpoint.',
    role: 'Brand direction, identity design, art direction',
    impact: 'A 42% lift in first-month online gift card sales.',
    services: ['Visual identity', 'Packaging direction', 'Social templates'],
    cover: 'https://picsum.photos/seed/morrow-coffee-cover/1200/900',
    images: [
      { src: 'https://picsum.photos/seed/morrow-coffee-packaging/1440/960', alt: 'Morrow Coffee packaging design' },
      { src: 'https://picsum.photos/seed/morrow-coffee-menu/1440/960', alt: 'Morrow Coffee menu brand application' },
      { src: 'https://picsum.photos/seed/morrow-coffee-social/1440/960', alt: 'Morrow Coffee social media templates' },
    ],
    accent: 'from-chart-4/30 via-chart-4/5 to-transparent',
  },
  {
    id: 'luma-health',
    title: 'Luma Health',
    category: 'Product design',
    year: '2023',
    summary: 'A supportive care-planning experience for new parents.',
    description:
      'Luma Health brings appointments, questions, and recovery guidance into one reassuring space. The work focused on reducing cognitive load at stressful moments, with plain-language patterns and inclusive, mobile-first interaction design.',
    role: 'UX research, product design, prototype validation',
    impact: '18% more patients completed their post-visit care plan.',
    services: ['Research synthesis', 'Journey design', 'Usability testing'],
    cover: 'https://picsum.photos/seed/luma-health-cover/1200/900',
    images: [
      { src: 'https://picsum.photos/seed/luma-health-plan/1440/960', alt: 'Luma Health personalized care plan' },
      { src: 'https://picsum.photos/seed/luma-health-checkin/1440/960', alt: 'Luma Health health check-in flow' },
      { src: 'https://picsum.photos/seed/luma-health-support/1440/960', alt: 'Luma Health support resources page' },
    ],
    accent: 'from-chart-3/25 via-chart-3/5 to-transparent',
  },
]

export const testimonials = [
  {
    quote: 'Alex has the rare ability to make a complicated product feel obvious. Our team left every working session with focus and momentum.',
    name: 'Priya Shah',
    role: 'VP Product, Northstar Finance',
    initials: 'PS',
  },
  {
    quote: 'The new site is beautiful, fast, and genuinely easier for our team to use. Alex cared about the details that make a launch last.',
    name: 'Elliot Ramos',
    role: 'Editorial Director, Field Notes',
    initials: 'ER',
  },
  {
    quote: 'Alex translated a feeling we had in our heads into a brand people recognize from across the room.',
    name: 'Maya Chen',
    role: 'Co-founder, Morrow Coffee',
    initials: 'MC',
  },
]
