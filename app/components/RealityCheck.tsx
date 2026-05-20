const comparisons = [
  {
    tutorial: "Copy a prompt from a tutorial, paste it into Playground, it works perfectly.",
    reality: "Production prompts need versioning, evaluation datasets, and regression tests — one change breaks 10 things.",
    tutorialLabel: "Tutorial World",
    realityLabel: "Production Reality",
    insight: "Treat prompts as code: version control, test coverage, and staged rollouts.",
  },
  {
    tutorial: "Build a ChatGPT clone that streams responses in a demo. Ship it.",
    reality: "Production chat apps need rate limiting, conversation DB, context window management, cost controls, and abuse prevention.",
    tutorialLabel: "Tutorial World",
    realityLabel: "Production Reality",
    insight: "A demo becoming a product adds 5× more engineering work. Plan for it.",
  },
  {
    tutorial: "Embed documents, do a similarity search, pass to LLM — RAG is done.",
    reality: "Bad retrieval is the #1 RAG failure mode. You need hybrid search, reranking, evaluation metrics, and chunking iteration.",
    tutorialLabel: "Tutorial World",
    realityLabel: "Production Reality",
    insight: "If retrieval fails, generation always fails. Invest in retrieval quality first.",
  },
  {
    tutorial: "LLMs are smart — they'll figure out the right answer automatically.",
    reality: "LLMs hallucinate confidently. Production apps need grounding, citations, self-verification steps, and output validation.",
    tutorialLabel: "Tutorial World",
    realityLabel: "Production Reality",
    insight: "Assume every LLM output is wrong until your eval suite proves otherwise.",
  },
  {
    tutorial: "Write a prompt, call the API, show the response. Done in 10 minutes.",
    reality: "Real workflows: retry logic, timeout handling, fallback models, streaming errors, partial response recovery, cost tracking.",
    tutorialLabel: "Tutorial World",
    realityLabel: "Production Reality",
    insight: "OpenAI's 99.9% uptime = 8.7 hours of downtime per year. Design for failure.",
  },
  {
    tutorial: "AI agents are magic — give them tools and they do everything autonomously.",
    reality: "Agents loop, hallucinate tool calls, get stuck in cycles, and fail non-deterministically. They need guardrails, max iterations, and human checkpoints.",
    tutorialLabel: "Tutorial World",
    realityLabel: "Production Reality",
    insight: "Every agent needs an exit condition, error budget, and observable logs.",
  },
  {
    tutorial: "Test with your own data, looks great, ship to production.",
    reality: "Production monitoring: LangSmith traces, token cost dashboards, latency P95, error rate alerts, and weekly evals.",
    tutorialLabel: "Tutorial World",
    realityLabel: "Production Reality",
    insight: "You can't optimize what you don't measure. Instrument everything from day 1.",
  },
  {
    tutorial: "AI will replace developers — no code needed, just prompts.",
    reality: "AI amplifies developers. The most valuable engineers know when NOT to use AI and how to build reliable systems around it.",
    tutorialLabel: "Tutorial World",
    realityLabel: "Production Reality",
    insight: "The skill is knowing how to architect reliable systems that use AI as a component.",
  },
];

export default function RealityCheck() {
  return (
    <section id="reality" className="relative py-24 px-6" style={{ background: "#0c0c14" }}>
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/5 mb-4">
            <span className="text-xs font-semibold tracking-widest text-amber-400 uppercase">Unfiltered</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Theory{" "}
            <span className="text-slate-600 font-light">→</span>
            {" "}
            <span className="gradient-text-warm">Production Reality</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            What tutorials show you vs. what building real AI products actually looks like.
            Read this before you start — it will save you weeks of frustration.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-12">
          {comparisons.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-800/60 overflow-hidden"
              style={{ background: "rgba(15,15,25,0.8)" }}
            >
              <div className="grid grid-cols-2 divide-x divide-slate-800">
                {/* Tutorial side */}
                <div className="p-4">
                  <div className="flex items-center gap-1.5 mb-3">
                    <span className="w-2 h-2 rounded-full bg-slate-600" />
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                      {item.tutorialLabel}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.tutorial}</p>
                </div>

                {/* Reality side */}
                <div className="p-4" style={{ background: "rgba(99,102,241,0.04)" }}>
                  <div className="flex items-center gap-1.5 mb-3">
                    <span className="w-2 h-2 rounded-full bg-indigo-500" />
                    <span className="text-xs font-bold text-indigo-400 uppercase tracking-wide">
                      {item.realityLabel}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.reality}</p>
                </div>
              </div>

              {/* Insight */}
              <div className="px-4 py-3 border-t border-slate-800/60" style={{ background: "rgba(245,158,11,0.04)" }}>
                <div className="flex items-start gap-2">
                  <span className="text-amber-500 text-xs mt-0.5 flex-shrink-0">◆</span>
                  <p className="text-xs text-amber-400/80 leading-relaxed">{item.insight}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom callout */}
        <div
          className="rounded-2xl p-8 text-center border border-indigo-500/20"
          style={{ background: "rgba(99,102,241,0.06)" }}
        >
          <h3 className="text-xl font-black text-white mb-3">
            The Mindset Shift That Changes Everything
          </h3>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm leading-relaxed">
            Stop thinking &quot;how do I make AI do this?&quot; and start thinking
            &quot;how do I build a reliable system that uses AI as one component?&quot;
            The best AI engineers are systems thinkers first, AI practitioners second.
            This roadmap trains both skills simultaneously.
          </p>
        </div>
      </div>
    </section>
  );
}
