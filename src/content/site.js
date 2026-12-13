// Every piece of copy and every link on the site lives here (DESIGN.md §5).
// Edit this file, not the components, to change what the page says.

export const email = 'work.aaryan.yadav@gmail.com'

export const links = {
  github: 'https://github.com/69Igris',
  linkedin: 'https://linkedin.com/in/aaryan-yadav-272b8a315',
  leetcode: 'https://leetcode.com/u/igris68',
}

// Site pages. The Ask terminal lives only on the home page, so it has no nav item.
export const nav = [
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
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

// Home-page summary of the experience chapters below (same data, shorter).
export const experience = {
  heading: 'Two internships, both shipping AI to real users.',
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
    { value: 175, suffix: '+', label: 'LeetCode problems · contest rating 1,621' },
    { value: 6, suffix: '', label: 'PRs merged across 3 repos, Hacktoberfest 2025' },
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
]

/* ------------------------------------------------------------------ */
/* Multi-page content. Everything below comes from the résumé / KB.    */
/* ------------------------------------------------------------------ */

// Two marquee rows of tools actually used in the work above.
export const stack = [
  ['RAG', 'Embeddings', 'LangChain', 'LangGraph', 'Transformers', 'FAISS', 'ChromaDB', 'Groq', 'Gemini', 'GPT-OSS 120B', 'NLP'],
  ['Python', 'TypeScript', 'FastAPI', 'Node', 'Express', 'Next.js', 'React', 'Prisma', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS', 'GCP'],
]

export const about = {
  writing: {
    title: 'Writing.',
    lead: 'I write on LinkedIn about the engineering and strategy behind the products we use every day.',
    items: [
      { kind: 'Series', title: 'Crazy Tech Behind Big Tech', body: "Why Uber covers every city in hexagons, and how Netflix's Chaos Monkey keeps streaming alive." },
      { kind: 'Fintech', title: 'Trust layers for AI investing', body: 'Six things an AI investing app must show before a retail investor trusts it with money.' },
      { kind: 'Strategy', title: 'India, AI and hardware', body: 'Reading the numbers behind Indian fintech infrastructure, state AI programmes and iPhone manufacturing.' },
    ],
  },
  title: 'About.',
  lead: "I'm a B.Tech CS & AI student at Newton School of Technology, Rishihood University. I build AI agents, and the full-stack products around them, and I've already shipped them in two internships.",
  // Newest first, as on the résumé.
  education: [
    { years: '2024 – 2028', title: 'B.Tech, Computer Science & AI', place: 'Newton School of Technology – Rishihood University', grade: 'CGPA 7.8 / 10' },
    { years: '2023 – 2024', title: 'Class XII', place: 'Cecil Convent School', grade: '8.4 / 10' },
    { years: '2021 – 2022', title: 'Class X', place: 'Cecil Convent School', grade: '8.9 / 10' },
  ],
  skills: [
    { group: 'AI / ML', items: ['RAG', 'Embeddings', 'LangChain', 'LangGraph', 'Transformers', 'NLP', 'NLTK'] },
    { group: 'Backend', items: ['Node', 'Express', 'FastAPI', 'Hono', 'Prisma', 'PostgreSQL', 'MySQL', 'MongoDB', 'Gemini API', 'OpenAI API', 'Pandas', 'NumPy'] },
    { group: 'Frontend & cloud', items: ['React', 'Next.js', 'Tailwind', 'Docker', 'GitHub Actions', 'AWS', 'GCP'] },
    { group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'HTML', 'CSS'] },
    { group: 'Management', items: ['Project management', 'Consulting'] },
  ],
}

// Cards for the vertical "insights" ticker: how I build, and what I've done.
export const insights = [
  { kind: 'Principle', title: 'Ground the model in real structure', body: 'At Jindal, a PostgreSQL knowledge graph of machines, PLC tags and alarms keeps answers to real tag names.' },
  { kind: 'Win', title: '3 hackathons won', body: 'Across product-management and technical tracks.' },
  { kind: 'Principle', title: 'Validate before acting', body: 'At Usemoney, every tool call is checked against financial-model limits instead of trusting raw LLM output.' },
  { kind: 'Community', title: 'GDG on Campus Secretary', body: 'React and Python workshops for 120+ students.' },
  { kind: 'Principle', title: "Ask, don't invent", body: "When a fault code isn't in the graph, the assistant asks for clarification instead of guessing." },
  { kind: 'Practice', title: '175+ LeetCode problems', body: 'Contest rating 1,621, top 22%. Codeforces peak 1009.' },
  { kind: 'Principle', title: 'Cite every answer', body: 'Page-level citations on the plant floor; a source line on every answer in the Ask terminal here.' },
  { kind: 'Open source', title: '6 PRs merged', body: 'Hacktoberfest 2025, across 3 repos, most to the SAST club website.' },
  { kind: 'Writing', title: 'Crazy Tech Behind Big Tech', body: "A LinkedIn series on the engineering inside Uber, Netflix and more." },
  { kind: 'Principle', title: "Don't pay twice for one answer", body: 'A context-hashed LRU + TTL cache (512 entries / 1 hr) cuts repeat LLM calls.' },
  { kind: 'Community', title: 'Clan Leader', body: "One of the university's four clans, 800+ members." },
  { kind: 'Principle', title: 'Keep a human in the loop', body: "TaskForge's agent creates and prioritises tasks, always with your confirmation." },
  { kind: 'Certified', title: 'HackerRank', body: 'Software Engineer Intern and Python.' },
]

export const experiencePage = {
  title: 'Experience.',
  lead: 'Two internships, both shipping AI to real users, alongside a CS & AI degree.',
  // One chapter per role. `shipped` items read as "title — what it does".
  timeline: [
    {
      id: 'usemoney',
      when: 'Jul – Sep 2026',
      role: 'Software Design Engineer Intern',
      org: 'Usemoney.ai',
      brief: 'Shipped the AI assistant inside a personal-finance product, where every model decision is checked before it acts.',
      shipped: [
        { title: 'Ask FIRE', body: 'A retirement-planning agent on Next.js and Gemini function calling. Every tool call is checked against real financial-model limits before it runs.' },
        { title: 'Ask Screener', body: 'Plain-English stock screening turned into live filters, with input sanitising, rate limits and credit metering.' },
        { title: 'StockSage', body: 'Stabilised a multi-step research agent on Gemini + Claude: removed production planner deadlocks, expanded mutual-fund research coverage and kept chat context across pages.' },
        { title: 'Shared AI engine', body: 'Optimised it across Next.js and Hono APIs, fixing billing defects that blocked paid AI requests and refining post-tax retirement calculations.' },
      ],
      tags: ['Next.js', 'TypeScript', 'Hono', 'Gemini', 'Claude', 'Prisma', 'MongoDB'],
    },
    {
      id: 'jindal',
      when: 'Jun – Jul 2026',
      role: 'AI Engineer Intern',
      org: 'Jindal Stainless',
      brief: "Built an assistant that takes a fault on the plant floor to a ready-to-review PLC fix, grounded in the plant's own manuals and tags.",
      shipped: [
        { title: 'Fault-to-fix assistant', body: 'Describe a symptom ("drive tripped on overcurrent") and GPT-OSS 120B on Groq streams back the fault code and ready-to-review IEC 61131-3 Structured Text.' },
        { title: 'Cited manual search', body: 'Siemens, Allen-Bradley and Mitsubishi manuals indexed page by page in ChromaDB. Every answer cites its source, like [SINAMICS S120, p.53].' },
        { title: 'Plant knowledge graph', body: 'PostgreSQL graph of the Electric Arc Furnace on a Siemens S7-300: real tag names, exact addresses, alarms and formulas. If the machine is unclear, it asks.' },
        { title: 'Learns from use', body: 'The model turns answers into new parameter tables and saves them into the graph.' },
      ],
      tags: ['FastAPI', 'ChromaDB', 'GPT-OSS 120B', 'Groq', 'PostgreSQL'],
    },
    {
      id: 'education',
      when: '2024 – 2028',
      role: 'B.Tech, Computer Science & AI',
      org: 'Rishihood University',
      school: 'Newton School of Technology – Rishihood University',
      brief: 'CGPA 7.8 / 10, with both internships done alongside the degree.',
      shipped: [],
      tags: [],
    },
  ],
  alongside: [
    { title: 'Secretary, Google Developer Group on Campus', body: 'React and Python workshops for 120+ students.' },
    { title: 'Clan Leader', body: "One of the university's four clans, 800+ members." },
    { title: 'Member, Arthakram', body: "The university's consulting and project-management club." },
  ],
}

// Everything built: internship work first, then personal and hackathon projects
// from GitHub (college capstones and coursework are deliberately left out).
// `structure` draws each card's graph: entry → core → parts → base.
export const builds = [
  {
    label: 'Usemoney.ai · Internship · 2026',
    title: 'Usemoney AI assistant',
    summary:
      'One AI assistant inside a personal-finance product. Ask FIRE, Ask Screener and StockSage are its parts, and none of them trusts raw model output.',
    structure: {
      entry: 'Your question, in plain English',
      core: 'Usemoney AI assistant',
      parts: [
        { name: 'Ask FIRE', role: 'Retirement planning', detail: 'Gemini function calling; every tool call checked against financial-model limits.' },
        { name: 'Ask Screener', role: 'Stock screening', detail: 'Plain English → live filters, with sanitising, rate limits and credit metering.' },
        { name: 'StockSage', role: 'Research agent', detail: 'Multi-step planner on Gemini + Claude; removed its deadlocks, widened mutual-fund coverage.' },
      ],
      base: 'Shared AI engine across Next.js + Hono APIs · fixed billing defects blocking paid AI requests',
    },
    tags: ['Next.js', 'Gemini', 'Claude', 'Function calling'],
  },
  {
    label: 'Jindal Stainless · Internship · 2026',
    title: 'Fault-to-fix assistant',
    summary:
      'Describe a fault the way an engineer would and get the fault code, the exact S7 tags and Structured Text to fix it, cited to the page of the manual.',
    structure: {
      entry: 'A symptom from the floor: "drive tripped on overcurrent"',
      core: 'FastAPI RAG · GPT-OSS 120B on Groq',
      parts: [
        { name: 'Manual search', role: 'ChromaDB + MiniLM', detail: 'Siemens, Allen-Bradley and Mitsubishi manuals, chunked per page and cited like [SINAMICS S120, p.53].' },
        { name: 'Plant graph', role: 'PostgreSQL', detail: 'The Electric Arc Furnace on an S7-300: real tags, alarms and formulas at exact addresses like %DB1.DBD0.' },
        { name: 'Fix generator', role: 'IEC 61131-3', detail: 'Fault code → tag table → Structured Text for OB1 / OB35 → step-by-step walkthrough.' },
      ],
      base: 'Streams over SSE · learns new parameter tables from answers · asks which machine instead of guessing',
    },
    tags: ['FastAPI', 'ChromaDB', 'GPT-OSS 120B', 'Groq', 'PostgreSQL', 'Siemens S7'],
  },
  {
    label: 'Project · Jun 2026',
    title: 'Smart Travel Optimizer',
    summary: 'A RAG loyalty engine that tells you the smartest way to spend your points on flights and hotels.',
    structure: {
      entry: 'Your cards, loyalty balances and trip',
      core: 'Express optimizer API',
      parts: [
        { name: 'Redemption engine', role: 'Deterministic', detail: 'Route-based pricing and bounded point allocation: flight first, then hotel.' },
        { name: 'Redemption agent', role: 'Groq tool calling', detail: 'Plans the redemption from scored policy evidence.' },
        { name: 'RAG service', role: 'FastAPI + FAISS', detail: 'Retrieves citable policy rules and explains the plan.' },
      ],
      base: 'Context-hashed LRU + TTL cache (512 entries, 1 hr) cuts repeat LLM calls',
    },
    tags: ['FastAPI', 'FAISS', 'Sentence-Transformers', 'Llama 3.1', 'Groq', 'Express'],
    demo: 'https://ledger-travel.vercel.app/',
    code: 'https://github.com/69Igris/Loyality-Program',
  },
  {
    label: 'Project · May 2026',
    title: 'TaskForge',
    summary: 'Agile project management (16 REST endpoints) with an AI teammate that reads your sprint and tells you what to do next.',
    structure: {
      entry: 'A request in plain language',
      core: 'Bounded agent loop · Groq or Claude',
      parts: [
        { name: 'Read tools', role: 'Run immediately', detail: 'Sprint summary, priorities and daily briefing from live data.' },
        { name: 'Write tools', role: 'Prepare only', detail: 'Build a before/after preview; nothing changes yet.' },
        { name: 'Approval', role: 'You decide', detail: 'Each change runs once, then is re-read from MongoDB to verify.' },
      ],
      base: '13 allowlisted tools, Zod-validated and permission-checked on every call',
    },
    tags: ['Next.js', 'React', 'Prisma', 'MongoDB', 'Web Push'],
    demo: 'https://task-manager-jira-lite.vercel.app/',
    code: 'https://github.com/69Igris/task-manager-app',
  },
  {
    label: 'Google Solution Challenge · 2026',
    title: 'SANKALP',
    summary:
      'An AI conductor for crisis response: SOS requests become coordinated missions for volunteers, NGOs and district authorities.',
    structure: {
      entry: 'An SOS by voice, photo or text',
      core: 'Gemini multimodal parser',
      parts: [
        { name: 'Matching engine', role: 'Cloud Run + OR-Tools', detail: 'Pairs each SOS with volunteers by skill and distance.' },
        { name: 'Volunteer app', role: 'Missions', detail: 'Route, ETA and on-site status for every match.' },
        { name: 'Command dashboard', role: 'NGOs · authorities', detail: 'Live SOS map and crisis-zone heatmap.' },
      ],
      base: 'Firestore lifecycle: pending → parsed → matched → in progress → resolved',
    },
    tags: ['Next.js', 'Firebase', 'Gemini on Vertex AI', 'Cloud Run', 'Mapbox'],
    demo: 'https://solution-challenge-blond.vercel.app',
    code: 'https://github.com/69Igris/Solution-Challenge',
  },
  {
    label: 'Scaler hackathon · 2026',
    title: 'ExamForge',
    summary:
      'A reinforcement-learning environment that trains LLM agents to generate, validate and assemble JEE, GATE and UPSC papers, rewarded at every step.',
    structure: {
      entry: 'An LLM agent · up to 50 steps per episode',
      core: 'ExamForge OpenEnv environment',
      parts: [
        { name: 'Generate', role: '+0.30 per valid question', detail: 'Well-formed, on-topic and inside the 100-mark budget.' },
        { name: 'Validate · flag', role: 'Up to +1.0', detail: 'Deterministic checks: answer consistency, distractors, difficulty.' },
        { name: 'Assemble', role: '+1.5 to +3.0', detail: 'Scored on topic coverage and difficulty balance.' },
      ],
      base: 'Dense reward at every step · live on a Hugging Face Space (Docker)',
    },
    tags: ['Python', 'OpenEnv', 'RL', 'Docker', 'Hugging Face'],
    demo: 'https://huggingface.co/spaces/Igris69/examforge_env',
    code: 'https://github.com/69Igris/ExamForgerScalerHackathon',
  },
  {
    label: 'Full-stack · 2026',
    title: 'vShield',
    summary:
      'Background verification: Aadhaar and PAN checks with audit logs and masked IDs, PDF reports, bulk CSV upload and analytics.',
    structure: {
      entry: 'Candidate details, one at a time or by bulk CSV',
      core: 'Express API · JWT, Zod, rate limits',
      parts: [
        { name: 'Aadhaar + PAN', role: 'Provider APIs', detail: 'Every request and response is kept in an audit log.' },
        { name: 'PDF reports', role: 'PDFKit + Cloudinary', detail: 'Masked IDs, status banner, shareable link.' },
        { name: 'Dashboard', role: 'Next.js + Recharts', detail: 'Status breakdown and verification outcomes.' },
      ],
      base: 'Prisma + MongoDB Atlas · every user sees only their own candidates',
    },
    tags: ['Next.js', 'Express', 'TypeScript', 'Prisma', 'MongoDB', 'JWT'],
    demo: 'https://vshield-mauve.vercel.app',
    code: 'https://github.com/69Igris/vshield',
  },
]

export const projectsPage = {
  title: 'Projects.',
  lead: 'Production AI from two internships, plus the projects and hackathon builds I chose to ship. Scroll and they move sideways.',
}

export const contactPage = {
  lead: 'Open to AI / full-stack engineering internships for 2027. Email is fastest.',
}
