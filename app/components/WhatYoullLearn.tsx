const cards = [
  {
    icon: "◈",
    title: "AI Agents",
    color: "#6366f1",
    difficulty: "Intermediate",
    explanation: "Build autonomous AI systems that can reason, plan, and execute multi-step tasks without human intervention.",
    useCase: "Customer support bots, research assistants, automated code reviewers",
    tools: ["LangGraph", "OpenAI", "LangChain", "CrewAI"],
  },
  {
    icon: "◉",
    title: "RAG Systems",
    color: "#8b5cf6",
    difficulty: "Intermediate",
    explanation: "Retrieval-Augmented Generation — make LLMs answer questions using your own private data and documents.",
    useCase: "PDF chatbots, knowledge bases, company-specific Q&A systems",
    tools: ["Pinecone", "ChromaDB", "OpenAI Embeddings", "LangChain"],
  },
  {
    icon: "◆",
    title: "Prompt Engineering",
    color: "#22d3ee",
    difficulty: "Beginner",
    explanation: "Design, test, and optimize prompts to reliably extract the exact outputs you need from any LLM.",
    useCase: "JSON extraction, classification, structured data, chain-of-thought",
    tools: ["OpenAI Playground", "PromptLayer", "Claude", "Gemini"],
  },
  {
    icon: "◎",
    title: "LLM APIs",
    color: "#10b981",
    difficulty: "Beginner",
    explanation: "Integrate powerful language models into your apps via API — streaming, function calling, and tool use.",
    useCase: "Chat apps, summarization, code generation, content creation",
    tools: ["OpenAI API", "Anthropic API", "Google Gemini", "Mistral"],
  },
  {
    icon: "◐",
    title: "AI Chat Apps",
    color: "#f59e0b",
    difficulty: "Beginner",
    explanation: "Build full-stack chat interfaces with real-time streaming, history management, and multi-model support.",
    useCase: "Custom ChatGPT clones, support systems, AI tutors",
    tools: ["Next.js", "Vercel AI SDK", "React", "FastAPI"],
  },
  {
    icon: "◑",
    title: "Vector Databases",
    color: "#ef4444",
    difficulty: "Intermediate",
    explanation: "Store and retrieve high-dimensional embeddings with millisecond-level similarity search at scale.",
    useCase: "Semantic search, recommendation engines, document retrieval",
    tools: ["Pinecone", "Weaviate", "ChromaDB", "Qdrant"],
  },
  {
    icon: "◒",
    title: "Memory Systems",
    color: "#ec4899",
    difficulty: "Advanced",
    explanation: "Build AI that actually remembers — short-term context, long-term user preferences, and semantic recall.",
    useCase: "Personalized assistants, CRM AI, adaptive learning platforms",
    tools: ["Mem0", "Redis", "PostgreSQL", "LangChain Memory"],
  },
  {
    icon: "◓",
    title: "AI Workflows",
    color: "#a78bfa",
    difficulty: "Intermediate",
    explanation: "Chain multiple AI tasks into reliable, observable pipelines that handle complex multi-step processes.",
    useCase: "Document processing, content pipelines, data enrichment",
    tools: ["LangGraph", "n8n", "LangChain", "Prefect"],
  },
  {
    icon: "▣",
    title: "AI SaaS",
    color: "#67e8f9",
    difficulty: "Advanced",
    explanation: "Build subscription-based AI products with auth, billing, usage limits, and multi-tenant architecture.",
    useCase: "AI writing tools, AI analytics platforms, B2B AI products",
    tools: ["Next.js", "Stripe", "Clerk", "PostgreSQL"],
  },
  {
    icon: "▦",
    title: "Deployment",
    color: "#6ee7b7",
    difficulty: "Intermediate",
    explanation: "Ship AI apps to production with Docker, CI/CD, auto-scaling, and cost-aware infrastructure.",
    useCase: "Production AI services, API backends, scalable AI pipelines",
    tools: ["Vercel", "Railway", "Docker", "GitHub Actions"],
  },
  {
    icon: "▤",
    title: "Fine-tuning Basics",
    color: "#fcd34d",
    difficulty: "Advanced",
    explanation: "Customize base models on your domain data for improved accuracy, tone, and task-specific performance.",
    useCase: "Domain-specific chatbots, code assistants, classification models",
    tools: ["OpenAI Fine-tuning", "Hugging Face", "Unsloth", "LoRA"],
  },
  {
    icon: "▥",
    title: "Evaluation",
    color: "#fca5a5",
    difficulty: "Intermediate",
    explanation: "Systematically measure AI output quality, detect regressions, and improve models over time.",
    useCase: "Quality assurance, A/B testing prompts, production monitoring",
    tools: ["Ragas", "LangSmith", "TruLens", "Promptfoo"],
  },
  {
    icon: "▧",
    title: "AI Automation",
    color: "#c4b5fd",
    difficulty: "Intermediate",
    explanation: "Automate repetitive business tasks using AI-powered workflows triggered by events, schedules, or APIs.",
    useCase: "Email routing, content moderation, data enrichment, report generation",
    tools: ["n8n", "Zapier", "LangChain", "OpenAI"],
  },
  {
    icon: "▨",
    title: "MCP Protocol",
    color: "#93c5fd",
    difficulty: "Advanced",
    explanation: "Model Context Protocol — the standard for connecting AI models to tools, data sources, and APIs.",
    useCase: "Connecting Claude to databases, file systems, external APIs",
    tools: ["MCP SDK", "Claude", "LangChain Tools", "OpenAI Tools"],
  },
  {
    icon: "▩",
    title: "Multi-Agent Systems",
    color: "#86efac",
    difficulty: "Advanced",
    explanation: "Orchestrate multiple specialized AI agents that collaborate, delegate, and cross-check each other.",
    useCase: "Complex research pipelines, autonomous coding teams, AI project managers",
    tools: ["CrewAI", "LangGraph", "AutoGen", "OpenAI Swarm"],
  },
];

