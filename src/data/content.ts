// All content here is demo/placeholder copy. Items marked with `placeholder: true`
// represent information that is not yet verified (names, links, counts, contact details).

export interface NavLink {
  id: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'opportunities', label: 'Opportunities' },
  { id: 'projects', label: 'Live Projects' },
  { id: 'events', label: 'Events' },
  { id: 'friends-zone', label: 'Friends Zone' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'ai', label: 'AI Assistant' },
  { id: 'contact', label: 'Contact' },
];

export interface AboutPillar {
  icon: 'compass' | 'users' | 'zap' | 'award';
  title: string;
  text: string;
}

export const aboutPillars: AboutPillar[] = [
  {
    icon: 'compass',
    title: 'Discover',
    text: 'Find internships, programs, competitions and communities matched to what you actually care about — not a random job board feed.',
  },
  {
    icon: 'users',
    title: 'Connect',
    text: 'Join interest-based circles in the Friends Zone, meet peers building the same things, and grow a network before you graduate.',
  },
  {
    icon: 'zap',
    title: 'Build',
    text: 'Jump into live projects with real deliverables and mentor check-ins, so your portfolio grows alongside your confidence.',
  },
  {
    icon: 'award',
    title: 'Lead',
    text: 'Take ownership early — run chapters, host events, and step into leadership roles that would normally take years to unlock.',
  },
];

export interface Opportunity {
  title: string;
  type: 'Internship' | 'Program' | 'Scholarship' | 'Fellowship';
  org: string;
  tags: string[];
  placeholder: boolean;
}

export const opportunities: Opportunity[] = [
  {
    title: 'Summer Tech Internship Track',
    type: 'Internship',
    org: 'Partner Companies — Placeholder',
    tags: ['Technology', 'Remote', 'Beginner friendly'],
    placeholder: true,
  },
  {
    title: 'Youth Leadership Bootcamp',
    type: 'Program',
    org: 'InteractUp In-House — Placeholder',
    tags: ['Leadership', 'Public Speaking', '4 weeks'],
    placeholder: true,
  },
  {
    title: 'Community Builder Scholarship',
    type: 'Scholarship',
    org: 'To Be Announced',
    tags: ['Funding', 'Merit based'],
    placeholder: true,
  },
  {
    title: 'Social Impact Fellowship',
    type: 'Fellowship',
    org: 'Partner NGO — Placeholder',
    tags: ['Social impact', 'Part-time'],
    placeholder: true,
  },
  {
    title: 'First-Time Founder Sprint',
    type: 'Program',
    org: 'InteractUp In-House — Placeholder',
    tags: ['Entrepreneurship', 'Mentorship'],
    placeholder: true,
  },
  {
    title: 'Design & Media Internship Pool',
    type: 'Internship',
    org: 'Partner Studios — Placeholder',
    tags: ['Design', 'Media', 'Hybrid'],
    placeholder: true,
  },
];

export interface Project {
  title: string;
  blurb: string;
  skills: string[];
  status: 'Open for collaborators' | 'Kickoff soon';
  seats: string;
}

// Project descriptions are illustrative demo content, not descriptions of real teams.
export const projects: Project[] = [
  {
    title: 'Campus Events Web App',
    blurb:
      'A team project to design and ship a small web app that tracks campus events. Great first project if you know basic React or want to learn it.',
    skills: ['React', 'UI design', 'Planning'],
    status: 'Open for collaborators',
    seats: 'Demo listing — no live team yet',
  },
  {
    title: 'AI Study Buddy (Concept)',
    blurb:
      'A concept project exploring how an AI chatbot could help students summarise notes. Demo scope, so anyone curious about AI can join.',
    skills: ['AI', 'Prompting', 'Research'],
    status: 'Kickoff soon',
    seats: 'Demo listing — no live team yet',
  },
  {
    title: 'Community Podcast Launch',
    blurb:
      'Plan, record and publish the first season of a youth community podcast. Covers scripting, recording, editing and publishing basics.',
    skills: ['Speaking', 'Editing', 'Marketing'],
    status: 'Open for collaborators',
    seats: 'Demo listing — no live team yet',
  },
  {
    title: 'Public Speaking Challenge Series',
    blurb:
      'A weekly speaking challenge where members record short talks and give each other feedback. Low pressure, high reps.',
    skills: ['Public Speaking', 'Feedback'],
    status: 'Kickoff soon',
    seats: 'Demo listing — no live team yet',
  },
];

export interface EventItem {
  title: string;
  format: string;
  dateLabel: string;
  category: 'Competition' | 'Event';
  note: string;
}

