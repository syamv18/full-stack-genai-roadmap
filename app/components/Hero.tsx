export default function Hero() {
  const outcomes = [
    { label: "LLM Integration", color: "#6366f1" },
    { label: "RAG Systems", color: "#8b5cf6" },
    { label: "AI Agents", color: "#22d3ee" },
    { label: "Vector DBs", color: "#10b981" },
    { label: "MCP Protocol", color: "#f59e0b" },
    { label: "Prompt Engineering", color: "#ef4444" },
    { label: "Production Deploy", color: "#ec4899" },
    { label: "AI SaaS", color: "#a78bfa" },
  ];

  const stats = [
    { value: "8", label: "Structured Weeks" },
    { value: "16+", label: "Mini Projects" },
    { value: "10", label: "Capstone MVPs" },
    { value: "40+", label: "Production Tools" },
  ];

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 py-24"
      style={{ background: "#0a0a0f" }}
    >
      {/* Background layers */}
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute inset-0 hero-glow" />

      {/* Floating orbs */}
      <div
        className="absolute top-32 left-16 w-72 h-72 rounded-full float"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)",
          animationDelay: "0s",
        }}
      />
      <div
        className="absolute bottom-32 right-16 w-96 h-96 rounded-full float"
        style={{
          background: "radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)",
          animationDelay: "2s",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/5 mb-8">
          <span className="pulse-soft w-1.5 h-1.5 rounded-full bg-indigo-400 inline-block" />
          <span className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">
            Full Stack Gen AI Developer · 60-Day Program
          </span>
        </div>

        {/* Main title */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-none mb-6">
          <span className="text-white">From Web Dev</span>
          <br />
          <span className="gradient-text">to AI Engineer</span>
          <br />
          <span className="text-white">in 60 Days</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed mb-4">
          A battle-tested, execution-first roadmap built for{" "}
          <span className="text-white font-medium">React, Full Stack & JavaScript developers</span>
          {" "}who want to build and ship real Gen AI products — not just watch tutorials.
        </p>
        <p className="text-sm text-slate-500 max-w-xl mx-auto mb-12">
          No fluff. No endless theory. Just what you need to build AI apps, RAG systems, agents,
          and deploy production-grade Gen AI products that actually work.
        </p>

        {/* CTA area */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <a
            href="#roadmap"
            className="shimmer-btn text-white font-bold text-sm px-8 py-3.5 rounded-full shadow-lg shadow-indigo-500/25"
          >
            Start the Roadmap
          </a>
          <a
            href="#projects"
            className="text-sm font-semibold px-8 py-3.5 rounded-full border border-slate-700 text-slate-300 hover:border-indigo-500/50 hover:text-white transition-all"
          >
            View Projects
          </a>
        </div>

        {/* Outcome pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-16">
          {outcomes.map((o) => (
            <span
              key={o.label}
              className="text-xs font-semibold px-3 py-1.5 rounded-full"
              style={{
                background: `${o.color}14`,
                border: `1px solid ${o.color}30`,
                color: o.color,
              }}
            >
              {o.label}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass-card rounded-xl p-4 text-center"
            >
              <div className="text-3xl font-black gradient-text mb-1">{s.value}</div>
              <div className="text-xs text-slate-500 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-slate-600 to-transparent" />
      </div>
    </section>
  );
}
