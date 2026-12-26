export type MascotType = 'orb' | 'cone' | 'block' | 'can' | 'pixel' | 'loop';
export type CustomShape = 'circle' | 'square' | 'triangle' | 'capsule' | 'diamond' | 'ring';
export type CustomEyes = 'dots' | 'happy' | 'sleepy' | 'wink' | 'stars';
export type ProjectKind = 'nova' | 'lumen' | 'orbit' | 'kite' | 'pulse' | 'harbor';

export interface NavItem {
  id: string;
  label: string;
  blurb: string;
  icon: MascotType;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface ProjectHighlight {
  title: string;
  text: string;
}

export interface Project {
  slug: string;
  name: string;
  kind: ProjectKind;
  category: string;
  year: string;
  role: string;
  timeline: string;
  platform: string;
  accent: string;
  accent2: string;
  tint: string;
  tagline: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  services: string[];
  stack: string[];
  highlights: ProjectHighlight[];
}

export interface CraftChapter {
  id: string;
  mascot: MascotType;
  name: string;
  word: string;
  tagline: string;
  taglineMuted: string;
  description: string;
  tags: [string, string, string];
  color: string;
  soft: string;
  projectSlug: string;
  projectLabel: string;
}

export interface IdeaChip {
  label: string;
  color: string;
  shape: 'circle' | 'square' | 'triangle' | 'diamond';
}

export interface ProcessPhase {
  id: string;
  short: string;
  title: string;
  note: string;
}

export interface FilmAct {
  id: string;
  kind: 'scene' | 'stat';
  icon: MascotType;
  title?: string;
  titleLines?: string[];
  subtitle?: string;
  stat?: string;
  statLines?: string[];
  color: string;
  soft: string;
  scene: 'plan' | 'build' | 'qa' | 'stat';
}

export interface MemoryExchange {
  prompt: string;
  reply: string;
  chip: string;
  chipColor: string;
}

export interface StackGroup {
  id: string;
  title: string;
  subtitle: string;
  color: string;
  icon: 'spark' | 'code' | 'key';
  tools: string[];
  note: string;
}

export type ServiceIcon = 'code' | 'spark' | 'gauge';

export interface ServicePlan {
  id: string;
  name: string;
  kicker: string;
  description: string;
  features: string[];
  cta: string;
  inquiryType: string;
  icon: ServiceIcon;
  featured?: boolean;
  badge?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LegalPage {
  slug: string;
  eyebrow: string;
  title: string;
  lead: string;
  updated: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
}

export const site = {
  name: 'Hexoda',
  owner: 'Ridho Aulia',
  role: 'Full Stack Developer',
  enthusiast: 'Tech & AI Enthusiast',
  email: 'ridhoauliama97@gmail.com',
  availability: 'Available for new projects',
  replyTime: 'Replies within one working day',
  seoTitle: 'Hexoda — Full Stack Developer & Tech & AI Enthusiast',
  seoDescription:
    'Ridho Aulia (Hexoda) is a Full Stack Developer and Tech & AI Enthusiast who builds fast, reliable web products — from polished interfaces and APIs to practical AI features.',
  hero: {
    badge: 'Available for new projects',
    badgeTail: 'Full Stack · AI · Product',
    line1: 'I build full-stack',
    line2: 'products that move.',
    sub: "I'm Ridho, a Full Stack Developer and Tech & AI Enthusiast. I turn ideas into fast, reliable web products — from polished interfaces and solid APIs to practical AI features that actually help people.",
    placeholder: 'you@company.com',
    primaryCta: 'Start a project',
    secondaryCta: 'See selected work',
    note: 'Currently booking new projects · Replies within 24h',
  },
  footerBlurb:
    'Full Stack Developer & Tech & AI Enthusiast. I design and build fast, reliable web products — from clean interfaces and APIs to practical AI features that people love to use.',
};

export const navItems: NavItem[] = [
  { id: 'work', label: 'Work', blurb: 'Six disciplines, one developer', icon: 'pixel' },
  { id: 'process', label: 'Process', blurb: 'From first hello to launch', icon: 'block' },
  { id: 'services', label: 'Services', blurb: 'Ways I can help you ship', icon: 'can' },
  { id: 'faq', label: 'FAQ', blurb: 'Questions, answered', icon: 'loop' },
];

export const socials: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/ridhoauliama97' },
  { label: 'LinkedIn', href: 'https://id.linkedin.com/in/ridhoauliama97' },
];

export const projects: Project[] = [
  {
    slug: 'nova',
    name: 'Nova',
    kind: 'nova',
    category: 'SaaS · Product analytics',
    year: '2026',
    role: 'Product design & frontend',
    timeline: '6 weeks',
    platform: 'Web app',
    accent: '#4A9BFF',
    accent2: '#2533FF',
    tint: '#EEF4FF',
    tagline: 'A calm analytics workspace that turns noisy product data into a weekly decision.',
    summary:
      'Nova replaces the wall-of-charts dashboard with one clear weekly brief. Product teams see what changed, why it matters and what to do next — then drill into the numbers only when they want to.',
    challenge:
      'Nova’s early users had plenty of data and very little clarity. Every metric lived somewhere, but Monday reviews still started with twenty minutes of tab-hopping. The product needed to feel less like a control room and more like a sharp teammate.',
    approach:
      'I started with the weekly review itself: one narrative brief, three headline signals and a short list of suggested actions, each linked back to the live chart. The interface is built from a small token-driven system, with motion used only to explain change. Under the hood, a typed React frontend sits on a fast aggregation layer so every view loads in under a second.',
    outcome:
      'The result is a workspace teams actually open on Monday morning: one screen to understand the week, and a clean path from headline to raw data whenever someone wants to go deeper.',
    services: ['Product strategy', 'Interface design', 'Design system', 'React frontend'],
    stack: ['React', 'TypeScript', 'D3', 'Postgres', 'Vite'],
    highlights: [
      {
        title: 'A weekly brief, not a wall of charts',
        text: 'Three prioritized signals, plain-language summaries and suggested next steps replace the usual dashboard scavenger hunt.',
      },
      {
        title: 'Drill down without losing context',
        text: 'Every headline opens an in-place chart with annotations, segments and export — no page reloads, no lost filters.',
      },
      {
        title: 'A design system built to grow',
        text: 'Tokens, chart primitives and accessible components give the team a shared language for every new screen.',
      },
    ],
  },
  {
    slug: 'lumen',
    name: 'Lumen',
    kind: 'lumen',
    category: 'Creative · WebGL experience',
    year: '2026',
    role: 'Creative direction & development',
    timeline: '5 weeks',
    platform: 'Immersive website',
    accent: '#1FD68E',
    accent2: '#0E9F7A',
    tint: '#EBFBF4',
    tagline: 'A spatial portfolio for an architecture studio — a website that feels like walking through the work.',
    summary:
      'Lumen turns a static architecture portfolio into a slow, cinematic walkthrough. Each project is a room of light, material and scale that visitors can explore without ever fighting a control scheme.',
    challenge:
      'The studio’s buildings are all about light and threshold. A conventional image grid flattened them into thumbnails. The new site had to carry that sense of space while staying quick to load and effortless on a phone.',
    approach:
      'I designed a restrained editorial layer around a single WebGL canvas: scroll moves the camera through a sequence of gallery spaces, while generous typography and annotated drawings anchor each project in facts. Geometry and textures stream in progressively, a lighter 2D path handles touch devices and reduced-motion visitors, and every scene respects a strict performance budget.',
    outcome:
      'Visitors now spend their first minute exploring rather than skimming. The site gives the studio a distinctive point of view and a flexible stage for every new building.',
    services: ['Creative direction', 'Art direction', 'Three.js development', 'Motion design'],
    stack: ['Three.js', 'GLSL', 'React', 'GSAP', 'Vite'],
    highlights: [
      {
        title: 'A scroll that feels like walking',
        text: 'A hand-tuned camera path with eased stops lets each space unfold at the pace of the visitor.',
      },
      {
        title: 'Editorial clarity over spectacle',
        text: 'Large type, drawings and project facts stay readable and are never buried under the 3D scene.',
      },
      {
        title: 'Fast, graceful on every device',
        text: 'Progressive loading, a 2D fallback and reduced-motion support keep the experience inclusive and quick.',
      },
    ],
  },
  {
    slug: 'orbit',
    name: 'Orbit',
    kind: 'orbit',
    category: 'AI · Research notebook',
    year: '2025',
    role: 'Product design & full-stack build',
    timeline: '8 weeks',
    platform: 'Web app',
    accent: '#B18AFF',
    accent2: '#7C4DE8',
    tint: '#F5F0FF',
    tagline: 'An AI research notebook that shows its work — every summary stays linked to its sources.',
    summary:
      'Orbit helps researchers and strategists collect scattered notes, ask questions across them and keep every claim anchored to a source. It feels like a quiet reading room, not a chatbot with a search box.',
    challenge:
      'Research tools either lock knowledge inside linear documents or hand back confident answers with no provenance. Orbit needed the speed of AI without asking people to simply trust the output.',
    approach:
      'I designed around the source: notes, highlights and PDFs form a visual map, and every generated summary carries inline citations back to the exact passage. The reading view stays typographic and uncluttered, while a lightweight graph view reveals themes and gaps. The build pairs a React frontend with streaming responses, background ingestion and careful loading states.',
    outcome:
      'Orbit makes synthesis feel accountable. Users can move from a messy pile of reading to a cited brief in an afternoon, and still see exactly where each idea came from.',
    services: ['Product strategy', 'UX & interface design', 'Frontend architecture', 'AI integration'],
    stack: ['React', 'TypeScript', 'Node', 'Postgres', 'pgvector'],
    highlights: [
      {
        title: 'Every answer cites its source',
        text: 'Inline references link to the exact highlighted passage, so a summary is a starting point for reading — never a dead end.',
      },
      {
        title: 'Notes that connect themselves',
        text: 'A calm graph view surfaces recurring themes and overlooked links between projects without turning into spaghetti.',
      },
      {
        title: 'Streaming that feels instant',
        text: 'Progressive responses, optimistic saves and thoughtful skeletons keep the workspace responsive while the model thinks.',
      },
    ],
  },
  {
    slug: 'kite',
    name: 'Kite',
    kind: 'kite',
    category: 'Commerce · Headless storefront',
    year: '2025',
    role: 'Design & full-stack development',
    timeline: '7 weeks',
    platform: 'Headless commerce',
    accent: '#FF5A3C',
    accent2: '#F03B6C',
    tint: '#FFF1EC',
    tagline: 'A headless storefront for independent labels — editorial storytelling with big-brand speed.',
    summary:
      'Kite gives small product labels a storefront that feels like a magazine and checks out like a utility. Products are presented with room to breathe, and the path from discovery to cart is three taps or fewer.',
    challenge:
      'Independent labels were choosing between rigid templates that flattened their identity and custom builds they could not maintain. They needed a storefront they could edit weekly, fast enough to convert on mobile.',
    approach:
      'The design borrows editorial pacing — full-bleed features, pull quotes, close-up crops — and pairs it with a focused product page that keeps price, variants and shipping visible. A component-based CMS lets the team compose new drops without a developer, while edge caching, image optimization and an optimistic cart keep the storefront quick.',
    outcome:
      'Kite turns shopping into browsing. Each label gets a distinct voice without giving up speed, accessibility or control over the storefront.',
    services: ['Art direction', 'Storefront design', 'Headless frontend', 'CMS architecture'],
    stack: ['Next.js', 'TypeScript', 'Shopify API', 'Sanity', 'Vercel'],
    highlights: [
      {
        title: 'Editorial pages that still sell',
        text: 'Lookbook layouts, product spotlights and stories sit alongside clear paths to add to cart or explore a collection.',
      },
      {
        title: 'A product page built for decisions',
        text: 'Variant selection, delivery estimates and honest stock states stay visible and keyboard-friendly on every screen.',
      },
      {
        title: 'A CMS the team actually uses',
        text: 'Modular page sections and guarded previews mean new drops ship without touching code or breaking layout.',
      },
    ],
  },
  {
    slug: 'pulse',
    name: 'Pulse',
    kind: 'pulse',
    category: 'Design system · Open source',
    year: '2025',
    role: 'Design systems & frontend',
    timeline: 'Ongoing',
    platform: 'Library & docs',
    accent: '#FF8AD8',
    accent2: '#D63FA8',
    tint: '#FFF0FA',
    tagline: 'A multi-brand design system that keeps design and code speaking the same language.',
    summary:
      'Pulse is a token-driven component library and documentation site built for product teams running several brands on one codebase. Change a theme once and every screen follows.',
    challenge:
      'Four product teams had four sets of buttons, forms and spacing decisions. Small brand tweaks turned into week-long sweeps, and accessibility fixes rarely reached every surface.',
    approach:
      'I audited the interfaces, distilled them into a three-tier token model and rebuilt the core primitives with accessible behaviour baked in. Docs are generated from the same source as the code, with live playgrounds and usage guidance. Theming happens at the token layer, so a campaign or sub-brand can take on a new look without forking components.',
    outcome:
      'Design and engineering now share one source of truth. New screens start from proven parts, and accessibility improvements ship everywhere at once.',
    services: ['Design system audit', 'Token architecture', 'Component engineering', 'Documentation'],
    stack: ['React', 'TypeScript', 'Storybook', 'Style Dictionary', 'Radix'],
    highlights: [
      {
        title: 'Tokens from Figma to production',
        text: 'One pipeline turns design variables into typed CSS, Tailwind and React Native outputs with a single command.',
      },
      {
        title: 'Accessible by default',
        text: 'Focus management, labelling and contrast are handled in the primitives, not left to every consuming team.',
      },
      {
        title: 'Docs people want to read',
        text: 'Live examples, do-and-don’t guidance and copy-ready snippets make the right choice the easy choice.',
      },
    ],
  },
  {
    slug: 'harbor',
    name: 'Harbor',
    kind: 'harbor',
    category: 'Travel · Booking platform',
    year: '2024',
    role: 'Product design & QA lead',
    timeline: '9 weeks',
    platform: 'Web & mobile web',
    accent: '#FFD43B',
    accent2: '#F29B1D',
    tint: '#FFF9E3',
    tagline: 'A booking experience for boutique stays that makes planning feel like part of the holiday.',
    summary:
      'Harbor is a map-first booking flow for independent coastal stays. Transparent pricing, real availability and a three-step checkout replace the usual comparison-site anxiety.',
    challenge:
      'Boutique properties were losing direct bookings to larger travel platforms because their own sites buried availability and surprised guests with fees. Harbor needed to make direct booking the calmer, clearer choice.',
    approach:
      'I shaped a discovery experience around place rather than filters: an editorial map, short property films and a date strip that shows real availability at a glance. The booking flow fits in three steps with the full price visible from the first tap. I also wrote the QA plan and tested 40+ device and assistive-technology combinations before launch.',
    outcome:
      'Planning a stay now feels like browsing a beautifully made guidebook — one that happens to answer every practical question before a guest has to ask.',
    services: ['UX research', 'Interface design', 'Design system', 'QA & accessibility'],
    stack: ['React', 'TypeScript', 'Mapbox', 'Stripe', 'Playwright'],
    highlights: [
      {
        title: 'A map that tells a story',
        text: 'Properties sit inside a hand-crafted editorial map, with nearby walks, cafés and seasons woven into discovery.',
      },
      {
        title: 'Three steps, no surprises',
        text: 'Dates, room and total price stay visible through checkout, with clear cancellation terms at every step.',
      },
      {
        title: 'Tested where it counts',
        text: 'Keyboard-only passes, screen-reader checks, reduced-motion states and slow-network runs were part of every release.',
      },
    ],
  },
];

export const projectBySlug = (slug: string): Project | undefined => projects.find((project) => project.slug === slug);

export const crafts: CraftChapter[] = [
  {
    id: 'strategy',
    mascot: 'orb',
    name: 'Strategy',
    word: 'Strategy',
    tagline: 'Asks the better question.',
    taglineMuted: 'Before writing a line of code.',
    description: 'I map the real problem, the people it serves and the smallest thing worth shipping first — then turn it into a clear scope and roadmap.',
    tags: ['Scope', 'User flows', 'Roadmap'],
    color: '#B18AFF',
    soft: '#EDE2FF',
    projectSlug: 'orbit',
    projectLabel: 'Orbit case study',
  },
  {
    id: 'design',
    mascot: 'cone',
    name: 'Design',
    word: 'Design',
    tagline: 'Points at what matters.',
    taglineMuted: 'Then makes it impossible to miss.',
    description: 'Interface design with clean systems, confident type and motion that always earns its place.',
    tags: ['UI/UX', 'Design systems', 'Prototyping'],
    color: '#1FD68E',
    soft: '#D6F8EA',
    projectSlug: 'pulse',
    projectLabel: 'Pulse case study',
  },
  {
    id: 'frontend',
    mascot: 'block',
    name: 'Frontend',
    word: 'Frontend',
    tagline: 'Ships the real thing.',
    taglineMuted: 'Fast, accessible, pixel-faithful.',
    description: 'React and TypeScript engineering that feels instant, reads clearly and holds up on every screen.',
    tags: ['React', 'TypeScript', 'Next.js'],
    color: '#4A9BFF',
    soft: '#DBEBFF',
    projectSlug: 'nova',
    projectLabel: 'Nova case study',
  },
  {
    id: 'backend',
    mascot: 'can',
    name: 'Backend',
    word: 'Backend',
    tagline: 'Keeps it all running.',
    taglineMuted: 'Clean APIs, solid data, zero drama.',
    description: 'APIs, databases, auth and integrations built to stay fast and reliable as the product grows — with AI features wired in where they add real value.',
    tags: ['Node.js', 'Postgres', 'AI APIs'],
    color: '#FF5A3C',
    soft: '#FFE1D8',
    projectSlug: 'kite',
    projectLabel: 'Kite case study',
  },
  {
    id: 'creative',
    mascot: 'pixel',
    name: 'Creative',
    word: 'Creative',
    tagline: 'Draws the impossible.',
    taglineMuted: 'Then makes it run at 60fps.',
    description: 'Interactive touches, WebGL scenes and thoughtful motion that make a product feel alive — never heavy, always intentional.',
    tags: ['Three.js', 'GSAP', 'Canvas'],
    color: '#FF8AD8',
    soft: '#FFE0F4',
    projectSlug: 'lumen',
    projectLabel: 'Lumen case study',
  },
  {
    id: 'launch',
    mascot: 'loop',
    name: 'Launch',
    word: 'Launch',
    tagline: 'Checks every edge case.',
    taglineMuted: 'So launch day feels boring.',
    description: 'Testing, accessibility, analytics and deployment polish until the whole thing simply feels effortless.',
    tags: ['QA', 'Accessibility', 'Deploy'],
    color: '#FFD43B',
    soft: '#FFF0BE',
    projectSlug: 'harbor',
    projectLabel: 'Harbor case study',
  },
];

export const customShapes: { id: CustomShape; label: string }[] = [
  { id: 'circle', label: 'Circle' },
  { id: 'square', label: 'Square' },
  { id: 'triangle', label: 'Triangle' },
  { id: 'capsule', label: 'Capsule' },
  { id: 'diamond', label: 'Diamond' },
  { id: 'ring', label: 'Ring' },
];

export const customColors: { id: string; label: string; value: string; soft: string }[] = [
  { id: 'violet', label: 'Violet', value: '#B18AFF', soft: '#D9C2FF' },
  { id: 'blue', label: 'Blue', value: '#4A9BFF', soft: '#8EC5FF' },
  { id: 'mint', label: 'Mint', value: '#1FD68E', soft: '#7BE8B9' },
  { id: 'coral', label: 'Coral', value: '#FF5A3C', soft: '#FF9A7C' },
  { id: 'sun', label: 'Sun', value: '#FFD43B', soft: '#FFE37A' },
  { id: 'pink', label: 'Pink', value: '#FF8AD8', soft: '#FFB2E5' },
  { id: 'paper', label: 'Paper', value: '#FFFFFF', soft: '#DADCE5' },
];

export const customEyes: { id: CustomEyes; label: string }[] = [
  { id: 'dots', label: 'Curious' },
  { id: 'happy', label: 'Happy' },
  { id: 'sleepy', label: 'Dreamy' },
  { id: 'wink', label: 'Cheeky' },
  { id: 'stars', label: 'Starry' },
];

export const ideaChips: IdeaChip[] = [
  { label: 'Launch a SaaS MVP', color: '#4A9BFF', shape: 'square' },
  { label: 'Build an AI-powered app', color: '#FF5A3C', shape: 'square' },
  { label: 'Design a 3D landing page', color: '#FF8AD8', shape: 'diamond' },
  { label: 'Automate a manual workflow', color: '#FFD43B', shape: 'diamond' },
  { label: 'Rebuild a clunky dashboard', color: '#4A9BFF', shape: 'circle' },
  { label: 'Build a design system', color: '#B18AFF', shape: 'circle' },
  { label: 'Make my site feel alive', color: '#1FD68E', shape: 'triangle' },
  { label: 'Polish a checkout flow', color: '#1FD68E', shape: 'circle' },
  { label: 'Connect an API or CMS', color: '#FF5A3C', shape: 'diamond' },
  { label: 'Make it accessible', color: '#B18AFF', shape: 'square' },
  { label: 'Prototype a wild idea', color: '#FF8AD8', shape: 'triangle' },
  { label: 'Rescue a rushed launch', color: '#FFD43B', shape: 'triangle' },
];

export const processPhases: ProcessPhase[] = [
  { id: 'scope', short: 'Scope', title: 'Start with the real goal', note: 'One sharp brief, not a 40-page deck.' },
  { id: 'blueprint', short: 'Blueprint', title: 'Turn it into a clear plan', note: 'Every phase, decision and unknown on one page.' },
  { id: 'build', short: 'Build', title: 'Design and code together', note: 'You see working software every week.' },
  { id: 'launch', short: 'Launch', title: 'Polish, test, hand over', note: 'No loose ends, no mystery files.' },
];

export const filmActs: FilmAct[] = [
  {
    id: 'plan',
    kind: 'scene',
    icon: 'cone',
    titleLines: ['One partner', 'runs the', 'project.'],
    subtitle: 'I plan the work, make the calls and keep every part of the build moving — with no account managers in between.',
    color: '#1FD68E',
    soft: '#D6F8EA',
    scene: 'plan',
  },
  {
    id: 'build',
    kind: 'scene',
    icon: 'pixel',
    titleLines: ['Design and', 'code share', 'one brain.'],
    subtitle: 'No handoff files. What I design is what I build — from the first wireframe to the final API call.',
    color: '#FF8AD8',
    soft: '#FFE0F4',
    scene: 'build',
  },
  {
    id: 'qa',
    kind: 'scene',
    icon: 'block',
    titleLines: ['Every release', 'gets checked.', 'Twice.'],
    subtitle: 'Responsive states, keyboard paths, performance and edge cases — tested before it ever reaches you.',
    color: '#4A9BFF',
    soft: '#DBEBFF',
    scene: 'qa',
  },
  {
    id: 'stat-one',
    kind: 'stat',
    icon: 'orb',
    stat: '1',
    statLines: ['partner from first brief', 'to final launch — with Hexoda'],
    color: '#B18AFF',
    soft: '#EDE2FF',
    scene: 'stat',
  },
  {
    id: 'stat-six',
    kind: 'stat',
    icon: 'pixel',
    stat: '6',
    statLines: ['disciplines under one roof.', 'Strategy, design, frontend, backend, creative & launch.'],
    color: '#FF8AD8',
    soft: '#FFE0F4',
    scene: 'stat',
  },
  {
    id: 'stat-zero',
    kind: 'stat',
    icon: 'can',
    stat: '0',
    statLines: ['handoff gaps between', 'the people who design and build.'],
    color: '#FFD43B',
    soft: '#FFF0BE',
    scene: 'stat',
  },
];

export const memoryExchanges: MemoryExchange[] = [
  {
    prompt: 'Make the first load feel instant.',
    reply: 'Done. Critical path stays under 90 kB and every animation runs on the GPU.',
    chip: 'Memory · performance budget',
    chipColor: '#1FD68E',
  },
  {
    prompt: 'Can it feel like the brand, not a template?',
    reply: 'Every easing, radius and pause is tuned to the story — down to the last pixel.',
    chip: 'Memory · design tokens',
    chipColor: '#FF8AD8',
  },
  {
    prompt: 'Will it still work on my phone?',
    reply: 'Tested on six breakpoints. Keyboard-friendly, reduced-motion ready, readable in sunlight.',
    chip: 'Memory · quality checklist',
    chipColor: '#4A9BFF',
  },
];

export const stackGroups: StackGroup[] = [
  {
    id: 'design',
    title: 'Frontend & UI',
    subtitle: 'React · TypeScript · Next.js',
    color: '#FF7A3D',
    icon: 'spark',
    tools: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Figma'],
    note: 'Fast interfaces shaped around real users.',
  },
  {
    id: 'code',
    title: 'Backend & Data',
    subtitle: 'Node · Python · Postgres',
    color: '#0B0B2A',
    icon: 'code',
    tools: ['Node.js', 'Python', 'Postgres', 'REST API', 'Docker'],
    note: 'Clean APIs and data layers built to scale.',
  },
  {
    id: 'craft',
    title: 'AI & Creative',
    subtitle: 'LLM APIs · 3D · motion',
    color: '#2533FF',
    icon: 'key',
    tools: ['OpenAI API', 'Gemini API', 'AI Automation', 'Three.js', 'GSAP'],
    note: 'Practical AI features and details that feel alive.',
  },
];

export const services: ServicePlan[] = [
  {
    id: 'fullstack',
    name: 'Full-Stack Development',
    kicker: '01 · Build',
    description: 'Complete web products, designed and engineered end to end — from the first screen to the database and deployment.',
    features: ['Web apps, dashboards & product sites', 'React, Next.js, TypeScript & Tailwind', 'Node, Python, Postgres & REST APIs', 'Responsive, fast & accessible by default'],
    cta: 'Discuss a project',
    inquiryType: 'Project build',
    icon: 'code',
  },
  {
    id: 'ai',
    name: 'AI Integration & Automation',
    kicker: '02 · AI',
    description: 'Practical AI features that save time and make your product smarter — not AI for the sake of it.',
    features: ['AI chat & assistants grounded in your data', 'OpenAI & Gemini API integration', 'Workflow automation & internal tools', 'Guardrails, evaluation & clean UX'],
    cta: 'Discuss a project',
    inquiryType: 'AI integration',
    icon: 'spark',
    featured: true,
    badge: 'Focus area',
  },
  {
    id: 'polish',
    name: 'UI, Performance & Deployment',
    kicker: '03 · Polish',
    description: 'Turn a working app into a release you are proud to ship — faster, clearer and ready for real users.',
    features: ['UI/UX polish & design systems', 'Core Web Vitals & speed tuning', 'Accessibility & responsive QA', 'CI/CD, cloud deployment & handover'],
    cta: 'Discuss a project',
    inquiryType: 'Project build',
    icon: 'gauge',
  },
];

export const faqs: FaqItem[] = [
  {
    question: 'What kind of projects do you take on?',
    answer:
      'Web apps, SaaS products, high-converting landing pages, dashboards, AI-powered features and automation. If it lives on the web and needs solid engineering with a clean interface, it’s probably a fit.',
  },
  {
    question: 'Do you work solo or with a team?',
    answer:
      'You work directly with me from the first call to launch. For larger builds I can bring in a small, trusted circle of specialists, but I stay accountable for the whole thing and you never have to manage them.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'A focused landing page or prototype usually takes 2–3 weeks. A full product or platform is typically 6–10 weeks, depending on scope and how quickly decisions get made.',
  },
  {
    question: 'What does your process look like?',
    answer:
      'A free intro call, a short written scope, a shared roadmap, weekly demos and a launch checklist. You always know what is in progress, what is next and where your feedback changes the plan.',
  },
  {
    question: 'Can you work with my existing team or codebase?',
    answer:
      'Absolutely. I can plug into your Slack, Figma and GitHub, pick up an existing React or Next.js codebase, or work alongside your designers and engineers. I document decisions as I go so the team can keep moving without me.',
  },
  {
    question: 'What tools do you use?',
    answer:
      'I build with React, TypeScript, Next.js, Node, Python, Postgres and Tailwind, and wire in AI features with OpenAI or Gemini APIs where they add real value. For 3D and motion I reach for Three.js and GSAP. I pick whatever makes the product fastest, clearest and easiest to maintain.',
  },
  {
    question: 'Can you add AI features to my product?',
    answer:
      'Yes. I integrate LLM APIs such as OpenAI or Gemini for chat assistants, summarisation, smart search and workflow automation — always tied to a clear use case, with sensible guardrails and a clean interface around it.',
  },
  {
    question: 'How do we start?',
    answer:
      'Book a free 30-minute intro call or send a note through the form. If we’re a good fit, I’ll send a short proposal with scope, timeline and a fixed price within two working days.',
  },
  {
    question: 'Are you open to full-time roles?',
    answer:
      'Yes — I’m open to Full Stack Developer roles where I can own features end to end and explore practical uses of AI. Send a note with what your team is building and we can talk.',
  },
];

export const legalPages: LegalPage[] = [
  {
    slug: 'privacy',
    eyebrow: 'Last updated · December 2026',
    title: 'Privacy note',
    lead: 'The short version: this portfolio does not track you. Here is exactly what happens to your data when you visit or get in touch.',
    updated: 'December 2026',
    sections: [
      {
        heading: 'What this site collects',
        paragraphs: [
          'This site is a static portfolio. It does not use analytics, advertising pixels, fingerprinting or third-party tracking scripts. There are no accounts to create and nothing to sign in to.',
          'The only thing stored in your browser is a single local preference — the key hexoda-cookie-note — which remembers that you have dismissed the cookie notice. It stays on your device and is never sent anywhere.',
        ],
      },
      {
        heading: 'When you send a message',
        paragraphs: [
          'The contact form sends your name, email address, project type and message through FormSubmit.co, a third-party form-to-email service, straight to my inbox at ridhoauliama97@gmail.com. This website does not store your submission.',
          'I use those details only to reply to your enquiry and to manage a project if we decide to work together. FormSubmit.co processes the submission solely to deliver the email; please review its privacy policy for how it handles data on its own infrastructure. I do not sell, rent or share your details for marketing.',
        ],
      },
      {
        heading: 'Hosting and server logs',
        paragraphs: [
          'Like most websites, the host that serves these pages may keep short-lived technical logs (such as IP address, browser type and requested page) to deliver the site securely and prevent abuse. Those logs are controlled by the hosting provider and are not combined with other data by me.',
        ],
      },
      {
        heading: 'Your choices',
        paragraphs: [
          'You can clear the local preference at any time by clearing site data in your browser. If you have sent me a message and want a copy, a correction or deletion, write to ridhoauliama97@gmail.com and I will sort it out.',
        ],
      },
    ],
  },
  {
    slug: 'terms',
    eyebrow: 'Last updated · December 2026',
    title: 'Terms of use',
    lead: 'A few plain-language ground rules for using this site and exploring a working relationship.',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Using this website',
        paragraphs: [
          'You are welcome to browse this portfolio, share links to it and reference the work for personal or professional research. The design, writing, illustrations, code and project mockups on this site belong to Hexoda unless noted otherwise.',
          'Please do not copy the site wholesale, resell it as a template or present the sample projects as your own work.',
        ],
      },
      {
        heading: 'Portfolio information',
        paragraphs: [
          'The projects, services, availability and response times shown here are portfolio information and may be updated from time to time. Unless we have signed a written agreement, nothing on this site is an offer, a binding quote or a guarantee of a particular result.',
        ],
      },
      {
        heading: 'Working together',
        paragraphs: [
          'Every engagement starts with a short written proposal covering scope, deliverables, timeline, fees and how we handle changes. Work begins once we both accept that proposal. You keep ownership of your brand, content and data; I keep the right to show non-confidential work in my portfolio unless we agree otherwise in writing.',
          'Either of us can end a project if something is not working. In that case you pay for work completed up to that point and I hand over the files produced so far.',
        ],
      },
      {
        heading: 'Third-party links and tools',
        paragraphs: [
          'This site links to services such as GitHub and LinkedIn and may reference third-party tools. Those services have their own terms and privacy practices, and I am not responsible for their content or availability.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: ['Questions about these terms? Email ridhoauliama97@gmail.com and I will get back to you.'],
      },
    ],
  },
  {
    slug: 'cookies',
    eyebrow: 'Last updated · December 2026',
    title: 'Cookie note',
    lead: 'No advertising cookies. No analytics. Just one small local preference so a notice does not follow you around.',
    updated: 'December 2026',
    sections: [
      {
        heading: 'The honest summary',
        paragraphs: [
          'This site sets no cookies. It does not load third-party embeds, fonts from external servers or tracking scripts. Fonts are served from this website itself.',
          'The contact form is delivered by FormSubmit.co only when you choose to submit it. That service receives the details you enter so it can email them to me; see the privacy note for details.',
        ],
      },
      {
        heading: 'What is stored locally',
        paragraphs: ['To keep the cookie notice from appearing on every visit, your browser stores one entry:'],
        bullets: [
          'hexoda-cookie-note — a local storage preference set when you dismiss the notice. It contains a short value such as “dismissed” and an expiry date. It never leaves your browser.',
        ],
      },
      {
        heading: 'Managing it',
        paragraphs: [
          'Clearing site data for this domain removes the preference and the notice will simply appear again. Your browser may also keep ordinary technical logs through the hosting provider; see the privacy note for details.',
        ],
      },
    ],
  },
  {
    slug: 'colophon',
    eyebrow: 'How this site was made',
    title: 'Colophon',
    lead: 'A portfolio should practise what it recommends: fast, accessible, hand-built and a little bit playful.',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Design and build',
        paragraphs: [
          'This site is designed and built in the open with React, TypeScript and Vite. Every mascot, mockup, chart and bit of confetti is drawn with hand-written SVG, CSS and canvas — no stock illustration packs and no screenshot images of fake products.',
          'The typography uses Funnel Display for headlines and Inter for body text, served locally as WOFF2 files to avoid third-party font requests.',
        ],
      },
      {
        heading: 'Motion and story',
        paragraphs: [
          'The page is structured as a scroll-driven story. Sticky scenes advance by section progress rather than hijacking the scroll, so the page still moves normally with a trackpad, mouse wheel, keyboard or scrollbar. Visitors who prefer reduced motion get the same content without the movement and with an instant-loading first screen.',
        ],
      },
      {
        heading: 'Accessibility',
        paragraphs: [
          'Every interactive element is a real button, link, input or disclosure control. The FAQ uses aria-expanded and controlled regions, the mobile menu closes on Escape, forms announce validation and status messages, and focus-visible styles are kept clear on both light and dark backgrounds.',
        ],
      },
      {
        heading: 'Privacy and performance',
        paragraphs: [
          'There are no trackers, no analytics and no external scripts. The site ships as a small static bundle with local fonts, and the canvas background pauses when the page is hidden or when reduced motion is requested.',
        ],
      },
    ],
  },
];

export const legalPageBySlug = (slug: string): LegalPage | undefined => legalPages.find((page) => page.slug === slug);