// Dates are intentionally placeholders — no real dates have been announced.
export const events: EventItem[] = [
  {
    title: 'Nexus Hackathon — Edition 1',
    format: 'Online hackathon',
    dateLabel: 'Date to be announced',
    category: 'Competition',
    note: 'Placeholder listing. Teams of 2–4 (demo rule).',
  },
  {
    title: 'Speak Up Open Mic',
    format: 'Hybrid open mic',
    dateLabel: 'Date to be announced',
    category: 'Event',
    note: 'Placeholder listing. Registration opens later.',
  },
  {
    title: 'Startup Pitch Showdown',
    format: 'Pitch competition',
    dateLabel: 'Date to be announced',
    category: 'Competition',
    note: 'Placeholder listing. Judging panel not confirmed.',
  },
  {
    title: 'Career Compass Q&A Night',
    format: 'Online Q&A session',
    dateLabel: 'Date to be announced',
    category: 'Event',
    note: 'Placeholder listing. Speakers not confirmed.',
  },
];

export interface Community {
  id: string;
  name: string;
  category: string;
  blurb: string;
  gradient: string;
  icon: string;
}

export const communities: Community[] = [
  {
    id: 'coding',
    name: 'Code & Coffee',
    category: 'Coding',
    blurb: 'Daily practice threads, pair-programming partners and code review swaps.',
    gradient: 'from-blue-500/30 to-cyan-500/20',
    icon: 'code',
  },
  {
    id: 'ai',
    name: 'AI Explorers',
    category: 'AI',
    blurb: 'From first prompt to first model — a space for AI-curious builders.',
    gradient: 'from-violet-500/30 to-fuchsia-500/20',
    icon: 'brain',
  },
  {
    id: 'webdev',
    name: 'Pixel Pushers',
    category: 'Web Development',
    blurb: 'Frontend, backend and everything in between. Ship sites together.',
    gradient: 'from-cyan-500/30 to-blue-500/20',
    icon: 'globe',
  },
  {
    id: 'entrepreneurship',
    name: 'Zero to Founder',
    category: 'Entrepreneurship',
    blurb: 'Idea swap, pitch practice and honest feedback from first-time founders.',
    gradient: 'from-amber-500/25 to-orange-500/20',
    icon: 'rocket',
  },
  {
    id: 'public-speaking',
    name: 'Mic Drop',
    category: 'Public Speaking',
    blurb: 'Weekly speaking prompts, impromptu rounds and supportive feedback.',
    gradient: 'from-rose-500/25 to-pink-500/20',
    icon: 'mic',
  },
  {
    id: 'photography',
    name: 'Shutter Society',
    category: 'Photography',
    blurb: 'Photo walks, monthly themes and critique circles for every skill level.',
    gradient: 'from-emerald-500/25 to-teal-500/20',
    icon: 'camera',
  },
  {
    id: 'career',
    name: 'Career Compass',
    category: 'Career Development',
    blurb: 'Resume swaps, mock interviews and internship intel from peers ahead of you.',
    gradient: 'from-indigo-500/30 to-blue-500/20',
    icon: 'briefcase',
  },
  {
    id: 'design',
    name: 'Design Notes',
    category: 'Web Development',
    blurb: 'UI inspiration, Figma file swaps and design-feedback threads.',
    gradient: 'from-sky-500/30 to-indigo-500/20',
    icon: 'pen',
  },
  {
    id: 'startups-ai',
    name: 'Prompt Founders',
    category: 'AI',
    blurb: 'Building with LLMs? Share demos, stacks and lessons learned.',
    gradient: 'from-purple-500/25 to-violet-500/20',
    icon: 'sparkles',
  },
  {
    id: 'street-photo',
    name: 'Street Frames',
    category: 'Photography',
    blurb: 'Street and candid photography lovers sharing shots from their city.',
    gradient: 'from-slate-500/25 to-zinc-500/20',
    icon: 'aperture',
  },
];

export const communityCategories = [
  'All',
  'Coding',
  'AI',
  'Web Development',
  'Entrepreneurship',
  'Public Speaking',
  'Photography',
  'Career Development',
];

export interface DashboardTask {
  id: string;
  label: string;
  points: number;
}

export const dashboardTasks: DashboardTask[] = [
  { id: 't1', label: 'Join your first Friends Zone community', points: 50 },
  { id: 't2', label: 'Introduce yourself in a community thread', points: 25 },
  { id: 't3', label: 'Apply to one opportunity', points: 40 },
  { id: 't4', label: 'Attend a live event or competition', points: 60 },
  { id: 't5', label: 'Complete your profile and interests', points: 30 },
];

export const skillTrack = [
  { name: 'Communication', pct: 72 },
  { name: 'Teamwork', pct: 58 },
  { name: 'Technical skills', pct: 41 },
  { name: 'Leadership', pct: 33 },
];
