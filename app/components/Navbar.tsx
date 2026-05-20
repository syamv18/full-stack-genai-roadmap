"use client";
export default function Navbar() {
  const sections = [
    { label: "Overview", href: "#learn" },
    { label: "Roadmap", href: "#roadmap" },
    { label: "Reality Check", href: "#reality" },
    { label: "Projects", href: "#projects" },
    { label: "Stack", href: "#stack" },
    { label: "Hiring", href: "#hiring" },
  ];

  return (
    <nav className="sticky-nav">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#6366f1" }}>
            GenAI
          </span>
          <span className="text-xs text-slate-500">/</span>
          <span className="text-xs text-slate-400 font-medium">60-Day Roadmap</span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          {sections.map((s) => (
            <a
              key={s.href}
              href={s.href}
              className="text-xs font-medium text-slate-400 hover:text-white transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="pulse-soft w-2 h-2 rounded-full bg-green-400 inline-block" />
          <span className="text-xs text-slate-500">Updated May 2026</span>
        </div>
      </div>
    </nav>
  );
}
