const projects = [
  {
    num: "01",
    name: "AI Interview Copilot",
    color: "#6366f1",
    difficulty: "Intermediate",
    hiringImpact: "Very High",
    features: [
      "Real-time question generation based on job description",
      "Voice-to-text answer transcription",
      "AI feedback on answer quality, structure, and depth",
      "Progress tracking across practice sessions",
      "Custom question banks by company/role",
    ],
    architecture: "Next.js frontend → FastAPI → Whisper (transcription) → GPT-4 (evaluation) → PostgreSQL",
    tools: ["OpenAI Whisper", "GPT-4", "Next.js", "FastAPI", "PostgreSQL", "Clerk"],
    why: "Every developer is hiring — this solves a problem they personally feel. Huge TAM.",
  },
  {
    num: "02",
    name: "AI PDF Analyst",
    color: "#8b5cf6",
    difficulty: "Intermediate",
    hiringImpact: "High",
    features: [
      "Multi-PDF upload with automatic chunking and embedding",
      "Natural language Q&A with source citations",
      "Cross-document synthesis and comparison",
      "Export summaries as structured reports",
      "Shareable document collections with access control",
    ],
    architecture: "Next.js → FastAPI → PyPDF2 → OpenAI Embeddings → Pinecone → GPT-4 → PostgreSQL",
    tools: ["Pinecone", "OpenAI", "PyPDF2", "Next.js", "FastAPI", "Clerk"],
    why: "Enterprises pay $500-2000/month for this. Easy to monetize with Stripe.",
  },
  {
    num: "03",
    name: "AI Research Agent",
    color: "#22d3ee",
    difficulty: "Advanced",
    hiringImpact: "Very High",
    features: [
      "Give a topic, get a structured research report",
      "Autonomous web search with source verification",
      "PDF and academic paper reading",
      "Citation tracking and bibliography generation",
      "Export to Notion, Markdown, or PDF",
    ],
    architecture: "LangGraph agent → Tavily Search → URL scraper → Embeddings → GPT-4 → Report generator",
    tools: ["LangGraph", "Tavily", "OpenAI", "BeautifulSoup", "Notion API", "FastAPI"],
    why: "Demonstrates agent architecture — the hottest skill in AI engineering right now.",
  },
  {
    num: "04",
    name: "AI Support Agent",
    color: "#10b981",
    difficulty: "Intermediate",
    hiringImpact: "High",
    features: [
      "Embed your product docs and FAQs as knowledge base",
      "Multi-turn conversations with context retention",
      "Escalation to human agent when confidence is low",
      "Analytics: top questions, resolution rate, CSAT",
      "Multi-channel: web widget, Slack, email integration",
    ],
    architecture: "React widget → FastAPI → RAG pipeline → GPT-4 → PostgreSQL → Slack webhook",
    tools: ["OpenAI", "Pinecone", "FastAPI", "React", "PostgreSQL", "Upstash"],
    why: "Every company needs this. Easiest AI product to sell to small businesses.",
  },
  {
    num: "05",
    name: "AI Meeting Notes Generator",
    color: "#f59e0b",
    difficulty: "Beginner-Intermediate",
    hiringImpact: "Medium",
    features: [
      "Upload Zoom/Meet recording or paste transcript",
      "Auto-extract: action items, decisions, key discussion points",
      "Assign action items to participants",
      "Email summary to all attendees automatically",
      "Searchable meeting history with semantic search",
    ],
    architecture: "Next.js → Whisper (transcription) → GPT-4 (extraction) → PostgreSQL → SendGrid",
    tools: ["OpenAI Whisper", "GPT-4", "SendGrid", "Next.js", "PostgreSQL"],
    why: "Solves a daily pain point. Easy to demo, obvious value, fast time-to-wow.",
  },
  {
    num: "06",
    name: "AI CRM Assistant",
    color: "#ef4444",
    difficulty: "Advanced",
    hiringImpact: "Very High",
    features: [
      "Natural language queries over your CRM data",
      "Auto-draft personalized outreach emails",
      "Deal risk scoring based on conversation sentiment",
      "Meeting prep: AI briefings before customer calls",
      "Automated follow-up scheduling based on deal stage",
    ],
    architecture: "Next.js → FastAPI → PostgreSQL → GPT-4 → Email API → Zapier webhook",
    tools: ["OpenAI", "PostgreSQL", "FastAPI", "Clerk", "SendGrid", "Next.js"],
    why: "B2B SaaS with clear ROI — shows you understand business value, not just tech.",
  },
  {
    num: "07",
    name: "AI Coding Mentor",
    color: "#ec4899",
    difficulty: "Intermediate",
    hiringImpact: "High",
    features: [
      "Paste code, get detailed explanation + improvement suggestions",
      "Adaptive difficulty: adjusts to your knowledge level",
      "Language-agnostic with syntax highlighting",
      "Build concept quiz from your code",
      "Track learning progress with spaced repetition",
    ],
    architecture: "Next.js → FastAPI → GPT-4 (explanation) → vector memory → PostgreSQL",
    tools: ["OpenAI GPT-4", "Next.js", "FastAPI", "Prisma", "Clerk", "Shiki"],
    why: "Huge EdTech market. Differentiated from generic AI chat by personalization.",
  },
  {
    num: "08",
    name: "AI Email Assistant",
    color: "#a78bfa",
    difficulty: "Intermediate",
    hiringImpact: "Medium-High",
    features: [
      "Connect Gmail/Outlook via OAuth",
      "AI triage: priority inbox based on context",
      "One-click reply drafts matching your writing style",
      "Auto-summarize long email threads",
      "Smart follow-up reminders based on email content",
    ],
    architecture: "Next.js → Gmail API → FastAPI → GPT-4 → fine-tuned writing style → PostgreSQL",
    tools: ["Gmail API", "OpenAI", "Next.js", "Clerk", "PostgreSQL", "FastAPI"],
    why: "Everyone has email overload. Shows ability to build OAuth integrations.",
  },
  {
    num: "09",
    name: "AI Knowledge Base SaaS",
    color: "#67e8f9",
    difficulty: "Advanced",
    hiringImpact: "Very High",
    features: [
      "Team knowledge base with AI-powered Q&A",
      "Auto-sync from Notion, Confluence, GitHub, Slack",
      "Semantic search across all connected sources",
      "AI onboarding assistant for new team members",
      "Analytics: knowledge gaps, most-searched topics",
    ],
    architecture: "Next.js → Connectors (API integrations) → Embeddings pipeline → Pinecone → GPT-4 → PostgreSQL",
    tools: ["Pinecone", "OpenAI", "Next.js", "Clerk", "Stripe", "PostgreSQL", "Prisma"],
    why: "Targets teams and companies. Recurring subscription SaaS — most scalable business model.",
  },
  {
    num: "10",
    name: "AI Ticket Booking Assistant",
    color: "#86efac",
    difficulty: "Advanced",
    hiringImpact: "High",
    features: [
      "Natural language booking: 'Book me a flight to NYC next Friday under $400'",
      "Multi-step agent: search → compare → book → confirm",
      "Context-aware: remembers preferences and past trips",
      "Proactive: alerts on price drops, schedule changes",
      "Multi-modal: handles complex itineraries and constraints",
    ],
    architecture: "Next.js → LangGraph agent → Travel APIs → GPT-4 → PostgreSQL → notification service",
    tools: ["LangGraph", "OpenAI", "Amadeus API", "Next.js", "PostgreSQL", "Clerk"],
    why: "Complex agent demo showcasing multi-step tool calling and real-world API integration.",
  },
];

