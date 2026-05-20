const githubTips = [
  "Pin 3–4 of your best AI projects on your profile",
  "Every repo needs: live demo URL, 1-min Loom video, tech stack badges",
  "Write READMEs like landing pages — problem, solution, architecture diagram",
  "Use GitHub Discussions for project updates — shows you think in public",
  "Contribute to at least one open-source AI project (LangChain, LlamaIndex)",
  "Add GitHub Actions CI to every project — green badges signal quality",
];

const linkedinTips = [
  "Headline: 'Full Stack AI Engineer | Building [X] with LLMs + RAG'",
  "About section: 2 sentences on what you build + link to best project demo",
  "Post 1 weekly update: a lesson learned, a project shipped, a problem solved",
  "Comment thoughtfully on AI posts from Andrej Karpathy, Swyx, Simon Willison",
  "Turn every project into a LinkedIn post: before/after, what you learned",
  "Connect with AI engineers at target companies — personalize every message",
];

const resumeTips = [
  "Lead with AI skills: LLM Integration, RAG Systems, AI Agents, Vector DBs",
  "Every project bullet = metric: '40% reduction in support tickets' not 'built AI chatbot'",
  "List models you've worked with: GPT-4o, Claude 3.5, Gemini — specificity signals depth",
  "Separate AI Skills section: Prompt Engineering, Embeddings, Fine-tuning, Evaluation",
  "Link to GitHub AND live demo for every project — recruiters click live demos",
  "1 page max. AI is hot — recruiters spend 30 seconds, not 3 minutes",
];

const buildingInPublic = [
  "Twitter/X: Post your weekly build updates with screenshots",
  "Write one technical blog post per project: 'How I built X with LangGraph'",
  "Share failed experiments — authenticity builds a better audience than wins",
  "Create YouTube shorts: 60-second demos of your AI projects",
  "Document your learning journey — 'Week 3: RAG finally clicked when...'",
  "GitHub Stars compound: every open-source release is permanent portfolio signal",
];

const portfolioMustHaves = [
  { project: "RAG Application", reason: "Proves you understand the most in-demand AI architecture" },
  { project: "AI Agent with Tool Calling", reason: "Shows you understand autonomous AI systems" },
  { project: "Deployed Full-Stack AI SaaS", reason: "Live URL = immediate credibility" },
  { project: "Evaluation/Monitoring Dashboard", reason: "Signals production-mindset, not just tutorial-follower" },
];

const interviewTopics = [
  {
    category: "System Design",
    questions: [
      "Design a RAG system that handles 10M documents",
      "How would you architect an AI customer support system?",
      "Walk me through how you'd reduce LLM costs by 60%",
      "How do you prevent prompt injection in a customer-facing AI?",
    ],
  },
  {
    category: "Technical Deep-Dives",
    questions: [
      "Explain the difference between RAG and fine-tuning — when to use each?",
      "How do you evaluate RAG quality? What metrics matter?",
      "What happens when context window fills? How do you handle it?",
      "Explain token-level streaming and how you'd implement it",
    ],
  },
  {
    category: "Product Thinking",
    questions: [
      "How do you balance AI quality vs. cost in production?",
      "How would you A/B test two different prompting strategies?",
      "What's your approach to handling AI hallucinations in production?",
      "How do you build user trust in AI-generated outputs?",
    ],
  },
];

export default function HiringReadiness() {
  return (
    <section id="hiring" className="relative py-24 px-6" style={{ background: "#0a0a0f" }}>
      <div className="absolute inset-0 dot-bg opacity-25" />
      <div className="absolute inset-0 section-glow-left" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 mb-4">
            <span className="text-xs font-semibold tracking-widest text-emerald-400 uppercase">Career</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Portfolio &{" "}
            <span className="gradient-text-green">Hiring Readiness</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Building great AI projects is half the battle. This section shows you how to
            turn your work into a career-changing portfolio.
          </p>
        </div>

        {/* 2-col tips grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">
          {/* GitHub */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                style={{ background: "rgba(99,102,241,0.15)", color: "#6366f1" }}
              >
                ◈
              </div>
              <h3 className="text-base font-black text-white">GitHub Strategy</h3>
            </div>
            <ul className="space-y-2.5">
              {githubTips.map((tip) => (
                <li key={tip} className="flex items-start gap-2 text-sm text-slate-400">
                  <span className="text-indigo-400 mt-0.5 flex-shrink-0 text-xs">▸</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          {/* LinkedIn */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                style={{ background: "rgba(6,182,212,0.15)", color: "#22d3ee" }}
              >
                ◉
              </div>
              <h3 className="text-base font-black text-white">LinkedIn Optimization</h3>
            </div>
            <ul className="space-y-2.5">
              {linkedinTips.map((tip) => (
                <li key={tip} className="flex items-start gap-2 text-sm text-slate-400">
                  <span className="text-cyan-400 mt-0.5 flex-shrink-0 text-xs">▸</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          {/* Resume */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                style={{ background: "rgba(245,158,11,0.15)", color: "#f59e0b" }}
              >
                ◆
              </div>
              <h3 className="text-base font-black text-white">Resume Tips</h3>
            </div>
            <ul className="space-y-2.5">
              {resumeTips.map((tip) => (
                <li key={tip} className="flex items-start gap-2 text-sm text-slate-400">
                  <span className="text-amber-400 mt-0.5 flex-shrink-0 text-xs">▸</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          {/* Building in public */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                style={{ background: "rgba(236,72,153,0.15)", color: "#ec4899" }}
              >
                ◎
              </div>
              <h3 className="text-base font-black text-white">Building in Public</h3>
            </div>
            <ul className="space-y-2.5">
              {buildingInPublic.map((tip) => (
                <li key={tip} className="flex items-start gap-2 text-sm text-slate-400">
                  <span className="text-pink-400 mt-0.5 flex-shrink-0 text-xs">▸</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Portfolio must-haves */}
        <div className="glass-card rounded-2xl p-6 mb-8">
          <h3 className="text-base font-black text-white mb-5">Portfolio Must-Have Projects</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {portfolioMustHaves.map((p, i) => (
              <div
                key={p.project}
                className="rounded-xl p-4 border border-indigo-500/15"
                style={{ background: "rgba(99,102,241,0.06)" }}
              >
                <div className="text-indigo-400 text-xs font-bold mb-1">0{i + 1}</div>
                <div className="text-sm font-bold text-white mb-2">{p.project}</div>
                <p className="text-xs text-slate-500 leading-relaxed">{p.reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interview prep */}
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-base font-black text-white mb-6">Interview Preparation</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {interviewTopics.map((topic) => (
              <div key={topic.category}>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                  {topic.category}
                </div>
                <ul className="space-y-2">
                  {topic.questions.map((q) => (
                    <li
                      key={q}
                      className="text-xs text-slate-400 pl-3 border-l border-slate-700 leading-relaxed"
                    >
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
