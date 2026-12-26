# Project memory

## Product intent & audience

- INTERACTUP NEXUS — youth-focused platform (students & young professionals) to discover opportunities, connect with communities, explore projects, develop skills.
- Tagline: "Discover. Connect. Lead."
- Single-page Vite + React + TypeScript site; nine sections: Home, About, Opportunities/Programs, Live Projects, Events/Competitions, Friends Zone, Student Dashboard demo, InteractUp AI assistant, Contact/Footer.
- Strict accuracy rule: no invented event dates, statistics, testimonials, partnerships, or contact details; all unverified content must carry visible "placeholder" / "to be announced" badges.

## Brand personality & voice

- Modern, premium, energetic, youth-oriented; aspirational but honest about demo/placeholder status.

## Visual design & UX direction

- Premium dark navy theme; accents: electric blue, violet, cyan (gradients/glows).
- Modern typography; smooth scroll-reveal animations; animated cards; clean layouts.
- Hero with glowing gradient backdrop; CTA buttons scroll to sections.
- Fixed navbar with scroll-spy active section; collapses to menu on mobile; fully responsive (mobile/tablet/desktop).
- Component patterns: card grids, filter chips, search with friendly empty state, chat UI with typing animation and suggestion chips, progress bars.
- Icons via lucide-react for logos/icons.

## Decisions, constraints & rationale

- Stack: Tailwind CSS, React hooks, lucide-react only — no extra UI/icon packages unless requested.
- Use `@/` path alias for imports (maps to `src/`), not deep relative paths.
- No-login demo: join state, quests, points/level, and progress persist in browser (localStorage), not database.
- Friends Zone: 10 communities across 7 categories (Coding, AI, Web Development, Entrepreneurship, Public Speaking, Photography, Career Development); working search + category filters; Join buttons toggle to "Joined" (demo).
- Dashboard quests update points/level/progress live; values labelled demo.
- InteractUp AI is scripted demo — replies labelled "Demo mode — no real AI backend connected"; recognizes topics: opportunities, communities, projects, events, dashboard.
- Contact form has working demo confirmation screen; contact details are placeholders.
- Centralized placeholder/demo data in a shared data file; shared reveal-on-scroll hook.
- Build and type check verified passing.

## Open questions & assumptions

- No real AI backend connected yet — integrating a real AI assistant is the natural next step.
- Real event dates, partners, stats, testimonials, and contact details pending from client; placeholders to be replaced with verified data.
- Login/auth not implemented; if needed later, requires secure storage decisions.