const difficultyColor: Record<string, string> = {
  "Beginner-Intermediate": "#10b981",
  Intermediate: "#f59e0b",
  Advanced: "#ef4444",
};

const impactColor: Record<string, string> = {
  "Very High": "#6366f1",
  High: "#8b5cf6",
  "Medium-High": "#22d3ee",
  Medium: "#10b981",
};

export default function CapstoneProjects() {
  return (
    <section id="projects" className="relative py-24 px-6" style={{ background: "#0a0a0f" }}>
      <div className="absolute inset-0 dot-bg opacity-30" />
      <div className="absolute inset-0 section-glow-left" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/20 bg-green-500/5 mb-4">
            <span className="text-xs font-semibold tracking-widest text-green-400 uppercase">Portfolio</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            10 Capstone{" "}
            <span className="gradient-text-green">MVPs</span>
            {" "}to Build
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Production-ready projects with real business value. Each one is a portfolio piece,
            a startup idea, and a hiring signal rolled into one.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {projects.map((p) => (
            <div
              key={p.num}
              className="rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "rgba(13,13,22,0.9)",
                borderColor: `${p.color}20`,
              }}
            >
              {/* Project header */}
              <div
                className="px-5 py-4 flex items-center gap-4"
                style={{ background: `${p.color}08`, borderBottom: `1px solid ${p.color}15` }}
              >
                <span
                  className="text-3xl font-black opacity-30"
                  style={{ color: p.color }}
                >
                  {p.num}
                </span>
                <div className="flex-1">
                  <h3 className="font-black text-white text-base">{p.name}</h3>
                  <div className="flex gap-2 mt-1">
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{
                        background: `${difficultyColor[p.difficulty]}12`,
                        color: difficultyColor[p.difficulty],
                        border: `1px solid ${difficultyColor[p.difficulty]}25`,
                      }}
                    >
                      {p.difficulty}
                    </span>
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{
                        background: `${impactColor[p.hiringImpact]}12`,
                        color: impactColor[p.hiringImpact],
                        border: `1px solid ${impactColor[p.hiringImpact]}25`,
                      }}
                    >
                      Hiring Impact: {p.hiringImpact}
                    </span>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Features */}
                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Features</div>
                  <ul className="space-y-1">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-slate-400">
                        <span style={{ color: p.color }} className="mt-0.5 flex-shrink-0">▸</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Architecture + Tools + Why */}
                <div className="space-y-3">
                  <div>
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Architecture</div>
                    <p className="text-xs text-slate-500 leading-relaxed">{p.architecture}</p>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Tools</div>
                    <div className="flex flex-wrap gap-1">
                      {p.tools.map((t) => (
                        <span
                          key={t}
                          className="text-xs px-2 py-0.5 rounded-full"
                          style={{
                            background: `${p.color}10`,
                            border: `1px solid ${p.color}20`,
                            color: p.color,
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div
                    className="rounded-lg p-3"
                    style={{ background: `${p.color}08`, border: `1px solid ${p.color}20` }}
                  >
                    <div className="text-xs font-bold mb-1" style={{ color: p.color }}>Why Build This?</div>
                    <p className="text-xs text-slate-400 leading-relaxed">{p.why}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
