const categories = [
  {
    name: "LLM Providers",
    color: "#6366f1",
    icon: "◈",
    tools: [
      { name: "OpenAI GPT-4o", note: "Industry standard, best ecosystem" },
      { name: "Anthropic Claude", note: "Best for long context, reasoning" },
      { name: "Google Gemini", note: "Multimodal, competitive pricing" },
      { name: "Mistral AI", note: "Open-weight, self-hostable" },
      { name: "Groq", note: "Ultra-fast inference" },
      { name: "Together AI", note: "Open source model hosting" },
    ],
  },
  {
    name: "Vector Databases",
    color: "#8b5cf6",
    icon: "◉",
    tools: [
      { name: "Pinecone", note: "Managed, production-grade, scalable" },
      { name: "ChromaDB", note: "Local dev, open source, easy to start" },
      { name: "Weaviate", note: "Hybrid search, self-hostable" },
      { name: "Qdrant", note: "High performance, Rust-based" },
      { name: "Supabase pgvector", note: "PostgreSQL vector extension" },
      { name: "Turbopuffer", note: "Fast, cost-effective managed vector DB" },
    ],
  },
  {
    name: "AI Frameworks",
    color: "#22d3ee",
    icon: "◆",
    tools: [
      { name: "LangChain", note: "Most popular, huge ecosystem" },
      { name: "LangGraph", note: "Agent workflows, stateful graphs" },
      { name: "LlamaIndex", note: "RAG-specialized, data connectors" },
      { name: "Instructor", note: "Structured outputs with Pydantic" },
      { name: "DSPy", note: "Programmatic prompt optimization" },
      { name: "Haystack", note: "Production RAG pipelines" },
    ],
  },
  {
    name: "AI Agent Frameworks",
    color: "#10b981",
    icon: "◎",
    tools: [
      { name: "LangGraph", note: "Stateful, graph-based agents" },
      { name: "CrewAI", note: "Multi-agent collaboration" },
      { name: "AutoGen", note: "Conversational multi-agent" },
      { name: "OpenAI Swarm", note: "Lightweight agent coordination" },
      { name: "MCP SDK", note: "Tool connectivity standard" },
      { name: "Browser Use", note: "Web browsing agents" },
    ],
  },
  {
    name: "Frontend",
    color: "#f59e0b",
    icon: "◐",
    tools: [
      { name: "Next.js 14", note: "App Router, RSC, streaming" },
      { name: "React", note: "Component-based UI foundation" },
      { name: "Vercel AI SDK", note: "useChat, streaming, hooks" },
      { name: "Tailwind CSS", note: "Utility-first styling" },
      { name: "shadcn/ui", note: "Accessible component library" },
      { name: "Framer Motion", note: "Animation library" },
    ],
  },
  {
    name: "Backend",
    color: "#ef4444",
    icon: "◑",
    tools: [
      { name: "FastAPI", note: "Python, async, auto-docs" },
      { name: "Node.js + Express", note: "JS backend, huge ecosystem" },
      { name: "Hono", note: "Ultra-fast edge-compatible" },
      { name: "Prisma", note: "Type-safe ORM" },
      { name: "PostgreSQL", note: "Relational DB with pgvector" },
      { name: "Redis / Upstash", note: "Caching, rate limiting, queues" },
    ],
  },
  {
    name: "Deployment",
    color: "#ec4899",
    icon: "◒",
    tools: [
      { name: "Vercel", note: "Frontend + edge functions" },
      { name: "Railway", note: "Backend containers, databases" },
      { name: "Render", note: "Full-stack deployment" },
      { name: "Docker", note: "Containerization standard" },
      { name: "GitHub Actions", note: "CI/CD automation" },
      { name: "AWS / GCP", note: "Enterprise-grade cloud" },
    ],
  },
  {
    name: "Monitoring & Observability",
    color: "#a78bfa",
    icon: "◓",
    tools: [
      { name: "LangSmith", note: "LLM tracing and evaluation" },
      { name: "Helicone", note: "Cost + latency monitoring" },
      { name: "Braintrust", note: "AI evals and datasets" },
      { name: "Sentry", note: "Error tracking" },
      { name: "PostHog", note: "Product analytics" },
      { name: "Prometheus + Grafana", note: "Infrastructure metrics" },
    ],
  },
  {
    name: "Authentication",
    color: "#67e8f9",
    icon: "▣",
    tools: [
      { name: "Clerk", note: "Best DX, pre-built components" },
      { name: "Auth.js (NextAuth)", note: "Open source, flexible" },
      { name: "Supabase Auth", note: "Integrated with Supabase DB" },
      { name: "Firebase Auth", note: "Google ecosystem" },
      { name: "Lucia", note: "Lightweight, self-hosted" },
      { name: "WorkOS", note: "Enterprise SSO/SAML" },
    ],
  },
  {
    name: "Workflow Automation",
    color: "#86efac",
    icon: "▦",
    tools: [
      { name: "n8n", note: "Open-source, self-hostable" },
      { name: "Zapier", note: "No-code integrations" },
      { name: "Make (Integromat)", note: "Visual workflow builder" },
      { name: "Prefect", note: "Python workflow orchestration" },
      { name: "Temporal", note: "Durable execution engine" },
      { name: "Trigger.dev", note: "Developer-first background jobs" },
    ],
  },
];

