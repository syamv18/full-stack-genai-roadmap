const weeks = [
  {
    num: 1,
    color: "#6366f1",
    theme: "Python + AI Foundations",
    objective: "Get production-ready with Python for AI development and make your first real LLM API calls.",
    hours: "15–20 hrs",
    level: "Beginner-friendly",
    concepts: [
      "Python data types, functions, classes, list comprehensions",
      "Working with APIs: requests, headers, auth, error handling",
      "JSON parsing, manipulation, and structured data",
      "Async/await in Python for non-blocking AI calls",
      "FastAPI: routes, Pydantic models, middleware, CORS",
      "OpenAI SDK: chat completions, streaming, parameters",
      "LLM fundamentals: how transformers work at a high level",
      "Tokens, context windows, temperature, top-p explained",
      "Cost estimation: calculating API spend before building",
    ],
    tools: ["Python 3.11+", "FastAPI", "OpenAI SDK", "Pydantic", "httpx", "uvicorn", "python-dotenv"],
    project: {
      name: "AI Text Summarizer API",
      description: "Build a FastAPI backend that accepts any URL or text blob, sends it to OpenAI, and returns structured summaries with key points, sentiment, and reading time estimate.",
      stack: "FastAPI + OpenAI + Pydantic",
    },
    production: [
      "Always set max_tokens limits — runaway completions cost real money",
      "Never hardcode API keys — use .env and python-dotenv from day 1",
      "Implement retry logic with exponential backoff for rate limits",
      "Log every API call with token counts to track costs",
    ],
    mistakes: [
      "Using synchronous code for I/O-heavy AI calls (kills performance)",
      "Not handling API timeouts — OpenAI can take 30+ seconds",
      "Ignoring context window limits and sending huge prompts",
      "Building without a requirements.txt from the start",
    ],
    deliverables: [
      "Working FastAPI server with /summarize and /analyze endpoints",
      "OpenAI integration with streaming support",
      "Proper error handling and response validation",
      "README with API documentation",
    ],
    advanced: ["LangChain basics", "OpenAI Assistants API", "Streaming with Server-Sent Events"],
  },
  {
    num: 2,
    color: "#8b5cf6",
    theme: "Prompt Engineering + AI UX",
    objective: "Master the craft of writing prompts that produce reliable, structured, production-grade outputs.",
    hours: "12–18 hrs",
    level: "Beginner-friendly",
    concepts: [
      "Zero-shot, few-shot, and chain-of-thought prompting",
      "System prompts: role, context, constraints, output format",
      "JSON mode and structured output extraction",
      "Prompt chaining: breaking complex tasks into steps",
      "Instruction following: how to get LLMs to comply reliably",
      "Prompt testing: systematic evaluation of output quality",
      "Handling hallucinations: grounding, citations, self-check",
      "Temperature strategies: creative vs deterministic tasks",
      "Prompt versioning and A/B testing methodology",
    ],
    tools: ["OpenAI Playground", "PromptLayer", "Claude API", "Instructor (Python)", "LangSmith"],
    project: {
      name: "AI Resume Analyzer",
      description: "Upload a resume (PDF/text), extract structured data (skills, experience, gaps), generate improvement suggestions, and score against a job description — all via chained prompts.",
      stack: "FastAPI + OpenAI + Instructor + Next.js",
    },
    production: [
      "Store prompts in version control — prompts are code",
      "Use Instructor library to guarantee structured JSON outputs",
      "Test prompts against edge cases: empty input, foreign language, malformed data",
      "Separate system prompts from user prompts in your codebase",
    ],
    mistakes: [
      "Writing overly long system prompts that confuse the model",
      "Not testing prompts with adversarial inputs",
      "Using temperature=1 for extraction tasks (use 0 or 0.1)",
      "Hardcoding prompts inside API handlers instead of config files",
    ],
    deliverables: [
      "Prompt library with 10+ tested, reusable prompt templates",
      "AI Resume Analyzer with scoring and structured JSON output",
      "Prompt testing notebook with evaluation metrics",
      "Documentation of prompt patterns used",
    ],
    advanced: ["DSPy for programmatic prompt optimization", "Constitutional AI", "Self-consistency prompting"],
  },
  {
    num: 3,
    color: "#22d3ee",
    theme: "RAG Fundamentals",
    objective: "Build Retrieval-Augmented Generation systems that let LLMs answer questions from your private data.",
    hours: "18–25 hrs",
    level: "Intermediate",
    concepts: [
      "What embeddings are: semantic vectors in high-dimensional space",
      "Chunking strategies: fixed-size, semantic, recursive, sliding window",
      "Vector databases: indexing, namespaces, metadata filtering",
      "Cosine similarity vs dot product vs Euclidean distance",
      "Retrieval pipeline: embed query → search → rerank → generate",
      "Hybrid search: combining keyword (BM25) + semantic search",
      "Reranking: cross-encoder models to improve retrieval quality",
      "Context stuffing: how many chunks to include in context",
      "Evaluating RAG: precision, recall, faithfulness, relevance",
    ],
    tools: ["Pinecone", "ChromaDB", "Weaviate", "OpenAI Embeddings", "LangChain", "Ragas", "PyPDF2", "tiktoken"],
    project: {
      name: "PDF Chat App",
      description: "Upload any PDF, automatically chunk and embed it, store in vector DB, then chat with it. Includes source citations, multi-document support, and conversation history.",
      stack: "Next.js + FastAPI + Pinecone + OpenAI + LangChain",
    },
    production: [
      "Chunk size matters: 512 tokens with 50-token overlap is a good starting point",
      "Always store metadata (page number, source, date) with embeddings",
      "Use async batch embedding for large documents — don't embed one by one",
      "Implement caching: don't re-embed unchanged documents",
    ],
    mistakes: [
      "Using only semantic search — keyword fallback catches exact matches",
      "Chunks too large (lose precision) or too small (lose context)",
      "Not cleaning PDFs first — garbage in, garbage out",
      "No evaluation pipeline — you won't know if RAG is actually working",
    ],
    deliverables: [
      "PDF Chat App with source citation and multi-doc support",
      "Vector database setup with proper metadata schema",
      "Evaluation report showing retrieval accuracy",
      "Reusable RAG pipeline module",
    ],
    advanced: ["Graph RAG", "Agentic RAG", "ColBERT late interaction", "HyDE (Hypothetical Document Embeddings)"],
  },
  {
    num: 4,
    color: "#10b981",
    theme: "Full Stack AI Apps",
    objective: "Build complete, production-grade AI applications with React frontend, streaming, auth, and proper backend architecture.",
    hours: "20–28 hrs",
    level: "Intermediate",
    concepts: [
      "Vercel AI SDK: useChat, useCompletion, streaming hooks",
      "Server-Sent Events (SSE) for real-time streaming in React",
      "Building chat UIs: message bubbles, typing indicators, markdown rendering",
      "Next.js App Router + API routes for AI backends",
      "Clerk or Auth.js for authentication with AI gating",
      "Rate limiting: per-user request caps with Redis/Upstash",
      "Usage tracking: token counts, cost per user, billing logic",
      "API key management: per-user keys, encryption, rotation",
      "Error states: graceful degradation when AI fails",
    ],
    tools: ["Next.js 14", "Vercel AI SDK", "React", "Tailwind", "Clerk", "Upstash Redis", "shadcn/ui", "Prisma"],
    project: {
      name: "AI SaaS Dashboard",
      description: "A multi-feature AI dashboard with: chat interface, document analyzer, prompt library, usage analytics, and per-user API key management. Full auth, billing hooks, and rate limiting.",
      stack: "Next.js + Clerk + Upstash + OpenAI + Prisma + PostgreSQL",
    },
    production: [
      "Stream responses — users abandon after 3 seconds of blank loading",
      "Implement per-user rate limiting from day 1, not as an afterthought",
      "Use optimistic UI updates for chat — don't wait for full response",
      "Store conversation history in a database, not just client state",
    ],
    mistakes: [
      "Blocking UI during AI generation (no streaming = terrible UX)",
      "Not handling token limits — long conversations will hit context limits",
      "Storing OpenAI API keys in the frontend (massive security risk)",
      "No loading/error states — AI calls fail regularly in production",
    ],
    deliverables: [
      "Full-stack AI SaaS app with authentication and user management",
      "Streaming chat interface with conversation history",
      "Usage dashboard with token tracking and cost estimates",
      "Deployed to Vercel with environment variable management",
    ],
    advanced: ["Stripe integration", "Multi-model support", "Webhook-driven AI pipelines", "Edge functions for AI"],
  },
  {
    num: 5,
    color: "#f59e0b",
    theme: "AI Agents + MCP Protocol",
    objective: "Build AI agents that can use tools, browse the web, write code, and complete multi-step tasks autonomously.",
    hours: "22–30 hrs",
    level: "Intermediate-Advanced",
    concepts: [
      "Tool calling: defining functions LLMs can invoke",
      "ReAct pattern: Reasoning + Acting loops for agents",
      "LangGraph: stateful agent graphs with conditional edges",
      "Model Context Protocol (MCP): standardized tool connectivity",
      "Multi-step reasoning: planning, execution, reflection",
      "Tool reliability: handling tool errors and fallbacks",
      "Agent memory: episodic memory within a workflow",
      "Human-in-the-loop: approval checkpoints in agent flows",
      "Parallelism: running multiple agent sub-tasks simultaneously",
    ],
    tools: ["LangGraph", "OpenAI Tool Calling", "MCP SDK", "CrewAI", "Tavily Search", "E2B Code Interpreter", "FastAPI"],
    project: {
      name: "AI Research Agent",
      description: "An autonomous agent that takes a research topic, searches the web (Tavily), reads PDFs, extracts key information, cross-references sources, writes a structured report, and saves it to Notion.",
      stack: "LangGraph + OpenAI + Tavily + MCP + FastAPI",
    },
    production: [
      "Always set max iterations on agent loops — infinite loops are real",
      "Log every tool call with inputs/outputs for debugging",
      "Implement timeouts on tool calls — web scraping can hang",
      "Use structured tool outputs (Pydantic) to prevent agent confusion",
    ],
    mistakes: [
      "Agents without memory — they repeat actions already taken",
      "No guardrails — agents will do wild things without constraints",
      "Underestimating latency — a 10-step agent can take 60+ seconds",
      "Not testing edge cases: tool unavailable, API errors, malformed data",
    ],
    deliverables: [
      "AI Research Agent with web search and document reading",
      "MCP server connecting agent to external data sources",
      "LangGraph workflow with human-in-the-loop checkpoints",
      "Agent monitoring dashboard with step-by-step traces",
    ],
    advanced: ["AutoGen multi-agent debates", "OpenAI Swarm", "Browser-use agents", "Computer-use AI"],
  },
  {
    num: 6,
    color: "#ef4444",
    theme: "Memory + Context Engineering",
    objective: "Build AI systems that remember users, learn over time, and maintain context across sessions.",
    hours: "16–22 hrs",
    level: "Advanced",
    concepts: [
      "Short-term memory: in-session conversation buffers",
      "Long-term memory: persistent facts stored in vector DB",
      "Episodic memory: storing and retrieving past interactions",
      "Semantic memory: user preferences, extracted facts",
      "Context window management: summarization when context fills",
      "Memory retrieval: finding relevant past context for current query",
      "Personalization: adapting AI behavior based on user history",
      "Privacy: what to store, encrypt, and when to forget",
      "Memory compression: summarizing old memories to save tokens",
    ],
    tools: ["Mem0", "Redis", "Pinecone", "PostgreSQL", "LangChain Memory", "OpenAI", "Supabase"],
    project: {
      name: "Persistent AI Assistant",
      description: "A personal AI that remembers your preferences, past conversations, ongoing projects, and goals. Returns to it after a week and it picks up exactly where you left off.",
      stack: "Next.js + Mem0 + Pinecone + PostgreSQL + OpenAI",
    },
    production: [
      "Never store raw PII in memory — extract facts, not full messages",
      "Implement memory TTL: stale memories hurt more than no memories",
      "Use semantic deduplication to avoid redundant memory storage",
      "Test memory retrieval quality before shipping personalization",
    ],
    mistakes: [
      "Storing entire conversation history (burns tokens fast)",
      "No memory consolidation — memory grows unbounded and slow",
      "Forgetting to respect user privacy preferences",
      "Making memory retrieval synchronous — adds latency to every call",
    ],
    deliverables: [
      "Persistent AI assistant with cross-session memory",
      "Memory architecture docs with privacy considerations",
      "Benchmark: response quality with vs without memory",
      "User preference extraction and storage pipeline",
    ],
    advanced: ["GraphRAG for memory", "Episodic memory with time decay", "Federated memory across devices"],
  },
  {
    num: 7,
    color: "#ec4899",
    theme: "Deployment + Production Engineering",
    objective: "Ship AI applications to production with monitoring, cost controls, security, and scalability baked in.",
    hours: "18–24 hrs",
    level: "Intermediate",
    concepts: [
      "Containerizing AI apps with Docker: multi-stage builds",
      "Vercel deployment: environment variables, edge config, cron jobs",
      "Railway for backend AI services with persistent volumes",
      "CI/CD with GitHub Actions: test → build → deploy pipeline",
      "AI cost monitoring: per-user spend tracking and alerts",
      "LLM observability: LangSmith, Helicone, Braintrust",
      "Security: API key rotation, prompt injection prevention",
      "Rate limiting: Redis-based user quotas and burst limits",
      "Error tracking: Sentry for AI-specific error patterns",
    ],
    tools: ["Vercel", "Railway", "Docker", "GitHub Actions", "LangSmith", "Helicone", "Sentry", "Upstash", "Prometheus"],
    project: {
      name: "Production AI Product Deployment",
      description: "Take your Week 4 or Week 6 project and deploy it fully: Docker + Railway backend, Vercel frontend, GitHub Actions CI/CD, LangSmith monitoring, cost alerts, and security hardening.",
      stack: "Docker + Railway + Vercel + GitHub Actions + LangSmith",
    },
    production: [
      "Set spending limits on OpenAI dashboard before any public launch",
      "Use LangSmith or Helicone to trace every single LLM call",
      "Implement dead man's switches: auto-disable if costs spike",
      "Cache common LLM responses with semantic similarity matching",
    ],
    mistakes: [
      "Launching without rate limits — one viral tweet will bankrupt you",
      "No monitoring — you won't know the app is broken until users complain",
      "Deploying with development API keys to production",
      "Skipping health checks — container restarts silently fail",
    ],
    deliverables: [
      "Fully deployed AI app on Vercel + Railway",
      "CI/CD pipeline with automated tests and deployment",
      "LLM observability dashboard with cost tracking",
      "Security audit checklist completed",
    ],
    advanced: ["Kubernetes for AI workloads", "Model caching with vLLM", "Edge AI with WebGPU", "A/B testing models"],
  },
  {
    num: 8,
    color: "#a78bfa",
    theme: "Capstone + Portfolio Engineering",
    objective: "Build a production-grade MVP, polish your portfolio, and position yourself for AI engineering roles.",
    hours: "30–40 hrs",
    level: "All levels",
    concepts: [
      "MVP scoping: what to build vs what to cut for a portfolio piece",
      "Full architecture design: frontend, backend, AI layer, data layer",
      "GitHub portfolio optimization: READMEs, demos, architecture docs",
      "LinkedIn positioning for AI engineering roles",
      "Resume bullet points for AI projects (impact + metrics)",
      "Technical interview prep: system design for AI applications",
      "AI startup ideation: finding real problems worth solving",
      "Building in public: Twitter/X threads, case studies",
      "Freelancing AI projects: pricing, scoping, delivery",
    ],
    tools: ["GitHub", "Vercel", "Loom", "Excalidraw", "Notion", "LinkedIn", "Railway"],
    project: {
      name: "Production-Grade Gen AI MVP",
      description: "Build a complete, polished AI product from scratch: full frontend, backend, RAG or agent system, auth, billing hooks, monitoring, and deployed to production. Ready for your portfolio.",
      stack: "Your choice — apply everything from Weeks 1–7",
    },
    production: [
      "Your GitHub README is your resume — spend 20% of time on documentation",
      "Record a 3-minute Loom walkthrough of every portfolio project",
      "Measure and display real metrics: users, requests/day, cost per query",
      "Open source your projects — visibility compounds over time",
    ],
    mistakes: [
      "Building 10 mediocre projects instead of 3 excellent ones",
      "No demo video — recruiters won't run your code",
      "Generic project names: 'AI Chatbot' vs 'AI Legal Document Analyzer'",
      "Not deploying — a live URL is worth 10 GitHub repos",
    ],
    deliverables: [
      "3 production-ready portfolio projects with live demos",
      "Optimized GitHub profile with pinned repos",
      "LinkedIn profile updated for AI engineering roles",
      "Resume with AI project bullet points and metrics",
    ],
    advanced: ["Contributing to open-source AI projects", "Writing AI engineering blog posts", "Speaking at local meetups"],
  },
];

