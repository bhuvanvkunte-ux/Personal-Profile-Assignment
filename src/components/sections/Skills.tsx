import { SKILLS } from "../../data/portfolio";
import { Glass } from "../ui/Glass";
import { Reveal } from "../ui/Reveal";
import { SectionTitle } from "../ui/SectionTitle";

const CATEGORY_ICONS: Record<string, string> = {
  Frontend: "⚛",
  Backend: "⚙",
  Databases: "🗄",
  Tools: "🔧",
  "AI Tools": "✨",
};

const CATEGORY_STYLES: Record<string, { glow: string; border: string; activeBadge: string; iconBg: string }> = {
  Frontend: {
    glow: "bg-violet-500/10 group-hover:bg-violet-500/20",
    border: "hover:border-violet-500/40 hover:shadow-[0_0_40px_rgba(139,92,246,0.18)]",
    activeBadge: "hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-violet-200",
    iconBg: "bg-violet-500/10 border-violet-500/20 text-violet-400"
  },
  Backend: {
    glow: "bg-fuchsia-500/10 group-hover:bg-fuchsia-500/20",
    border: "hover:border-fuchsia-500/40 hover:shadow-[0_0_40px_rgba(217,70,239,0.15)]",
    activeBadge: "hover:border-fuchsia-500/30 hover:bg-fuchsia-500/10 hover:text-fuchsia-200",
    iconBg: "bg-fuchsia-500/10 border-fuchsia-500/20 text-fuchsia-400"
  },
  Databases: {
    glow: "bg-cyan-500/10 group-hover:bg-cyan-500/20",
    border: "hover:border-cyan-500/40 hover:shadow-[0_0_40px_rgba(6,182,212,0.15)]",
    activeBadge: "hover:border-cyan-500/30 hover:bg-cyan-500/10 hover:text-cyan-200",
    iconBg: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400"
  },
  Tools: {
    glow: "bg-blue-500/10 group-hover:bg-blue-500/20",
    border: "hover:border-blue-500/40 hover:shadow-[0_0_40px_rgba(59,130,246,0.15)]",
    activeBadge: "hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-blue-200",
    iconBg: "bg-blue-500/10 border-blue-500/20 text-blue-400"
  },
  "AI Tools": {
    glow: "bg-emerald-500/10 group-hover:bg-emerald-500/20",
    border: "hover:border-emerald-500/40 hover:shadow-[0_0_40px_rgba(16,185,129,0.15)]",
    activeBadge: "hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-200",
    iconBg: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
  },
};

export function Skills() {
  return (
    <section id="skills" className="relative py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-violet-950/25 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionTitle
            eyebrow="Expertise"
            title="Skills & Tools"
            description="Technologies I use to bring ideas to life."
          />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(SKILLS).map(([category, items], i) => {
            const styles = CATEGORY_STYLES[category] ?? CATEGORY_STYLES.Frontend;
            return (
              <Reveal key={category} delay={i * 80}>
                <Glass className={`group relative h-full overflow-hidden p-6 transition-all duration-500 hover:-translate-y-1.5 ${styles.border}`}>
                  {/* Glowing background blob */}
                  <div className={`pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full blur-2xl transition-all duration-500 ${styles.glow}`} />
                  
                  <div className="relative">
                    <div className="mb-5 flex items-center gap-3.5">
                      <span className={`flex h-11 w-11 items-center justify-center rounded-2xl border text-xl font-medium shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] ${styles.iconBg}`}>
                        {CATEGORY_ICONS[category] ?? "•"}
                      </span>
                      <h3 className="font-bold text-white tracking-tight text-lg">{category}</h3>
                    </div>
                    
                    <div className="flex flex-wrap gap-2.5">
                      {items.map((skill) => (
                        <span
                          key={skill}
                          className={`rounded-xl border border-white/5 bg-white/[0.02] px-3.5 py-2 text-xs font-semibold text-slate-400 transition-all duration-300 hover:scale-[1.05] hover:text-white hover:bg-white/5 ${styles.activeBadge}`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Glass>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
