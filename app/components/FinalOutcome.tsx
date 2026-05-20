const outcomes = [
  {
    icon: "◈",
    title: "Build Production-Ready AI Apps",
    description:
      "Go from idea to deployed, monitored, scalable AI application — not just a demo that breaks when 10 people use it.",
    color: "#6366f1",
  },
  {
    icon: "◉",
    title: "Create AI SaaS Products",
    description:
      "Design subscription-based AI tools with auth, billing, rate limiting, and multi-tenant architecture from the ground up.",
    color: "#8b5cf6",
  },
  {
    icon: "◆",
    title: "Work as a Full Stack AI Engineer",
    description:
      "Own the entire AI stack: prompt design, backend integration, frontend streaming UI, vector pipelines, and deployment.",
    color: "#22d3ee",
  },
  {
    icon: "◎",
    title: "Freelance AI Engineering",
    description:
      "Command premium rates ($150–400/hr) building custom RAG systems, AI chatbots, and automation workflows for businesses.",
    color: "#10b981",
  },
  {
    icon: "◐",
    title: "Build AI Startups",
    description:
      "Ship an MVP in days, not months. Have the technical foundation to go from idea to revenue without hiring an AI team.",
    color: "#f59e0b",
  },
  {
    icon: "◑",
    title: "Understand Real-World AI Engineering",
    description:
      "Know what matters in production: evaluation, cost control, observability, guardrails, and when NOT to use AI.",
    color: "#ef4444",
  },
];

const roles = [
  { title: "AI Engineer", salary: "$140k–$220k", demand: "Explosive" },
  { title: "Full Stack AI Developer", salary: "$120k–$180k", demand: "Very High" },
  { title: "ML Platform Engineer", salary: "$150k–$240k", demand: "High" },
  { title: "AI Product Engineer", salary: "$130k–$200k", demand: "Very High" },
  { title: "AI Freelancer", salary: "$150–$400/hr", demand: "Growing fast" },
];

export default function FinalOutcome() {
  return (
    <section className="relative py-24 px-6 overflow-hidden" style={{ background: "#0c0c14" }}>
      <div className="absolute inset-0 grid-bg opacity-30" />
      {/* Large glow center */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(99,102,241,0.12) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/20 bg-indigo-500/5 mb-4">
            <span className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">Day 60 — You</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            After 60 Days,{" "}
            <span className="gradient-text">You Will Be Able To</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            This is not aspirational fluff. These are concrete, demonstrable outcomes
            you will have achieved by completing every week.
          </p>
        </div>

        {/* Outcomes grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {outcomes.map((outcome) => (
            <div
              key={outcome.title}
              className="glass-card rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
            >
              <span
                className="text-2xl block mb-4"
                style={{ color: outcome.color }}
              >
                {outcome.icon}
              </span>
              <h3 className="text-sm font-black text-white mb-2">{outcome.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{outcome.description}</p>
            </div>
          ))}
        </div>

        {/* Salary / Roles table */}
        <div className="glass-card rounded-2xl overflow-hidden mb-12">
          <div className="px-6 py-4 border-b border-slate-800">
            <h3 className="text-sm font-black text-white">Market Opportunities After Completion</h3>
          </div>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                  <th>Role</th>
                  <th>Salary Range</th>
                  <th>Market Demand</th>
                </tr>
              </thead>
              <tbody>
                {roles.map((role) => (
                  <tr key={role.title}>
                    <td className="text-sm font-semibold text-white">{role.title}</td>
                    <td className="text-sm text-emerald-400 font-bold">{role.salary}</td>
                    <td>
                      <span
                        className="text-xs font-bold px-2.5 py-1 rounded-full"
                        style={{
                          background:
                            role.demand === "Explosive"
                              ? "rgba(99,102,241,0.15)"
                              : role.demand === "Very High"
                              ? "rgba(16,185,129,0.12)"
                              : "rgba(245,158,11,0.12)",
                          color:
                            role.demand === "Explosive"
                              ? "#a5b4fc"
                              : role.demand === "Very High"
                              ? "#6ee7b7"
                              : "#fcd34d",
                        }}
                      >
                        {role.demand}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Final CTA */}
        <div
          className="rounded-2xl p-8 sm:p-12 text-center border border-indigo-500/20"
          style={{ background: "rgba(99,102,241,0.06)" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/20 bg-indigo-500/08 mb-6">
            <span className="pulse-soft w-1.5 h-1.5 rounded-full bg-indigo-400 inline-block" />
            <span className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">Ready to Start?</span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-black text-white mb-4">
            The Best Time to Start Was Yesterday.
            <br />
            <span className="gradient-text">The Second Best Time is Now.</span>
          </h3>
          <p className="text-slate-400 max-w-xl mx-auto mb-8 text-sm leading-relaxed">
            AI engineering is the highest-leverage skill you can build in 2026.
            Every week you wait is a week someone else is shipping.
            Start Week 1 today. Build something by Friday.
          </p>
          <a
            href="#roadmap"
            className="shimmer-btn text-white font-black text-base px-10 py-4 rounded-full inline-block shadow-xl shadow-indigo-500/25"
          >
            Begin Week 1 Now
          </a>
        </div>
      </div>
    </section>
  );
}