const difficultyColor: Record<string, string> = {
  Beginner: "#10b981",
  Intermediate: "#f59e0b",
  Advanced: "#ef4444",
};

export default function WhatYoullLearn() {
  return (
    <section id="learn" className="relative py-24 px-6" style={{ background: "#0a0a0f" }}>
      <div className="absolute inset-0 dot-bg opacity-40" />
      <div className="absolute inset-0 section-glow-left" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/20 bg-purple-500/5 mb-4">
            <span className="text-xs font-semibold tracking-widest text-purple-400 uppercase">Curriculum</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            What You&apos;ll{" "}
            <span className="gradient-text">Master</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            15 core competencies that transform you from a web developer into a
            production-ready Gen AI engineer.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {cards.map((card) => (
            <div
              key={card.title}
              className="glass-card rounded-2xl p-5 transition-all duration-300 cursor-default group"
            >
              {/* Icon + difficulty */}
              <div className="flex items-center justify-between mb-4">
                <span
                  className="text-2xl"
                  style={{ color: card.color }}
                >
                  {card.icon}
                </span>
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{
                    color: difficultyColor[card.difficulty],
                    background: `${difficultyColor[card.difficulty]}15`,
                    border: `1px solid ${difficultyColor[card.difficulty]}30`,
                  }}
                >
                  {card.difficulty}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-sm font-bold text-white mb-2">{card.title}</h3>

              {/* Explanation */}
              <p className="text-xs text-slate-400 leading-relaxed mb-3">{card.explanation}</p>

              {/* Use case */}
              <div className="mb-3">
                <span className="text-xs text-slate-600 font-semibold uppercase tracking-wide">Use Case</span>
                <p className="text-xs text-slate-500 mt-0.5">{card.useCase}</p>
              </div>

              {/* Tools */}
              <div className="flex flex-wrap gap-1">
                {card.tools.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      background: `${card.color}10`,
                      border: `1px solid ${card.color}25`,
                      color: card.color,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
