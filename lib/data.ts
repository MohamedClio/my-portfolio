import type { Project, ExperienceEntry, EducationEntry, NavLink } from './types';

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Featured', href: '#featured-project' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const skills = {
  mobile: ['Flutter', 'Dart', 'React Native', 'Kotlin', 'Swift'],
  web: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Tailwind CSS'],
  qa: ['Selenium', 'Appium', 'Cypress', 'Playwright', 'JUnit', 'TestNG', 'REST Assured'],
  devops: ['GitHub Actions', 'Docker', 'Jenkins', 'Firebase', 'Git'],
  ai: ['LLM Integration', 'OpenAI API', 'Prompt Engineering', 'RevenueCat'],
  management: ['Agile / Scrum', 'Jira', 'Clockify', 'Sprint Planning', 'CI/CD'],
};

export const featuredFeatures = [
  {
    title: 'AI-Generated Practice Content',
    description:
      'Generate personalized vocabulary exercises from custom text or uploaded images using state-of-the-art LLMs.',
  },
  {
    title: 'Live Voice Practice & Speech Chat',
    description:
      'Real-time voice conversations with AI in role-based scenarios — restaurant, travel, business — for immersive learning.',
  },
  {
    title: 'Roleplay Scenarios',
    description:
      'Structured conversation simulations covering real-world German language use cases with adaptive AI feedback.',
  },
  {
    title: 'Cross-Platform + Subscriptions',
    description:
      'Deployed on Google Play Store with RevenueCat subscription management; iOS version in active development.',
  },
];

export const projects: Project[] = [
  {
    id: 'simon-game',
    title: 'Simon Game',
    tagline: 'Mobile-optimized memory challenge with audio cues',
    description:
      'A fully responsive, mobile-first recreation of the classic Simon memory game with distinct audio cues for each color and animated button press feedback.',
    problem:
      'Classic Simon games feel clunky on mobile — poor touch targets, no audio, and layouts that break on small screens.',
    solution:
      'Built a touch-first implementation with large tap zones (≥ 44px), Web Audio API tones per pad, and CSS animations synced to the game sequence timer.',
    tags: ['JavaScript', 'CSS3', 'Web Audio API', 'Responsive Design'],
    videoSrc: '/videos/simon-game.mp4',
    liveUrl: 'https://mohamedclio.github.io/Simon-game-mobile-web/',
    githubUrl: 'https://github.com/MohamedClio/Simon-game-mobile-web',
    icon: '🎮',
  },
  {
    id: 'dice-roller',
    title: 'Interactive Dice Roller',
    tagline: 'Fast, animated dice utility for tabletop games',
    description:
      'A snappy web utility for rolling any combination of dice (d4, d6, d8, d10, d12, d20) with smooth CSS 3D flip animations and roll history.',
    problem:
      'Most dice rollers are either too complex or visually boring — users want a fast, satisfying roll with clear results.',
    solution:
      'Built with pure JS and CSS 3D transforms for a tactile feel. Roll history persists in `sessionStorage`. Zero dependencies, sub-50ms response.',
    tags: ['JavaScript', 'CSS 3D Transforms', 'sessionStorage'],
    imageSrc: '/images/dice-roller.png',
    liveUrl: 'https://mohamedclio.github.io/simpleDiceRoll/',
    githubUrl: 'https://github.com/MohamedClio/simpleDiceRoll',
    icon: '🎲',
  },
  {
    id: 'note-keeper',
    title: 'Note Keeper App',
    tagline: 'Organize, search, and manage daily notes instantly',
    description:
      'A web application for creating, editing, searching, and color-coding notes. Supports markdown-style formatting, tags, and instant full-text search.',
    problem:
      'Browser-based note apps either require accounts or lose data on refresh — users need something persistent and instant.',
    solution:
      'Built around `localStorage` with debounced full-text search across titles and body. Color labels and drag-to-reorder cards make it feel premium.',
    tags: ['React', 'localStorage', 'TypeScript', 'CSS Grid'],
    liveUrl: '#',
    githubUrl: 'https://github.com/MohamedClio/keeper',
    icon: '📝',
  },
];

export const experience: ExperienceEntry[] = [
  {
    id: 'germanpod',
    role: 'Founder & Solo Developer',
    company: 'GermanPod',
    period: 'May 2026 — Present',
    location: 'Solingen, Germany',
    bullets: ['1', '2', '3', '4'],
    tags: ['Flutter', 'Dart', 'Drift', 'AI/LLM', 'RevenueCat', 'Patrol'],
  },
  {
    id: 'zcreatorz',
    role: 'Technical Project Manager',
    company: 'Zcreatorz',
    period: 'May 2025 — June 2026',
    location: 'Cairo, Egypt (Remote)',
    bullets: ['1', '2', '3', '4'],
    tags: ['Agile', 'Scrum', 'Jira', 'Clockify', 'AI Tools'],
  },
  {
    id: 'go-e',
    role: 'Senior QA Engineer / Frontend QA',
    company: 'go-e',
    period: 'Sep 2021 — Dec 2023',
    location: 'Berlin, Germany',
    bullets: ['1', '2', '3'],
    tags: ['Appium', 'Detox', 'Playwright', 'Java', 'TypeScript'],
  },
  {
    id: 'swvl',
    role: 'Software Engineer II (QA)',
    company: 'Swvl',
    period: 'Dec 2020 — Aug 2021',
    location: 'Cairo, Egypt',
    bullets: ['1', '2'],
    tags: ['Kotlin', 'Java', 'API Testing', 'CI/CD'],
  },
  {
    id: 'advansys',
    role: 'RPA Testing Engineer',
    company: 'Advansys ESC',
    period: 'Oct 2019 — Dec 2020',
    location: 'Cairo, Egypt',
    bullets: ['1', '2', '3'],
    tags: ['RPA', 'Blue Prism', 'UiPath', 'Jira'],
  },
  {
    id: 'vezeeta',
    role: 'Software Testing Engineer',
    company: 'Vezeeta.com',
    period: 'Feb 2019 — Oct 2019',
    location: 'Cairo, Egypt',
    bullets: ['1', '2', '3'],
    tags: ['UI/UX Testing', 'API Testing', 'VSTS', 'SQL'],
  },
  {
    id: 'its',
    role: 'Software Testing Engineer',
    company: 'International Turnkey Systems (ITS)',
    period: 'Apr 2018 — Feb 2019',
    location: 'Cairo, Egypt',
    bullets: ['1', '2', '3'],
    tags: ['Banking', 'Regression Testing', 'SQL'],
  },
  {
    id: 'summit',
    role: 'Field Engineer',
    company: 'Summit Technology Solutions',
    period: 'Jan 2014 — Dec 2017',
    location: 'Cairo, Egypt',
    bullets: ['1', '2', '3'],
    tags: ['IP Cameras', 'Systems Integration', 'Hardware'],
  },
];

export const education: EducationEntry[] = [
  {
    degree: 'Bachelor of Engineering',
    field: 'Electrical, Electronics and Communications Engineering',
    institution: 'Thebes Academy',
    period: '2007 — 2013',
    highlights: ['1', '2', '3'],
  },
];