export default function WeeklyRoadmap() {
  return (
    <section id="roadmap" className="relative py-24 px-6" style={{ background: "#0a0a0f" }}>
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute inset-0 section-glow-right" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 mb-4">
            <span className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">8-Week Roadmap</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Your{" "}
            <span className="gradient-text">Week-by-Week</span>
            {" "}Plan
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Every week includes learning objectives, tools, a mini project, production-reality notes,
            and common mistakes to avoid.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical connector line */}
          <div
            className="absolute left-8 top-0 bottom-0 w-px hidden lg:block week-connector"
            style={{ opacity: 0.3 }}
          />

          <div className="space-y-8">
            {weeks.map((week) => (
              <div key={week.num} className="relative lg:pl-24">
                {/* Week number circle */}
                <div
                  className="hidden lg:flex absolute left-0 top-8 w-16 h-16 rounded-full items-center justify-center font-black text-lg border-2"
                  style={{
                    background: `${week.color}15`,
                    borderColor: `${week.color}50`,
                    color: week.color,
                  }}
                >
                  W{week.num}
                </div>

                {/* Card */}
                <div className="glass-card rounded-2xl overflow-hidden">
                  {/* Card header */}
                  <div
                    className="px-6 py-5 border-b"
                    style={{ borderColor: `${week.color}20`, background: `${week.color}08` }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span
                            className="lg:hidden font-black text-sm px-2.5 py-1 rounded-lg"
                            style={{ background: `${week.color}20`, color: week.color }}
                          >
                            Week {week.num}
                          </span>
                          <span
                            className="text-xs font-semibold px-2.5 py-1 rounded-full"
                            style={{ background: `${week.color}15`, color: week.color, border: `1px solid ${week.color}30` }}
                          >
                            {week.level}
                          </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black text-white">{week.theme}</h3>
                        <p className="text-sm text-slate-400 mt-1 max-w-2xl">{week.objective}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-slate-500 mb-1">Estimated Time</div>
                        <div
                          className="text-lg font-black"
                          style={{ color: week.color }}
                        >
                          {week.hours}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Left column */}
                    <div className="space-y-5">
                      {/* Core concepts */}
                      <div>
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">
                          Core Concepts
                        </h4>
                        <ul className="space-y-1.5">
                          {week.concepts.map((c) => (
                            <li key={c} className="flex items-start gap-2 text-sm text-slate-300">
                              <span style={{ color: week.color }} className="mt-1 text-xs flex-shrink-0">▸</span>
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tools */}
                      <div>
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">
                          Tools & Frameworks
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {week.tools.map((t) => (
                            <span
                              key={t}
                              className="text-xs px-2.5 py-1 rounded-full font-medium"
                              style={{
                                background: `${week.color}10`,
                                border: `1px solid ${week.color}25`,
                                color: week.color,
                              }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right column */}
                    <div className="space-y-5">
                      {/* Mini Project */}
                      <div
                        className="rounded-xl p-4 border"
                        style={{ background: `${week.color}08`, borderColor: `${week.color}25` }}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <span style={{ color: week.color }} className="text-sm">◆</span>
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Mini Project</span>
                        </div>
                        <div className="text-sm font-bold text-white mb-1">{week.project.name}</div>
                        <p className="text-xs text-slate-400 leading-relaxed mb-2">{week.project.description}</p>
                        <div className="text-xs text-slate-600">
                          Stack: <span className="text-slate-400">{week.project.stack}</span>
                        </div>
                      </div>

                      {/* Production Reality */}
                      <div>
                        <h4 className="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-3">
                          Production Reality
                        </h4>
                        <ul className="space-y-1.5">
                          {week.production.map((p) => (
                            <li key={p} className="flex items-start gap-2 text-xs text-slate-400">
                              <span className="text-emerald-500 mt-0.5 flex-shrink-0">✓</span>
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Common Mistakes */}
                      <div>
                        <h4 className="text-xs font-bold text-red-500 uppercase tracking-widest mb-3">
                          Common Mistakes
                        </h4>
                        <ul className="space-y-1.5">
                          {week.mistakes.map((m) => (
                            <li key={m} className="flex items-start gap-2 text-xs text-slate-400">
                              <span className="text-red-500 mt-0.5 flex-shrink-0">✗</span>
                              {m}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div
                    className="px-6 py-4 border-t grid grid-cols-1 sm:grid-cols-2 gap-4"
                    style={{ borderColor: `${week.color}15`, background: `${week.color}04` }}
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Deliverables</div>
                      <div className="flex flex-wrap gap-1.5">
                        {week.deliverables.map((d) => (
                          <span key={d} className="text-xs px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 border border-slate-700">
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Advanced Optional</div>
                      <div className="flex flex-wrap gap-1.5">
                        {week.advanced.map((a) => (
                          <span
                            key={a}
                            className="text-xs px-2 py-0.5 rounded-md"
                            style={{ background: `${week.color}10`, color: week.color, border: `1px solid ${week.color}20` }}
                          >
                            {a}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
