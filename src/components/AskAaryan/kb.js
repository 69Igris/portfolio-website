// Résumé chunks for the Ask terminal, copied verbatim from reference-prototype.html.
// k = keywords, s = source line shown as the citation, a = answer.
export const KB = [
  { k: ['who', 'about', 'aaryan', 'yourself', 'intro', 'summary'], s: 'Résumé › Header + Education', a: 'Aaryan is a B.Tech CS & AI student at Newton School of Technology, Rishihood University (2024–28). He builds AI agents — and the full-stack products around them — and has already shipped them in two internships.' },
  { k: ['usemoney', 'fire', 'retirement', 'screener', 'stock', 'stocksage', 'fintech', 'finance', 'recent', 'latest', 'current', 'sde'], s: 'Résumé › Internships › Usemoney.ai (Jul–Sep 2026)', a: 'At Usemoney.ai he built Ask FIRE, a retirement-planning agent where every Gemini tool call is validated against real financial-model constraints, and Ask Screener, which turns plain-English stock queries into live filters with rate limits and credit metering. He also fixed planner deadlocks in StockSage and billing defects that were blocking paid AI requests.' },
  { k: ['jindal', 'steel', 'plc', 'fault', 'plant', 'chromadb', 'groq', 'llama', 'industrial', 'factory', 'manufacturing'], s: 'Résumé › Internships › Jindal Stainless (Jun–Jul 2026)', a: 'At Jindal Stainless he built a fault-to-fix RAG assistant: ChromaDB search + Llama 3.3 70B on Groq stream back the fault code and ready-to-review PLC logic, with page-level citations to the source manual.' },
  { k: ['hallucinat', 'grounded', 'ground', 'trust', 'reliable', 'accurate', 'validate', 'rag', 'retrieval', 'vector', 'embedding'], s: 'Résumé › Jindal Stainless + Usemoney.ai', a: 'Two habits. Ground the model in real structure — at Jindal, a PostgreSQL knowledge graph of machines, PLC tags and alarms, so the model uses real tag names or asks for clarification. And validate before acting — at Usemoney, every tool call is checked against financial-model constraints instead of trusting raw LLM output.' },
  { k: ['travel', 'loyalty', 'points', 'flight', 'hotel', 'faiss', 'fastapi', 'ledger', 'cache', 'redemption', 'optimizer'], s: 'Résumé › Projects › Smart Travel Optimizer', a: 'Smart Travel Optimizer is a RAG loyalty engine (FastAPI, FAISS, Sentence-Transformers, Llama 3.1) that plans flight and hotel redemptions from your balances. A context-hashed LRU + TTL cache (512 entries, 1 hour) with backoff retries cuts redundant LLM calls. Live: ledger-travel.vercel.app' },
  { k: ['taskforge', 'task', 'jira', 'agile', 'sprint', 'pwa', 'push', 'notification', 'management'], s: 'Résumé › Projects › TaskForge', a: 'TaskForge is an agile project-management platform (Next.js, Prisma, MongoDB, 16 REST endpoints) with an AI agent that creates and prioritises tasks from natural language — with user confirmation — plus a PWA with Web Push reminders. Live: task-manager-jira-lite.vercel.app' },
  { k: ['project', 'projects', 'built', 'build', 'work', 'portfolio'], s: 'Résumé › Projects', a: 'Two flagship projects: Smart Travel Optimizer (a RAG engine for loyalty-point redemptions) and TaskForge (agile project management with an AI teammate). Ask about either for details.' },
  { k: ['skill', 'stack', 'tech', 'language', 'python', 'typescript', 'react', 'next', 'node', 'docker', 'aws', 'gcp', 'langchain', 'langgraph', 'sql', 'tools'], s: 'Résumé › Skills', a: 'AI/ML: RAG, embeddings, LangChain, LangGraph, Transformers, NLP. Backend: Node, Express, FastAPI, Prisma, PostgreSQL, MySQL, MongoDB. Frontend/cloud: React, Next.js, Tailwind, Docker, GitHub Actions, AWS, GCP. Languages: Python, TypeScript, JavaScript, SQL.' },
  { k: ['hackathon', 'win', 'won', 'achievement', 'award', 'leetcode', 'codeforces', 'hacktoberfest', 'open source', 'certif', 'dsa', 'competitive'], s: 'Résumé › Achievements', a: 'Won 3 hackathons across product-management and technical tracks. 165+ LeetCode problems, Codeforces peak 1009, 6 merged PRs in Hacktoberfest 2025, and HackerRank-certified (Software Engineer Intern, Python).' },
  { k: ['gdg', 'google', 'secretary', 'workshop', 'clan', 'leader', 'lead', 'community', 'teach', 'leadership'], s: 'Résumé › Achievements', a: "He is Secretary of Google Developer Group on Campus, running React and Python workshops for 120+ students, and Clan Leader for one of the university's four clans (800+ members)." },
  { k: ['education', 'college', 'cgpa', 'gpa', 'university', 'degree', 'school', 'grade', 'marks'], s: 'Résumé › Education', a: 'B.Tech in Computer Science & AI at Newton School of Technology – Rishihood University, 2024–2028, CGPA 7.8/10.' },
  { k: ['contact', 'email', 'hire', 'reach', 'linkedin', 'github', 'available', 'intern', 'internship', 'job', 'opportunit'], s: 'Résumé › Header', a: "Email work.with.igris@gmail.com — or find him at github.com/69Igris and linkedin.com/in/aaryan-yadav-272b8a315. He's open to AI / full-stack internships." },
]

export const CHIPS = [
  'What did he build at Usemoney?',
  'How does he stop LLMs hallucinating?',
  'Show me his projects',
  "What's his stack?",
  'Any hackathon wins?',
]

export const FALLBACK = {
  a: "That isn't in the résumé yet — email work.with.igris@gmail.com and ask him directly.",
  s: 'no match · fallback',
}