export default function ToolsEcosystem() {
  return (
    <section id="stack" className="relative py-24 px-6" style={{ background: "#0c0c14" }}>
      <div className="absolute inset-0 grid-bg opacity-25" />
      <div className="absolute inset-0 section-glow-right" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-500/5 mb-4">
            <span className="text-xs font-semibold tracking-widest text-violet-400 uppercase">Ecosystem</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            The{" "}
            <span className="gradient-text">Tools Ecosystem</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Every tool you need across the full Gen AI engineering stack — organized by category.
          </p>
        </div>

        {/* Tools grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="rounded-2xl overflow-hidden border"
              style={{
                background: "rgba(13,13,22,0.9)",
                borderColor: `${cat.color}20`,
              }}
            >
              {/* Category header */}
              <div
                className="px-4 py-3 flex items-center gap-2 border-b"
                style={{ background: `${cat.color}08`, borderColor: `${cat.color}15` }}
              >
                <span style={{ color: cat.color }} className="text-base">{cat.icon}</span>
                <span className="text-xs font-black text-white">{cat.name}</span>
              </div>

              {/* Tools list */}
              <div className="p-3 space-y-2">
                {cat.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-lg px-3 py-2 transition-colors"
                    style={{ background: `${cat.color}06` }}
                  >
                    <div className="text-xs font-bold text-white">{tool.name}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{tool.note}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Recommended stack callout */}
        <div className="mt-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-black text-white">
              Recommended{" "}
              <span className="gradient-text">MVP Stack</span>
            </h3>
            <p className="text-sm text-slate-500 mt-2">The opinionated, battle-tested stack for shipping your first AI SaaS in 60 days</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { layer: "Frontend", choice: "Next.js 14 + Tailwind + shadcn", color: "#6366f1" },
              { layer: "AI", choice: "OpenAI GPT-4o + Anthropic Claude", color: "#8b5cf6" },
              { layer: "RAG", choice: "Pinecone + LangChain + LlamaIndex", color: "#22d3ee" },
              { layer: "Backend", choice: "FastAPI + PostgreSQL + Prisma", color: "#10b981" },
              { layer: "Auth", choice: "Clerk", color: "#f59e0b" },
              { layer: "Deploy", choice: "Vercel + Railway + Docker", color: "#ef4444" },
            ].map((item) => (
              <div
                key={item.layer}
                className="rounded-xl p-4 text-center border"
                style={{
                  background: `${item.color}08`,
                  borderColor: `${item.color}20`,
                }}
              >
                <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{item.layer}</div>
                <div className="text-xs text-white font-semibold leading-snug">{item.choice}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
