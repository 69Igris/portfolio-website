// Every piece of copy and every link on the site lives here (DESIGN.md §5).
// Edit this file, not the components, to change what the page says.

export const email = 'work.with.igris@gmail.com'

export const links = {
  github: 'https://github.com/69Igris',
  linkedin: 'https://linkedin.com/in/aaryan-yadav-272b8a315',
  leetcode: 'https://leetcode.com/u/igris68',
  x: 'https://x.com/Work_with_Igris',
}

export const nav = [
  { id: 'exp', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'ask', label: 'Ask' },
  { id: 'contact', label: 'Contact' },
]

export const hero = {
  first: 'Aaryan',
  last: 'Yadav.',
  lead: 'AI engineer who builds agents that check their own work — grounded in real data, validated before they act, shipped to production.',
  pills: ["B.Tech CS & AI · Rishihood '28", 'Ex-Usemoney.ai', 'Ex-Jindal Stainless'],
  primary: { label: 'Ask my résumé →', href: '#ask' },
  secondary: { label: 'See the work', href: '#work' },
  hint: 'Drag the cloud to spin it · click empty space to scatter it',
}

// Bullet text uses [[double brackets]] for the bold lead-in.
export const experience = {
  heading: 'Two internships, both shipping AI to real users.',
  jobs: [
    {
      title: 'Software Design Engineer Intern · Usemoney.ai',
      dates: 'Jul – Sep 2026',
      points: [
        '[[Ask FIRE]]: a retirement-planning agent (Next.js, Gemini function calling) where every tool call is checked against real financial-model limits.',
        '[[Ask Screener]]: plain-English stock screening turned into live filters, with sanitising, rate limits and credit metering.',
        'Fixed planner deadlocks in [[StockSage]], a multi-step research agent on Gemini + Claude, and billing bugs that were blocking paid AI requests.',
      ],
    },
    {
      title: 'AI Engineer Intern · Jindal Stainless',
      dates: 'Jun – Jul 2026',
      points: [
        'A [[fault-to-fix RAG assistant]] for the plant floor: ChromaDB + Llama 3.3 70B stream back the fix and the PLC logic, with page-level citations.',
        'Grounded in a PostgreSQL knowledge graph of machines, tags and alarms, so it names real tags or asks for clarification instead of inventing fault codes.',
      ],
    },
  ],
}

export const work = {
  heading: 'Selected work.',
  projects: [
    {
      label: 'Project 01 · Jun 2026',
      title: 'Smart Travel Optimizer',
      summary:
        'A RAG loyalty engine that tells you the smartest way to spend your points on flights and hotels.',
      points: [
        'FAISS + Sentence-Transformers retrieval grounding Llama 3.1 answers in your own balances.',
        'Tool-calling agent compares redemptions and builds multi-step plans.',
        'Context-hashed LRU + TTL cache (512 entries / 1 hr) cuts repeat LLM calls.',
      ],
      tags: ['FastAPI', 'FAISS', 'Groq', 'Express', 'Prisma', 'MongoDB'],
      demo: 'https://ledger-travel.vercel.app/',
      code: 'https://github.com/69Igris/Loyality-Program',
    },
    {
      label: 'Project 02 · May 2026',
      title: 'TaskForge',
      summary:
        'Agile project management with an AI teammate that reads your sprint and tells you what to do next.',
      points: [
        '16 REST endpoints across tasks, comments, notes, notifications and auth.',
        'Natural-language agent creates and prioritises tasks — always with your confirmation.',
        'PWA with Web Push reminders, rotating refresh tokens and TTL-indexed notifications.',
      ],
      tags: ['Next.js', 'React', 'Prisma', 'MongoDB', 'Web Push'],
      demo: 'https://task-manager-jira-lite.vercel.app/',
      code: 'https://github.com/69Igris/task-manager-app',
    },
  ],
  wins: [
    { value: 3, suffix: '', label: 'Hackathons won, product and tech tracks' },
    { value: 165, suffix: '+', label: 'LeetCode problems · Codeforces peak 1009' },
    { value: 6, suffix: '', label: 'PRs merged, Hacktoberfest 2025' },
    { value: 120, suffix: '+', label: 'Students taught as GDG Secretary' },
    { value: 800, suffix: '+', label: 'Members led as university clan leader' },
  ],
}

export const ask = {
  heading: "Don't read my résumé. Ask it.",
  sub: "I build retrieval systems for a living, so here's a tiny one.",
  title: 'ask-aaryan — retrieval over résumé.pdf',
  greeting:
    "Hi — ask me about Aaryan's internships, projects, stack or wins. Every answer cites the résumé line it came from.",
  placeholder: 'How does he stop LLMs from hallucinating?',
  note: 'Runs entirely in your browser — keyword retrieval over résumé chunks, no LLM, nothing sent anywhere.',
}

export const contact = {
  line1: "Let's build",
  line2: 'something',
  accent: 'smart.',
  lead: 'Open to AI / full-stack engineering internships for 2027.',
}

export const footer = [
  { label: 'GitHub', href: links.github },
  { label: 'LinkedIn', href: links.linkedin },
  { label: 'LeetCode', href: links.leetcode },
  { label: 'X', href: links.x },
]
